/*
 * 코코포리아 방 zip 가져오기 (드래그 앤 드롭)
 *
 * 코코포리아에서 내보낸 방 zip(__data.json + 이미지)을 창에 끌어다 놓으면
 *   - 지금 방에 추가(GM 만) 또는 새 세션방을 만들어 가져온다.
 *   - 장면 → 맵세트(배경·전경·오브젝트), 컷인 → 비주얼 카드 : 기존 '맵세트 가져오기' 파서를 그대로 쓴다.
 *   - 캐릭터 → 내 캐릭터 시트('룰 없음')로 만들어 이 방에 추가(아이콘·표정·스테이터스·파라미터·채팅 팔레트·메모).
 *   - 장면 BGM → 그 맵세트의 BGM, 노트 → 자료(GM 전용 초안), 덱 → 덱.
 *
 * 앱 내부 기능은 번들이 window.__tkIdx(index)·window.__tkRoomParse(Room) 로 노출한 것만 쓴다.
 * ⚠ 웹판(webdist/assets/ccfoliaRoom-x10.js)과 설치판(out/renderer/assets/ccfoliaRoom.js)은 같은 파일이다.
 */
;(function () {
  'use strict'
  if (window.__tkCcfolia) return
  window.__tkCcfolia = true

  var ZIP_TYPES = ['application/zip', 'application/x-zip-compressed', 'application/x-zip', 'multipart/x-zip']
  var MAX_ZIP = 120 * 1024 * 1024
  var CARD_MAX = 60

  function I() {
    return window.__tkIdx || null
  }
  function sleep(ms) {
    return new Promise(function (r) {
      setTimeout(r, ms)
    })
  }
  function str(v) {
    return typeof v === 'string' ? v : v == null ? '' : String(v)
  }
  function num(v, d) {
    var n = Number(v)
    return isFinite(n) ? n : d
  }
  function uid() {
    try {
      return crypto.randomUUID()
    } catch (e) {
      return 'cc' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
    }
  }
  function ordered(obj) {
    if (!obj || typeof obj !== 'object') return []
    return Object.keys(obj)
      .map(function (k) {
        var v = obj[k]
        return v && typeof v === 'object' ? Object.assign({ __id: k }, v) : null
      })
      .filter(Boolean)
      .sort(function (a, b) {
        return num(a.order, 0) - num(b.order, 0)
      })
  }

  // ---------- zip 읽기 ----------
  function b64(u8) {
    var s = ''
    for (var i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000))
    return btoa(s)
  }
  function mimeOf(name, res) {
    var t = res && res[name] && res[name].type
    if (typeof t === 'string' && t) return t
    var ext = (name.split('.').pop() || '').toLowerCase()
    return (
      {
        png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp',
        mp3: 'audio/mpeg', ogg: 'audio/ogg', wav: 'audio/wav', m4a: 'audio/mp4', mp4: 'video/mp4', webm: 'audio/webm'
      }[ext] || 'application/octet-stream'
    )
  }
  function readPack(bytes) {
    var idx = I()
    var files = idx.unzip(bytes)
    var raw = files['__data.json']
    if (!raw) throw new Error('__data.json 이 없습니다. 코코포리아에서 내보낸 방 zip 인지 확인해 주세요.')
    var data = JSON.parse(idx.u8s(raw))
    var res = (data && data.resources) || {}
    var cache = {}
    function url(name) {
      name = str(name)
      if (!name) return undefined
      if (cache[name] !== undefined) return cache[name] || undefined
      var f = files[name]
      cache[name] = f ? 'data:' + mimeOf(name, res) + ';base64,' + b64(f) : ''
      return cache[name] || undefined
    }
    return { data: data, ent: (data && data.entities) || {}, url: url }
  }

  // ---------- BGM ----------
  function ytId(u) {
    var m = /(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([A-Za-z0-9_-]{11})/.exec(u)
    return m ? m[1] : null
  }
  function audioOf(ref, pack, fallbackName) {
    if (!ref) return null
    var o = typeof ref === 'object' ? ref : { url: ref }
    var u = str(o.url || o.src || o.ref || o.soundUrl || o.mediaUrl)
    if (!u) return null
    var title = str(o.name || o.title) || fallbackName || 'BGM'
    var vol = num(o.volume, 0.5)
    if (vol > 1) vol = vol / 100
    var loop = o.repeat !== undefined ? !!o.repeat : o.loop !== undefined ? !!o.loop : true
    var yid = ytId(u)
    var base = { trackId: uid(), title: title, loop: loop, playing: true, volume: Math.max(0, Math.min(1, vol)) }
    if (yid) return Object.assign(base, { kind: 'youtube', src: yid })
    var d = pack.url(u)
    if (d && /^data:(audio|video)\//.test(d)) return Object.assign(base, { kind: 'file', src: d })
    return null
  }
  function sceneAudio(sc, pack) {
    var out = []
    var a = audioOf(sc.soundRef || sc.soundUrl || (sc.sound && sc.sound.url ? sc.sound : null), pack, sc.soundName)
    if (a) out.push(a)
    var b = audioOf(sc.mediaRef || sc.mediaUrl, pack, sc.mediaName)
    if (b && b.kind && (!a || b.src !== a.src)) out.push(b)
    return out
  }

  // ---------- 캐릭터 ----------
  function parsePalette(text) {
    var rolls = []
    str(text)
      .split(/\r?\n/)
      .forEach(function (line) {
        line = line.trim()
        if (!line) return
        var label = ''
        var m = /[〈【「『(（\[]([^〉】」』)）\]]+)[〉】」』)）\]]/.exec(line)
        if (m) {
          label = m[1].trim()
          line = (line.slice(0, m.index) + ' ' + line.slice(m.index + m[0].length)).replace(/\s+/g, ' ').trim()
        }
        if (!line) return
        if (!label) {
          var sp = line.indexOf(' ')
          if (sp > 0 && /[0-9dD<>=]/.test(line.slice(0, sp))) {
            label = line.slice(sp + 1).trim()
            line = line.slice(0, sp)
          }
        }
        rolls.push({ id: uid(), label: label || line, expr: line })
      })
    return rolls.slice(0, 200)
  }
  function buildChar(c, pack) {
    var idx = I()
    var name = str(c.name).trim() || '이름 없는 캐릭터'
    var base = idx.newChar(name, 'basic')
    var icon = pack.url(c.iconUrl)
    var standings = []
    var commands = []
    if (icon) {
      standings.push(icon)
      commands.push('')
    }
    ;(Array.isArray(c.faces) ? c.faces : []).forEach(function (f) {
      var u = f && pack.url(f.iconUrl)
      if (!u) return
      standings.push(u)
      commands.push(str(f.label).replace(/^[@＠]/, '').trim())
    })
    standings = standings.slice(0, 48)
    commands = commands.slice(0, 48)
    var gauges = (Array.isArray(c.status) ? c.status : [])
      .filter(function (s) {
        return s && (str(s.label) || s.value !== undefined)
      })
      .map(function (s) {
        return { id: uid(), label: str(s.label) || '수치', cur: num(s.value, 0), max: num(s.max, num(s.value, 0)) }
      })
    var fields = (Array.isArray(c.params) ? c.params : [])
      .filter(function (p) {
        return p && (str(p.label) || str(p.value))
      })
      .map(function (p) {
        return { id: uid(), label: str(p.label) || '항목', value: str(p.value) }
      })
    if (c.initiative !== undefined && c.initiative !== null && c.initiative !== 0)
      fields.unshift({ id: uid(), label: '이니셔티브', value: str(c.initiative) })
    if (str(c.externalUrl)) fields.push({ id: uid(), label: '참고 링크', value: str(c.externalUrl) })
    var rolls = parsePalette(c.commands)
    var rec = Object.assign({}, base, {
      info: Object.assign({}, base.info, { name: name, player: str(c.playerName) }),
      color: /^#[0-9a-f]{6}$/i.test(str(c.color)) ? c.color : base.color,
      background: Object.assign({}, base.background, { ideology: str(c.memo) }),
      extra: Object.assign({}, base.extra || {}, { basic: { fields: fields, gauges: gauges } }),
      customRolls: rolls.length ? rolls : base.customRolls,
      visibility: 'private',
      portrait: Object.assign({}, base.portrait, {
        headshot: icon,
        standings: standings,
        headshots: [], // 비워 두면 채팅 프사는 대표 두상(아이콘)을 쓰고, '채팅 프사도 얼굴로'가 채울 수 있다
        commands: commands,
        currentExpression: 0
      })
    })
    var norm = idx.normChar(rec)
    return norm || rec
  }

  // ---------- 노트·덱 ----------
  function buildHandout(n, pack) {
    var title = str(n.name || n.title).trim() || '노트'
    var body = str(n.text || n.body || n.memo)
    var img = pack.url(n.imageUrl || n.iconUrl)
    var h = { title: title.slice(0, 120), body: body, scope: 'private', folder: '코코포리아', tags: [] }
    if (img) h.image = img
    return h
  }
  function buildDecks(ent, pack) {
    var items = ordered(ent.items)
    return ordered(ent.decks).map(function (d, i) {
      var cards = items
        .filter(function (it) {
          return it.deckId === d.__id
        })
        .map(function (it, j) {
          var c = { id: uid(), name: str(it.name || it.memo).trim() || '카드 ' + (j + 1) }
          var img = pack.url(it.imageUrl)
          if (img) c.image = img
          if (str(it.memo) && str(it.memo) !== c.name) c.text = str(it.memo)
          return c
        })
      return { name: str(d.name).trim() || '덱 ' + (i + 1), cards: cards.slice(0, 200) }
    }).filter(function (d) {
      return d.cards.length
    })
  }

  // ---------- 가져오기 본체 ----------
  async function waitFor(fn, ms) {
    var t0 = Date.now()
    while (Date.now() - t0 < ms) {
      var v = fn()
      if (v) return v
      await sleep(150)
    }
    return null
  }
  function emitAck(sock, ev, payload) {
    sock.emit(ev, payload)
  }
  // 보낸 데이터가 실제로 서버로 다 나갈 때까지 기다린다(큰 시트를 연달아 보낸 직후 창을 닫아도 안 끊기게).
  async function drain(sock, ms) {
    var t0 = Date.now()
    while (Date.now() - t0 < (ms || 120000)) {
      var eng = sock && sock.io && sock.io.engine
      var wb = eng && eng.writeBuffer ? eng.writeBuffer.length : 0
      var tr = eng && eng.transport
      var ws = tr && tr.ws
      var ba = ws && typeof ws.bufferedAmount === 'number' ? ws.bufferedAmount : 0
      var sb = sock && sock.sendBuffer ? sock.sendBuffer.length : 0
      if (!wb && !ba && !sb && (!tr || tr.writable !== false)) return true
      await sleep(120)
    }
    return false
  }

  async function runImport(bytes, fileName, isNewRoom) {
    var idx = I()
    var parse = await waitFor(function () {
      return window.__tkRoomParse
    }, 20000)
    if (!parse) throw new Error('방 화면을 불러오지 못했습니다.')
    var pack = readPack(bytes)
    var ent = pack.ent
    var report = []
    var warn = []

    // 1) 장면·배경·오브젝트·컷인 — 기존 파서
    var parsed = parse(bytes, fileName)
    if (parsed.ok) {
      var scenes = ordered(ent.scenes)
      var byName = {}
      scenes.forEach(function (sc) {
        var a = sceneAudio(sc, pack)
        if (a.length && !byName[str(sc.name)]) byName[str(sc.name)] = a
      })
      // 덱에 든 카드는 덱으로만 가져온다(맵 위 오브젝트로 또 깔지 않는다).
      // 같은 그림을 쓰는 일반 오브젝트까지 지우지 않게 그림 + 메모로 짝을 맞추고, 한 장씩만 뺀다.
      var deckKeys = {}
      ordered(ent.items).forEach(function (it) {
        if (!it.deckId) return
        var u = pack.url(it.imageUrl)
        if (!u) return
        var k = u + '|' + str(it.memo)
        deckKeys[k] = (deckKeys[k] || 0) + 1
      })
      if (Object.keys(deckKeys).length)
        parsed.globalTokens = parsed.globalTokens.filter(function (t) {
          var k = str(t.image) + '|' + str(t.memo)
          if (deckKeys[k]) {
            deckKeys[k]--
            return false
          }
          return true
        })
      var roomAudio = sceneAudio(ent.room || {}, pack)
      var bgmCount = 0
      parsed.maps.forEach(function (m, i) {
        var a = byName[str(m.name)] || (i === 0 && roomAudio.length ? roomAudio : null)
        if (a) {
          m.bgm = a.map(function (t) {
            return Object.assign({}, t, { trackId: uid() })
          })
          bgmCount++
        }
      })
      var ok = await idx.busy('장면을 가져오는 중…', function () {
        return idx.maps.getState().importMaps(parsed.maps, parsed.globalTokens)
      })
      if (!ok) throw new Error('장면을 올리지 못했습니다. 잠시 뒤 다시 시도해 주세요.')
      report.push('장면 ' + parsed.maps.length + '개')
      if (parsed.globalTokens.length) report.push('오브젝트 ' + parsed.globalTokens.length + '개')
      if (bgmCount) report.push('장면 BGM ' + bgmCount + '개')
      if (isNewRoom && parsed.maps[0]) {
        // 새 방: 지금 장면(없으면 첫 장면)을 띄우고, 방을 만들 때 생긴 빈 '맵 1'은 지운다.
        var before = Object.keys(idx.maps.getState().maps || {})
        var cur = ent.room && ent.room.sceneId && ent.scenes && ent.scenes[ent.room.sceneId]
        var wantName = cur ? str(cur.name) : str(parsed.maps[0].name)
        var target = await waitFor(function () {
          var ms = idx.maps.getState().maps || {}
          var ids = Object.keys(ms).filter(function (k) {
            return ms[k].name === wantName && ms[k].importId
          })
          return ids[0] || null
        }, 15000)
        if (target) {
          var mst = idx.maps.getState()
          mst.activateMap(target)
          await waitFor(function () {
            return idx.maps.getState().activeMapId === target
          }, 5000)
          before.forEach(function (k) {
            var m = idx.maps.getState().maps[k]
            if (m && k !== target && !m.importId && !(m.background && m.background.image) && !(m.tokens || []).length)
              idx.maps.getState().deleteMap(k)
          })
        }
      }
      if (parsed.dropped) {
        var d = parsed.dropped
        var parts = []
        if (d.maps) parts.push('장면 ' + d.maps + '개')
        if (d.markers) parts.push('마커 ' + d.markers + '개')
        if (d.items) parts.push('오브젝트 ' + d.items + '개')
        if (d.cutins) parts.push('컷인 ' + d.cutins + '개')
        if (parts.length) warn.push('상한을 넘은 ' + parts.join('·') + '는 빠졌습니다.')
      }
      // 컷인 → 비주얼 카드
      if (parsed.cutins && parsed.cutins.length) {
        var effects = ordered(ent.effects)
        var room = idx.conn.getState()
        var free = CARD_MAX - ((room.visualCards && room.visualCards.length) || 0)
        var list = parsed.cutins.slice(0, Math.max(0, free))
        list.forEach(function (c, i) {
          var card = { id: uid(), name: c.name, image: c.image, match: 'end' }
          if (c.displaySec) card.displaySec = c.displaySec
          var ef = effects[i]
          var snd = ef && audioOf(ef.soundRef || ef.soundUrl, pack, c.name)
          if (snd && snd.kind === 'file') card.sound = snd.src
          room.setCard(card)
        })
        if (list.length) report.push('컷인 ' + list.length + '개(비주얼 카드)')
        if (list.length < parsed.cutins.length)
          warn.push('비주얼 카드 자리가 모자라 컷인 ' + (parsed.cutins.length - list.length) + '개는 빠졌습니다.')
      }
    } else if (parsed.error && !/맵을 찾지 못했습니다/.test(parsed.error)) {
      warn.push('장면: ' + parsed.error)
    }

    var sock = idx.sock()
    if (!sock) throw new Error('서버에 연결돼 있지 않습니다.')

    // 2) 캐릭터
    var chars = ordered(ent.characters)
    if (chars.length) {
      var made = 0
      var failed = 0
      await idx.busy('캐릭터를 가져오는 중…', async function () {
        for (var i = 0; i < chars.length; i++) {
          try {
            // 시트는 이미지를 원본(data URL) 그대로 들고 다닌다(평소 스탠딩 등록과 같은 방식).
            var up = buildChar(chars[i], pack)
            idx.chars.getState().upsertCharacter(up)
            emitAck(sock, 'char:save', up)
            idx.conn.getState().addRoomChar(up.id)
            await drain(sock)
            made++
          } catch (e) {
            failed++
          }
        }
        return true
      })
      if (made) report.push('캐릭터 ' + made + '명')
      if (failed) warn.push('캐릭터 ' + failed + '명은 가져오지 못했습니다.')
    }

    // 3) 노트 → 자료
    var notes = ordered(ent.notes)
    if (notes.length) {
      var hn = 0
      await idx.busy('노트를 가져오는 중…', async function () {
        for (var i = 0; i < notes.length; i++) {
          var h = buildHandout(notes[i], pack)
          emitAck(sock, 'handout:upsert', h)
          await drain(sock)
          hn++
        }
        return true
      })
      if (hn) report.push('노트 ' + hn + '개(자료 · GM 전용)')
    }

    // 4) 덱
    var decks = buildDecks(ent, pack)
    if (decks.length) {
      var dn = 0
      await idx.busy('덱을 가져오는 중…', async function () {
        for (var i = 0; i < decks.length; i++) {
          var dk = await idx.up(decks[i])
          if (idx.upFail(dk)) continue
          emitAck(sock, 'deck:upsert', dk)
          await drain(sock)
          dn++
        }
        return true
      })
      if (dn) report.push('덱 ' + dn + '개')
    }

    var skipped = []
    if (ordered(ent.savedatas).length) skipped.push('세이브 데이터')
    if (ent.room && Array.isArray(ent.room.messageGroups) && ent.room.messageGroups.length) skipped.push('채팅 탭')
    if (skipped.length) warn.push(skipped.join('·') + ' 항목은 타코야키 박스에 맞는 기능이 없어 가져오지 않았습니다.')

    var msg = report.length ? '가져왔습니다: ' + report.join(', ') : '가져올 내용을 찾지 못했습니다.'
    if (chars.length) msg += '\n캐릭터는 내 캐릭터 목록(룰 없음 시트)에 추가됐습니다.'
    if (warn.length) msg += '\n\n' + warn.join('\n')
    await idx.alert(msg)
  }

  // ---------- 선택 창 ----------
  function choose(info, canCurrent) {
    return new Promise(function (resolve) {
      var ov = document.createElement('div')
      ov.className = 'ccf-ov'
      ov.innerHTML =
        '<div class="ccf-panel" role="dialog" aria-label="코코포리아 방 가져오기">' +
        '<div class="ccf-title">코코포리아 방 가져오기</div>' +
        '<div class="ccf-file"></div>' +
        '<div class="ccf-sum"></div>' +
        '<div class="ccf-btns"></div>' +
        '</div>'
      ov.querySelector('.ccf-file').textContent = info.fileName
      ov.querySelector('.ccf-sum').textContent = info.summary
      var btns = ov.querySelector('.ccf-btns')
      function add(label, val, cls, title) {
        var b = document.createElement('button')
        b.type = 'button'
        b.className = 'btn ' + (cls || '')
        b.textContent = label
        if (title) b.title = title
        b.addEventListener('click', function () {
          done(val)
        })
        btns.appendChild(b)
        return b
      }
      function done(v) {
        document.removeEventListener('keydown', onKey, true)
        ov.remove()
        resolve(v)
      }
      function onKey(e) {
        if (e.key === 'Escape') {
          e.stopPropagation()
          done(null)
        }
      }
      add('취소', null, '')
      if (canCurrent) add('지금 방에 추가', 'current', '', '지금 들어와 있는 방에 장면·캐릭터 등을 더합니다')
      var nb = add('새 세션방 만들기', 'new', 'pri', '이 방 이름으로 새 세션방을 만들어 가져옵니다')
      document.addEventListener('keydown', onKey, true)
      ov.addEventListener('pointerdown', function (e) {
        if (e.target === ov) done(null)
      })
      document.body.appendChild(ov)
      setTimeout(function () {
        nb.focus()
      }, 0)
    })
  }

  function summarize(ent) {
    var n = function (o) {
      return ordered(o).length
    }
    var parts = []
    var sc = n(ent.scenes)
    parts.push('장면 ' + (sc || 1))
    if (n(ent.characters)) parts.push('캐릭터 ' + n(ent.characters))
    if (n(ent.effects)) parts.push('컷인 ' + n(ent.effects))
    if (n(ent.notes)) parts.push('노트 ' + n(ent.notes))
    if (n(ent.decks)) parts.push('덱 ' + n(ent.decks))
    var objs = ordered(ent.items).filter(function (it) {
      return !it.deckId
    }).length
    if (objs) parts.push('오브젝트 ' + objs)
    return parts.join(' · ')
  }

  function roomTitle(fileName) {
    var t = fileName.replace(/\.zip$/i, '').replace(/_+room$/i, '').replace(/^_+|_+$/g, '').trim()
    return (t || '코코포리아 방').slice(0, 40)
  }

  var running = false
  async function handleFile(file) {
    var idx = I()
    if (!idx || running) return
    if (file.size > MAX_ZIP) {
      await idx.alert('파일이 너무 큽니다(최대 120MB).')
      return
    }
    var bytes = new Uint8Array(await file.arrayBuffer())
    var pack
    try {
      pack = readPack(bytes)
    } catch (e) {
      await idx.alert('코코포리아 방 파일을 읽지 못했습니다: ' + e.message)
      return
    }
    var conn = idx.conn.getState()
    var inRoom = !!conn.roomId && idx.ui.getState().screen === 'room'
    var isGM = !!(conn.self && conn.self.role === 'GM')
    var acct = idx.acct.getState().account
    if (!acct) {
      await idx.alert('로그인한 뒤에 가져올 수 있습니다.')
      return
    }
    var choice = await choose({ fileName: file.name, summary: summarize(pack.ent) }, inRoom && isGM)
    if (!choice) return
    running = true
    try {
      if (choice === 'new') {
        if (inRoom) {
          var leaving = await idx.confirm('지금 방에서 나가 새 세션방을 만듭니다. 계속할까요?')
          if (!leaving) return
          idx.conn.getState().leave()
          await sleep(400)
        }
        var cs = idx.chars.getState()
        var act = idx.activeChar(cs)
        var nick = acct.nickname || acct.username || '탐사자'
        var res = await idx.conn.getState().create(nick, (act && act.color) || '#7c9cff', { title: roomTitle(file.name) })
        if (!res || !res.ok) {
          await idx.alert('세션방을 만들지 못했습니다: ' + ((res && res.error) || '알 수 없는 오류'))
          return
        }
        idx.ui.getState().setScreen('room')
        await waitFor(function () {
          var s = idx.conn.getState()
          return s.roomId && s.self && s.self.role === 'GM' && idx.maps.getState().transport
        }, 20000)
      }
      await runImport(bytes, roomTitle(file.name), choice === 'new')
    } catch (e) {
      await idx.alert('가져오기 실패: ' + (e && e.message ? e.message : e))
    } finally {
      running = false
    }
  }
  window.__tkCcfoliaImport = handleFile

  // ---------- 드래그 앤 드롭 ----------
  // 1 = zip 확실, 2 = 종류를 모르는 파일(윈도우는 zip 형식이 비어 오기도 한다), 0 = 아님
  function zipItem(dt) {
    if (!dt) return 0
    var items = dt.items
    var unknown = 0
    if (items && items.length) {
      for (var i = 0; i < items.length; i++) {
        var it = items[i]
        if (it.kind !== 'file') continue
        if (ZIP_TYPES.indexOf(it.type) >= 0) return 1
        if (!it.type) unknown = 2
      }
    }
    return unknown
  }
  var hint = null
  var hideTimer = null
  function showHint() {
    if (!hint) {
      hint = document.createElement('div')
      hint.className = 'ccf-hint'
      hint.innerHTML = '<div><b>코코포리아 방 zip</b><br>여기에 놓으면 가져옵니다</div>'
      document.body.appendChild(hint)
    }
    hint.style.display = 'flex'
    clearTimeout(hideTimer)
    hideTimer = setTimeout(hideHint, 400)
  }
  function hideHint() {
    if (hint) hint.style.display = 'none'
  }
  window.addEventListener(
    'dragover',
    function (e) {
      var z = I() ? zipItem(e.dataTransfer) : 0
      if (!z) return
      e.preventDefault()
      e.stopPropagation()
      e.dataTransfer.dropEffect = 'copy'
      if (z === 1) showHint()
    },
    true
  )
  window.addEventListener(
    'drop',
    function (e) {
      var dt = e.dataTransfer
      var f = dt && dt.files && dt.files[0]
      if (!f || !/\.zip$/i.test(f.name) || !I()) return
      e.preventDefault()
      e.stopPropagation()
      hideHint()
      handleFile(f)
    },
    true
  )

  var css =
    '.ccf-hint{position:fixed;inset:0;z-index:2147482990;display:none;align-items:center;justify-content:center;background:rgba(8,10,20,.55);pointer-events:none}' +
    '.ccf-hint>div{border:2px dashed var(--accent,#7c9cff);border-radius:16px;padding:28px 36px;background:var(--bg2,#1b1d2a);color:var(--tx,#eef);text-align:center;font-size:15px;line-height:1.6}' +
    '.ccf-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(5,6,12,.62);display:flex;align-items:center;justify-content:center;padding:16px}' +
    '.ccf-panel{background:var(--bg2,#1b1d2a);color:var(--tx,#eef);border:1px solid var(--line2,#ffffff22);border-radius:12px;padding:18px;width:min(420px,100%);box-shadow:0 12px 40px #0008}' +
    '.ccf-title{font-weight:800;font-size:16px;margin-bottom:8px}' +
    '.ccf-file{font-size:13px;opacity:.85;word-break:break-all;margin-bottom:6px}' +
    '.ccf-sum{font-size:13px;opacity:.75;margin-bottom:14px}' +
    '.ccf-btns{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap}'
  function addStyle() {
    var el = document.createElement('style')
    el.id = 'ccf-style'
    el.textContent = css
    document.head.appendChild(el)
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addStyle)
  else addStyle()
})()
