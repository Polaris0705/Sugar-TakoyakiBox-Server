// 세션방 하루 백업 — <dataDir>/backups/rooms-YYYY-MM-DD.ndjson.gz 에 방 파일(설정·대화)을 압축해 남긴다.
//
// 방 파일이 깨지거나 실수로 지워졌을 때 되돌릴 마지막 사본이다. 자산(그림)은 콘텐츠 주소라 방 파일과
// 따로 남아 있으므로 담지 않는다 — 방·대화만 담아 크기를 작게(압축하면 보통 수 MB) 유지한다.
// - 서버가 잠들었다 깨는 호스팅이라 정해진 시각 대신 '마지막 백업이 20시간보다 오래됐으면' 만든다.
// - 최근 3개만 남기고 지운다(볼륨은 쓴 만큼 과금).
// - 남은 공간이 적으면(10% 미만) 만들지 않는다 — 백업이 디스크를 마저 채워 대화 저장을 막으면 본말전도다.
// - 한 줄에 파일 하나({"f":"이름","d":"내용"})씩 흘려 쓰므로 방이 많아도 메모리를 한꺼번에 쓰지 않는다.
import { createReadStream, createWriteStream, existsSync, mkdirSync, readdirSync, renameSync, statSync, statfsSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { createGzip } from 'node:zlib'

const KEEP = 3
const MIN_AGE_MS = 20 * 60 * 60 * 1000
const PREFIX = 'rooms-'
const SUFFIX = '.ndjson.gz'

export type DiskInfo = { freeMB: number; totalMB: number; freePct: number }

export function diskInfo(dir: string): DiskInfo | null {
  try {
    const s = statfsSync(dir)
    const free = Number(s.bavail) * Number(s.bsize)
    const total = Number(s.blocks) * Number(s.bsize)
    if (!total) return null
    return { freeMB: Math.round(free / 1048576), totalMB: Math.round(total / 1048576), freePct: Math.round((free / total) * 1000) / 10 }
  } catch {
    return null
  }
}

function listBackups(dir: string): string[] {
  try {
    return readdirSync(dir).filter((f) => f.startsWith(PREFIX) && f.endsWith(SUFFIX)).sort()
  } catch {
    return []
  }
}

/** 마지막 백업 이후 충분히 지났으면 하나 만든다. 만들었으면 파일 이름, 아니면 null. */
export async function backupRoomsIfDue(dataDir: string, log: (msg: string) => void = console.log): Promise<string | null> {
  const roomsDir = join(dataDir, 'rooms')
  const outDir = join(dataDir, 'backups')
  if (!existsSync(roomsDir)) return null
  const have = listBackups(outDir)
  const last = have[have.length - 1]
  if (last) {
    try {
      if (Date.now() - statSync(join(outDir, last)).mtimeMs < MIN_AGE_MS) return null
    } catch {
      /* 못 읽으면 새로 만든다 */
    }
  }
  const files = readdirSync(roomsDir).filter((f) => f.endsWith('.json') || f.endsWith('.jsonl'))
  if (!files.length) return null
  let size = 0
  for (const f of files) {
    try {
      size += statSync(join(roomsDir, f)).size
    } catch {
      /* 그새 지워짐 */
    }
  }
  const d = diskInfo(dataDir)
  // 원본 크기만큼(압축 전 최악)은 남아 있고, 백업 뒤에도 10% 이상 남아야 만든다.
  if (d && (d.freeMB * 1048576 < size * 2 || (d.freeMB * 1048576 - size) / (d.totalMB * 1048576) < 0.1)) {
    log(`[backup] 남은 공간이 적어(${d.freeMB}MB/${d.totalMB}MB) 세션방 백업을 건너뜁니다.`)
    return null
  }
  mkdirSync(outDir, { recursive: true })
  const day = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10) // 한국 날짜
  const name = `${PREFIX}${day}${SUFFIX}`
  const tmp = join(outDir, name + '.tmp')
  await new Promise<void>((resolve, reject) => {
    const gz = createGzip({ level: 6 })
    const out = createWriteStream(tmp)
    gz.pipe(out)
    out.on('finish', () => resolve())
    out.on('error', reject)
    gz.on('error', reject)
    const next = (i: number): void => {
      if (i >= files.length) {
        gz.end()
        return
      }
      const f = files[i]
      let buf = ''
      const rs = createReadStream(join(roomsDir, f), 'utf8')
      rs.on('data', (c) => (buf += c))
      rs.on('error', () => next(i + 1)) // 그새 지워진 파일은 건너뛴다
      rs.on('end', () => {
        const ok = gz.write(JSON.stringify({ f, d: buf }) + '\n')
        if (ok) setImmediate(() => next(i + 1))
        else gz.once('drain', () => next(i + 1))
      })
    }
    next(0)
  })
  renameSync(tmp, join(outDir, name))
  // 오래된 것 정리 — 최근 KEEP 개만, 남은 임시본도 치운다.
  const all = listBackups(outDir)
  for (const f of all.slice(0, Math.max(0, all.length - KEEP))) {
    try {
      unlinkSync(join(outDir, f))
    } catch {
      /* 무시 */
    }
  }
  for (const f of readdirSync(outDir)) {
    if (f.endsWith('.tmp') && f !== name + '.tmp') {
      try {
        unlinkSync(join(outDir, f))
      } catch {
        /* 무시 */
      }
    }
  }
  let outMB = 0
  try {
    outMB = Math.round((statSync(join(outDir, name)).size / 1048576) * 10) / 10
  } catch {
    /* 무시 */
  }
  log(`[backup] 세션방 ${files.length}개 파일 백업 완료: backups/${name} (${outMB}MB, 원본 ${Math.round(size / 1048576)}MB)`)
  return name
}
