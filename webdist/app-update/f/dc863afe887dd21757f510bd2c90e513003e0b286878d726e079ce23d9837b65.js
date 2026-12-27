/* 앱 화면 판 표시 + 새 판 알림
 * - 로비 왼쪽 아래에 작게 '앱 화면 판 …' — 앱 파일을 덮어쓴 뒤 새 판이 적용됐는지 확인용.
 * - 서버의 app-version.json(웹판 폴더)과 비교해 이 앱이 예전 판이면 로비 위에 안내를 띄운다.
 *   판 번호는 'MM-DD' + 글자(같은 날 여러 판이면 a, b, c …). 서버 판이 더 새것일 때만 알린다.
 * - 자동 업데이트가 든 앱(본체에 update:* 창구가 있음)은 새 판을 뒤에서 받아 두고 '지금 적용' 단추를 띄운다.
 *   로비에서만 확인하고, 누르지 않으면 다음에 앱을 켤 때 적용된다(세션 중에는 바꾸지 않는다).
 */
;(function () {
  var BUILD = '12-27d'
  window.__tkAppBuild = BUILD
  var latest = null, note = '', checkedAt = 0

  function rank(b) {
    var m = /^(\d{1,2})-(\d{1,2})([a-z]*)$/.exec(String(b || '').trim())
    if (!m) return null
    var mon = +m[1], day = +m[2]
    // 해가 바뀌어도 이어지게: 지금 달보다 한참 뒤 달(예: 1월에 본 12월 판)은 작년 판으로 본다
    var now = new Date().getMonth() + 1
    var year = mon - now > 6 ? -1 : 0
    var suf = 0
    for (var i = 0; i < m[3].length; i++) suf = suf * 27 + (m[3].charCodeAt(i) - 96)
    return ((year * 12 + mon) * 32 + day) * 1000 + suf
  }
  function serverUrl() {
    try {
      var I = window.__tkIdx
      if (I && typeof I.server === 'function') return String(I.server() || '').replace(/\/+$/, '')
    } catch (e) {}
    try { return String(localStorage.getItem('orpg-server-url') || '').replace(/\/+$/, '') } catch (e) { return '' }
  }
  // 자동 업데이트 창구 — 예전 앱 본체에는 없다(그때는 아래 안내만 띄운다)
  var auto = null, upd = null
  function ipc(ch, a) {
    try { return Promise.resolve(window.electron.ipcRenderer.invoke(ch, a)).catch(function () { return null }) } catch (e) { return Promise.resolve(null) }
  }
  ipc('update:info').then(function (i) { auto = i && i.shell ? i : false })
  function check() {
    if (auto === null) return
    if (auto) {
      var t = Date.now(), srv = serverUrl()
      if (!srv || t - checkedAt < 10 * 60 * 1000) return
      checkedAt = t
      ipc('update:check', srv).then(function (r) {
        if (!r) return
        if (r.state === 'error') checkedAt = Date.now() - 9 * 60 * 1000 // 1분 뒤 다시
        upd = r
        latest = r.build; note = r.note || ''
        tick()
      })
      return
    }
    var now = Date.now()
    if (now - checkedAt < 10 * 60 * 1000) return
    var base = serverUrl()
    if (!base) return
    checkedAt = now
    fetch(base + '/app-version.json?t=' + now, { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null })
      .then(function (j) {
        if (!j || !j.build) return
        latest = String(j.build)
        note = typeof j.note === 'string' ? j.note : ''
        tick()
      })
      .catch(function () {})
  }
  function dismissed() { try { return localStorage.getItem('tk-app-update-hide') === latest } catch (e) { return false } }

  function banner(lobby) {
    var el = document.getElementById('tk-app-update')
    var a = rank(BUILD), b = rank(latest)
    var show = auto ? lobby && upd && (upd.state === 'ready' || upd.state === 'manual') && !dismissed() : lobby && latest && a != null && b != null && b > a && !dismissed()
    if (!show) { if (el) el.remove(); return }
    if (el) return
    el = document.createElement('div')
    el.id = 'tk-app-update'
    el.style.cssText = 'position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:60;max-width:min(560px,92vw);' +
      'display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:10px;font-size:13px;line-height:1.45;' +
      'background:var(--bg2,#1b2030);color:var(--tx1,#e8ebf3);border:1px solid var(--accent,#7b8cff);box-shadow:0 6px 24px rgba(0,0,0,.4)'
    var txt = document.createElement('div')
    txt.style.flex = '1'
    var b1 = document.createElement('b')
    var ready = !!(auto && upd && upd.state === 'ready')
    b1.textContent = ready ? '새 판(' + latest + ')이 준비됐어요' : '새 PC 앱 판(' + latest + ')이 나왔어요'
    txt.appendChild(b1)
    txt.appendChild(document.createElement('br'))
    txt.appendChild(document.createTextNode(ready ? '지금 적용하면 화면이 한 번 새로 열려요. 닫으면 다음에 앱을 켤 때 적용돼요.' + (note ? ' (' + note + ')' : '') : '지금 앱은 ' + BUILD + ' 판이에요. 방장에게 새 앱 파일을 받아 바꿔 주세요.' + (note ? ' (' + note + ')' : '')))
    var x = document.createElement('button')
    x.type = 'button'
    x.className = 'btn xs'
    x.textContent = '닫기'
    x.title = '이 판 알림은 다시 띄우지 않아요'
    x.addEventListener('click', function () {
      try { localStorage.setItem('tk-app-update-hide', latest) } catch (e) {}
      el.remove()
    })
    el.appendChild(txt)
    if (ready) {
      var go = document.createElement('button')
      go.type = 'button'
      go.className = 'btn xs pri'
      go.id = 'tk-app-update-go'
      go.style.whiteSpace = 'nowrap'
      go.textContent = '지금 적용'
      go.addEventListener('click', function () {
        go.disabled = true
        go.textContent = '적용 중…'
        ipc('update:apply').then(function (r) { if (!r || !r.ok) { go.textContent = '다음에 켤 때 적용돼요' } })
      })
      el.appendChild(go)
    }
    el.appendChild(x)
    document.body.appendChild(el)
  }

  function tick() {
    var lobby = document.querySelector('.sessions-wrap')
    var tag = document.getElementById('tk-build')
    if (lobby && !tag) {
      tag = document.createElement('div')
      tag.id = 'tk-build'
      tag.textContent = '앱 화면 판 ' + BUILD
      tag.style.cssText = 'position:fixed;left:8px;bottom:6px;font-size:10px;opacity:.45;pointer-events:none;z-index:5;color:var(--tx3,#8b93a7)'
      document.body.appendChild(tag)
    } else if (!lobby && tag) tag.remove()
    // 방 안(.app)만 아니면 확인·안내 — 로비에서 세션 창을 닫아 둬도, 로그인 화면에서도 보이게
    var out = !document.querySelector('.app') && !!document.querySelector('#root > *')
    if (out) check()
    banner(out)
  }
  setInterval(tick, 1500)
})()
