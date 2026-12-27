// 앱 화면 새 판 만들기: node release_app.mjs <renderer폴더> <기준목록.json> <개인열쇠.pem> <webdist> <판> <번호> "<메모>" [shell]
// 기준 앱(직접 깔아 준 app.asar)에 이미 든 파일은 올리지 않고, 바뀐 파일만 webdist/app-update/f 에 둔다.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'
const [root, basef, pem, web, build, seq, note = '', shell = '1'] = process.argv.slice(2)
const files = {}
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else { const b = fs.readFileSync(p); files[path.relative(root, p).split(path.sep).join('/')] = { h: crypto.createHash('sha256').update(b).digest('hex'), s: b.length } } } }
walk(root)
if (basef === '--write-base') { fs.writeFileSync(pem, JSON.stringify(files, null, 1)); console.log('기준 저장', Object.keys(files).length); process.exit(0) }
const tag = fs.readFileSync(path.join(root, 'assets/buildTag.js'), 'utf8').match(/BUILD = '([^']+)'/)[1]
if (tag !== build) throw new Error(`buildTag 판(${tag})과 다름`)
if (!(Number(seq) > 2026122703)) throw new Error('번호는 기준보다 커야 함')
const base = JSON.parse(fs.readFileSync(basef, 'utf8')), out = path.join(web, 'app-update')
fs.rmSync(path.join(out, 'f'), { recursive: true, force: true }); fs.mkdirSync(path.join(out, 'f'), { recursive: true })
let n = 0, bytes = 0
for (const [k, f] of Object.entries(files)) {
  if (base[k]?.h === f.h) continue
  fs.copyFileSync(path.join(root, k), path.join(out, 'f', f.h + (/\.[a-z0-9]{1,8}$/i.exec(k)?.[0] || '').toLowerCase())); n++; bytes += f.s
}
const payload = JSON.stringify({ app: 'tacoyaki-box', build, seq: Number(seq), shell: Number(shell), note, files })
const sig = crypto.sign(null, Buffer.from(payload, 'utf8'), fs.readFileSync(pem)).toString('base64')
fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify({ payload, sig }))
console.log(`판 ${build} (${seq}) — 바뀐 파일 ${n}개, ${(bytes / 1048576).toFixed(2)}MB`)
