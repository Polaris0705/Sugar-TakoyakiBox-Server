/*
 * 내 기기 대화 기록 (localLog)
 *
 * 세션방 대화를 받는 즉시 이 기기에도 글자로 남긴다 — 서버가 무슨 일로 대화를 잃어도 각자 기기에 사본이 있게.
 * - 모든 기기: 브라우저 저장소(IndexedDB 'tk-locallog')에 메시지마다 한 줄(시각·이름·대사/주사위 결과).
 * - 데스크톱 앱: 추가로 문서\타코야키 박스\세션 로그\<방 이름>_<날짜>.html 파일에 이어 쓴다(바로 열어 볼 수 있음).
 * - 같은 메시지는 두 번 쓰지 않는다(방+메시지 id 로 구분). 입장 때 받은 지난 대화도 처음 한 번은 함께 남는다.
 * - 채팅 입력 옆 '기록' 버튼 → 방·날짜별 목록, 내려받기(HTML), 폴더 열기(앱), 지우기.
 * 이 기기에서 볼 수 있었던 말만 남는다(귓속말·비밀은 받은 사람 기기에만, 표시를 붙여서).
 */
;(function () {
  if (window.__tkLocalLog) return
  window.__tkLocalLog = true
  var DB = 'tk-locallog', VER = 1
  var app = window.api && typeof window.api.localLogAppend === 'function' ? window.api : null

  // ── IndexedDB ──
  var dbp = null
  function db() {
    if (dbp) return dbp
    dbp = new Promise(function (res, rej) {
      if (!window.indexedDB) return rej(new Error('no idb'))
      var r = indexedDB.open(DB, VER)
      r.onupgradeneeded = function () {
        var d = r.result
        if (!d.objectStoreNames.contains('m')) {
          var s = d.createObjectStore('m', { keyPath: 'k' })
          s.createIndex('room', 'room')
        }
        if (!d.objectStoreNames.contains('rooms')) d.createObjectStore('rooms', { keyPath: 'room' })
      }
      r.onsuccess = function () { res(r.result) }
      r.onerror = function () { rej(r.error) }
    })
    return dbp
  }
  function reqP(r) { return new Promise(function (res, rej) { r.onsuccess = function () { res(r.result) }; r.onerror = function () { rej(r.error) } }) }

  // ── 메시지 → 한 줄 ──
  var TAG_RE = /\[\/?[a-z]+(?:=[^\]]*)?\]/g
  function strip(s) { return String(s || '').replace(TAG_RE, '').replace(/\*/g, '').trim() }
  function lineOf(m) {
    var tag = m.channel === 'ooc' ? '사담' : m.channel === 'group' ? '그룹' : m.channel === 'whisper' ? '귓속말' : ''
    if (m.secret) tag = tag ? tag + '·비밀' : '비밀'
    var body = ''
    var d = m.dice
    if (d && typeof d === 'object') {
      var val = d.roll != null ? d.roll : d.total
      body = '🎲 ' + (d.command || '') + (val != null ? ' → ' + val : '') + (d.label ? ' ' + d.label : '')
      if (m.text) body = strip(m.text) + ' ' + body
    } else if (m.choice) {
      body = '선택지: ' + strip(m.choice.prompt) + ' [' + (m.choice.options || []).map(function (o) { return o.label }).join(' / ') + ']'
    } else if (m.luck) {
      body = '행운 사용 ' + m.luck.cost + ' (남은 ' + m.luck.remaining + ') ' + (m.luck.command || '')
    } else if (m.text) body = strip(m.text)
    if (!body) return null
    return { who: (m.author || '').trim(), body: body, tag: tag }
  }
  var pad = function (n) { return String(n).padStart(2, '0') }
  function ymd(t) { var d = new Date(t); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) }
  function hm(t) { var d = new Date(t); return pad(d.getHours()) + ':' + pad(d.getMinutes()) }
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
  function lineHtml(r) {
    return '<div class="l"><span class="t">' + hm(r.time) + '</span>' + (r.tag ? '<span class="c">[' + esc(r.tag) + ']</span>' : '') +
      (r.who ? '<b>' + esc(r.who) + '</b> ' : '<i>— </i>') + '<span class="x">' + esc(r.body).replace(/\n/g, '<br>') + '</span></div>\n'
  }
  function headHtml(title, date) {
    return '<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>' + esc(title + ' ' + date) + '</title><style>' +
      'body{font:14px/1.65 "Malgun Gothic","Apple SD Gothic Neo",sans-serif;max-width:860px;margin:24px auto;padding:0 16px;color:#222;background:#fff}' +
      'h1{font-size:18px;margin:0 0 4px}.m{color:#777;font-size:12px;margin-bottom:16px}.l{padding:2px 0;border-bottom:1px solid #f0f0f0}' +
      '.t{color:#999;font-size:12px;margin-right:8px;font-variant-numeric:tabular-nums}.c{color:#7a6;font-size:12px;margin-right:6px}b{margin-right:4px}' +
      '</style></head><body><h1>' + esc(title) + '</h1><div class="m">' + esc(date) + ' · 내 기기 대화 기록(글자만)</div>\n'
  }
  function fileName(room) { return (room.title || '세션') + ' (' + String(room.room).slice(0, 6) + ')' }

  // ── 따라 쓰기 ──
  var seen = {} // room → Set(id)
  var loading = {}
  var busy = false
  var lastErr = 0
  function loadSeen(roomId) {
    if (seen[roomId] || loading[roomId]) return loading[roomId] || Promise.resolve()
    loading[roomId] = db().then(function (d) {
      return reqP(d.transaction('m').objectStore('m').index('room').getAllKeys(roomId)).then(function (keys) {
        var s = new Set()
        keys.forEach(function (k) { s.add(String(k).slice(roomId.length + 1)) })
        seen[roomId] = s
      })
    }).catch(function () { seen[roomId] = new Set() }).then(function () { delete loading[roomId] })
    return loading[roomId]
  }
  function tick() {
    if (busy) return
    var I = window.__tkIdx
    if (!I || !I.chat || !I.conn) return
    var cs = I.conn.getState()
    var ch = I.chat.getState()
    if (!cs.roomId || !ch.transport) return
    var roomId = cs.roomId
    if (!seen[roomId]) { loadSeen(roomId); return }
    var S = seen[roomId]
    var fresh = []
    var msgs = ch.messages || []
    for (var i = 0; i < msgs.length; i++) { var m = msgs[i]; if (m && m.id && !S.has(m.id)) fresh.push(m) }
    if (!fresh.length) return
    busy = true
    var room = { room: roomId, title: cs.roomTitle || '세션', code: cs.code || '', last: Date.now() }
    var recs = []
    fresh.forEach(function (m) {
      S.add(m.id)
      var l = lineOf(m)
      if (!l) return
      recs.push({ k: roomId + '|' + m.id, room: roomId, id: m.id, time: m.time || Date.now(), who: l.who, body: l.body, tag: l.tag })
    })
    db().then(function (d) {
      var tx = d.transaction(['m', 'rooms'], 'readwrite')
      var st = tx.objectStore('m')
      recs.forEach(function (r) { st.put(r) })
      tx.objectStore('rooms').put(room)
      return new Promise(function (res, rej) { tx.oncomplete = res; tx.onerror = function () { rej(tx.error) } })
    }).then(function () {
      if (!app || !recs.length) return
      // 날짜별 파일로 나눠 이어 쓰기
      var byDay = {}
      recs.sort(function (a, b) { return a.time - b.time }).forEach(function (r) { (byDay[ymd(r.time)] = byDay[ymd(r.time)] || []).push(r) })
      var chain = Promise.resolve()
      Object.keys(byDay).forEach(function (day) {
        chain = chain.then(function () {
          return app.localLogAppend(fileName(room) + '_' + day, headHtml(room.title, day), byDay[day].map(lineHtml).join(''))
        })
      })
      return chain
    }).catch(function (e) {
      if (Date.now() - lastErr > 60000) { lastErr = Date.now(); try { console.warn('[내 기기 기록] 저장 실패', e) } catch (x) {} }
    }).then(function () { busy = false })
  }

  // ── 목록·내려받기 창 ──
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e }
  function download(name, html) {
    var b = new Blob([html], { type: 'text/html;charset=utf-8' })
    var a = document.createElement('a')
    a.href = URL.createObjectURL(b)
    a.download = name + '.html'
    document.body.appendChild(a)
    a.click()
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove() }, 2000)
  }
  function recsOf(roomId) {
    return db().then(function (d) { return reqP(d.transaction('m').objectStore('m').index('room').getAll(roomId)) })
      .then(function (rs) { return rs.sort(function (a, b) { return a.time - b.time }) })
  }
  window.__tkLocalLogOpen = function () {
    var bg = el('div', 'tk-me-bg')
    var box = el('div', 'tk-me')
    box.setAttribute('role', 'dialog')
    box.setAttribute('aria-label', '내 기기 대화 기록')
    bg.appendChild(box)
    var h = el('div', 'tk-me-h')
    h.appendChild(el('b', null, '내 기기 대화 기록'))
    var x = el('button', 'iconbtn')
    x.type = 'button'
    x.setAttribute('aria-label', '닫기')
    x.textContent = '✕'
    h.appendChild(x)
    box.appendChild(h)
    var body = el('div', 'tk-me-b')
    box.appendChild(body)
    body.appendChild(el('div', 'tk-ss-note', '세션 대화를 받는 즉시 이 기기에 글자로 남겨요' + (app ? ' (문서\\타코야키 박스\\세션 로그 폴더에도 파일로 저장).' : '. 필요할 때 내려받아 두세요.')))
    if (app) {
      var ob = el('button', 'btn sm', '📂 기록 폴더 열기')
      ob.type = 'button'
      ob.addEventListener('click', function () { app.localLogOpen() })
      body.appendChild(ob)
    }
    var list = el('div')
    list.style.cssText = 'display:flex;flex-direction:column;gap:8px'
    body.appendChild(list)
    function close() { bg.remove() }
    x.addEventListener('click', close)
    bg.addEventListener('mousedown', function (e) { if (e.target === bg) close() })
    document.body.appendChild(bg)
    function render() {
      list.innerHTML = ''
      db().then(function (d) { return reqP(d.transaction('rooms').objectStore('rooms').getAll()) }).then(function (rooms) {
        if (!rooms.length) { list.appendChild(el('div', 'tk-ss-note', '아직 남은 기록이 없어요.')); return }
        rooms.sort(function (a, b) { return (b.last || 0) - (a.last || 0) })
        rooms.forEach(function (room) {
          recsOf(room.room).then(function (rs) {
            var days = {}
            rs.forEach(function (r) { (days[ymd(r.time)] = days[ymd(r.time)] || []).push(r) })
            var card = el('div')
            card.style.cssText = 'border:1px solid var(--line2,#343645);border-radius:10px;padding:8px 10px;display:flex;flex-direction:column;gap:6px'
            var top = el('div')
            top.style.cssText = 'display:flex;align-items:center;gap:8px'
            top.appendChild(el('b', null, room.title || '세션'))
            var sp = el('span', 'tk-ss-note', rs.length + '줄')
            sp.style.marginLeft = 'auto'
            top.appendChild(sp)
            var del = el('button', 'btn sm', '지우기')
            del.type = 'button'
            del.addEventListener('click', function () {
              if (!confirm('「' + (room.title || '세션') + '」의 이 기기 기록을 지울까요? (서버 대화는 그대로예요)')) return
              db().then(function (d) {
                var tx = d.transaction(['m', 'rooms'], 'readwrite')
                rs.forEach(function (r) { tx.objectStore('m').delete(r.k) })
                tx.objectStore('rooms').delete(room.room)
                return new Promise(function (res) { tx.oncomplete = res })
              }).then(function () { delete seen[room.room]; render() })
            })
            top.appendChild(del)
            card.appendChild(top)
            var row = el('div')
            row.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px'
            Object.keys(days).sort().reverse().forEach(function (day) {
              var b = el('button', 'btn sm', '⬇ ' + day + ' (' + days[day].length + ')')
              b.type = 'button'
              b.title = '이 날짜 대화를 HTML 파일로 내려받기'
              b.addEventListener('click', function () { download(fileName(room) + '_' + day, headHtml(room.title || '세션', day) + days[day].map(lineHtml).join('') + '</body></html>') })
              row.appendChild(b)
            })
            card.appendChild(row)
            list.appendChild(card)
          })
        })
      }).catch(function () { list.appendChild(el('div', 'tk-ss-note', '이 브라우저는 기기 저장소를 쓸 수 없어요.')) })
    }
    render()
  }

  setInterval(tick, 1500)
})()
