/*
 * 방 글꼴 — GM 이 방에 글꼴을 등록하고(파일 업로드 · 구글 폰트 이름), 모두가 그 글꼴을 쓴다.
 * - 방 글꼴 불러오기: 입장하면 room:fonts:get, 바뀌면 room:fonts 방송을 받아 FontFace / 구글 CSS 로 불러온다.
 * - 대사창·자료 창: GM 이 정한 기본 글꼴을 CSS 로 입힌다. 맵 글자: Room 이 __tkRoomFontsState.defaults.map 을 본다.
 * - 내 화면 글꼴: 등록된 글꼴 중 하나를 골라 앱 화면 전체 글꼴로(이 기기에만, 다른 방에서도 유지).
 * - 채팅 꾸미기: 꾸미기 창의 '글꼴' 칸 → 입력칸 선택 부분을 [font=이름]…[/font] 로 감싼다.
 * - 맵 텍스트 도구: 'B' 옆 글꼴 칸 → 새 글자(그리고 고친 글자)에 그 글꼴. '방 기본'이면 GM 기본값을 따른다.
 * 창 열기: window.__tkFontsOpen() (채팅 도구줄 '글꼴' 버튼).
 */
;(function () {
  'use strict'
  var EMPTY = { fonts: [], defaults: {} }
  window.__tkRoomFontsState = window.__tkRoomFontsState || EMPTY

  function I() { return window.__tkIdx }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e }
  function assetUrl(ref) {
    var base = ''
    try { base = (I() && typeof I().server === 'function' && I().server()) || '' } catch (e) {}
    return (base || location.origin).replace(/\/$/, '') + '/asset/' + String(ref).slice(6)
  }
  function isGM() {
    try { var s = I().conn.getState().self; return !!(s && s.role === 'GM') } catch (e) { return false }
  }
  function sock() { try { return I().sock() } catch (e) { return null } }

  // ── 글꼴 불러오기 ──
  var loaded = {} // key → Promise
  function keyOf(f) { return f.ref ? 'r:' + f.ref + '|' + f.name : 'g:' + f.google }
  function loadFont(f) {
    if (!f) return Promise.resolve()
    var k = keyOf(f)
    if (loaded[k]) return loaded[k]
    if (f.google) {
      var href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(f.google).replace(/%20/g, '+') + ':wght@400;700&display=swap'
      loaded[k] = new Promise(function (res) {
        var l = document.createElement('link')
        l.rel = 'stylesheet'
        l.href = href
        l.onload = function () {
          try { document.fonts.load('16px "' + f.google + '"', '가A').then(res, res) } catch (e) { res() }
        }
        l.onerror = function () { res() }
        document.head.appendChild(l)
      })
    } else if (f.ref && typeof FontFace === 'function') {
      loaded[k] = new FontFace(f.name, 'url("' + assetUrl(f.ref) + '")', { display: 'swap' }).load().then(function (ff) {
        document.fonts.add(ff)
      }, function (e) { try { console.warn('[방 글꼴] 불러오기 실패', f.name, e) } catch (x) {} })
    } else loaded[k] = Promise.resolve()
    return loaded[k]
  }
  function familyCss(name) { return "'" + name + "', var(--font-ui)" }

  // ── CSS 입히기 ──
  var styleEl = null
  function myFont() { try { return JSON.parse(localStorage.getItem('tk-my-font') || 'null') } catch (e) { return null } }
  function setMyFont(f) { try { f ? localStorage.setItem('tk-my-font', JSON.stringify(f)) : localStorage.removeItem('tk-my-font') } catch (e) {} applyCss() }
  function applyCss() {
    if (!styleEl) { styleEl = el('style'); styleEl.id = 'tk-room-fonts'; document.head.appendChild(styleEl) }
    var st = window.__tkRoomFontsState || EMPTY, d = st.defaults || {}, css = []
    var mine = myFont()
    if (mine && mine.name) {
      loadFont(mine)
      css.push("html{--font-ui:'" + mine.name + "', \"Pretendard Variable\", \"Malgun Gothic\", \"Apple SD Gothic Neo\", sans-serif !important}")
    }
    if (d.dialog) css.push('.vn-text,.vn-name{font-family:' + familyCss(d.dialog) + '}')
    if (d.handout) css.push('.handout-split>div:last-child,.handout-present-body,.handout-present-headtitle,.ho-rich{font-family:' + familyCss(d.handout) + '}')
    styleEl.textContent = css.join('\n')
  }
  function apply(state) {
    var st = state && Array.isArray(state.fonts) ? { fonts: state.fonts, defaults: state.defaults || {} } : EMPTY
    window.__tkRoomFontsState = st
    applyCss()
    var all = st.fonts.map(loadFont)
    Promise.all(all).then(function () {
      try { if (typeof window.__tkMapTextRedraw === 'function') window.__tkMapTextRedraw() } catch (e) {}
      syncPickers()
    })
    try { if (typeof window.__tkMapTextRedraw === 'function') window.__tkMapTextRedraw() } catch (e) {}
    syncPickers()
    if (openBody) renderDialog()
  }

  // ── 방 바뀔 때 받기 · 방송 듣기 ──
  var lastRoom = null, boundSock = null
  function tick() {
    var s = sock()
    if (s && s !== boundSock) {
      boundSock = s
      s.on('room:fonts', function (state) { apply(state) })
      s.on('connect', function () { lastRoom = null })
    }
    var roomId = null
    try { roomId = I().conn.getState().roomId } catch (e) {}
    if (roomId !== lastRoom) {
      lastRoom = roomId
      if (!roomId) { apply(EMPTY); return }
      if (s && s.connected) {
        s.timeout(8000).emit('room:fonts:get', function (err, res) {
          if (!err && res && res.ok) apply(res.data)
          else if (err) lastRoom = null // 다음 틱에 다시
        })
      } else lastRoom = null
    }
    syncPickers()
  }

  // ── 고르는 칸(꾸미기 · 맵 텍스트 도구) ──
  var mapPick = null // null = 손대지 않음, '' = 방 기본, 이름 = 그 글꼴
  window.__tkMapTextFontPick = function () { return mapPick }
  function fontOptions(sel, first) {
    var st = window.__tkRoomFontsState || EMPTY, cur = sel.value
    sel.innerHTML = ''
    var o0 = el('option', null, first); o0.value = ''; sel.appendChild(o0)
    st.fonts.forEach(function (f) { var o = el('option', null, f.name); o.value = f.name; o.style.fontFamily = familyCss(f.name); sel.appendChild(o) })
    sel.value = st.fonts.some(function (f) { return f.name === cur }) ? cur : ''
  }
  function syncPickers() {
    var st = window.__tkRoomFontsState || EMPTY
    var has = st.fonts.length > 0
    // 맵 텍스트 도구 — '굵게' 버튼 옆
    var bold = document.querySelector('.maptools .tool[title="굵게"], .map-toolbar .tool[title="굵게"], button.tool[title="굵게"]')
    var mp = document.querySelector('.tk-mapfont')
    if (bold && has) {
      if (!mp || mp.previousElementSibling !== bold) {
        if (mp) mp.remove()
        mp = el('select', 'tool tk-mapfont')
        mp.title = '글꼴 (새 글자 · 고치는 글자에 적용)'
        mp.addEventListener('change', function () { mapPick = mp.value; try { localStorage.setItem('tk-maptext-font', mp.value) } catch (e) {} })
        bold.insertAdjacentElement('afterend', mp)
      }
      var label = '방 기본' + (st.defaults && st.defaults.map ? ' (' + st.defaults.map + ')' : '')
      if (mp.__sig !== JSON.stringify([label, st.fonts.map(function (f) { return f.name })])) {
        mp.__sig = JSON.stringify([label, st.fonts.map(function (f) { return f.name })])
        var keep = mapPick != null ? mapPick : (function () { try { return localStorage.getItem('tk-maptext-font') || '' } catch (e) { return '' } })()
        mp.value = keep
        fontOptions(mp, label)
        mp.value = st.fonts.some(function (f) { return f.name === keep }) ? keep : ''
        if (mapPick == null && mp.value) mapPick = mp.value
      }
    } else if (mp && (!bold || !has)) mp.remove()
    // 꾸미기 창
    var dw = document.querySelector('.decor-win')
    var dp = dw && dw.querySelector('.tk-decorfont')
    if (dw && has && !dp) {
      dp = el('div', 'tk-decorfont')
      dp.appendChild(el('span', null, '글꼴'))
      var sel = el('select', 'input sm')
      sel.setAttribute('aria-label', '글꼴')
      dp.appendChild(sel)
      var hint = el('span', 'muted small', '고르면 입력칸에서 선택한 글자를 그 글꼴로 감싸요')
      dp.appendChild(hint)
      sel.addEventListener('change', function () {
        var name = sel.value
        sel.value = ''
        if (name) wrapChat(name)
      })
      dw.insertBefore(dp, dw.firstChild)
    }
    if (dp) {
      if (!has) dp.remove()
      else {
        var s2 = dp.querySelector('select')
        var sig = JSON.stringify(st.fonts.map(function (f) { return f.name }))
        if (s2.__sig !== sig) { s2.__sig = sig; fontOptions(s2, '글꼴 고르기…') }
      }
    }
  }
  function wrapChat(name) {
    var ta = document.querySelector('textarea[data-chat-input]')
    if (!ta) return
    var v = ta.value, a = ta.selectionStart || 0, b = ta.selectionEnd || 0
    var open = '[font=' + name + ']', close = '[/font]'
    var next, caretA, caretB
    if (b > a) { next = v.slice(0, a) + open + v.slice(a, b) + close + v.slice(b); caretA = a + open.length; caretB = b + open.length }
    else if (v.trim()) { next = open + v + close; caretA = open.length; caretB = open.length + v.length }
    else { next = open + close; caretA = caretB = open.length }
    if (ta.__tkExpr && typeof ta.__tkExpr.setText === 'function') ta.__tkExpr.setText(next)
    else {
      var setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set
      setter.call(ta, next)
      ta.dispatchEvent(new Event('input', { bubbles: true }))
    }
    setTimeout(function () { try { ta.focus(); ta.setSelectionRange(caretA, caretB) } catch (e) {} }, 30)
  }

  // ── 글꼴 창 ──
  var openBody = null, draft = null
  function css() {
    if (document.getElementById('tk-fonts-css')) return
    var s = el('style')
    s.id = 'tk-fonts-css'
    s.textContent = [
      '.tk-fz-bg{position:fixed;inset:0;z-index:2000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center}',
      '.tk-fz{width:min(520px,94vw);max-height:88vh;display:flex;flex-direction:column;background:var(--bg2,#17171c);color:var(--tx,#e8e8ee);border:1px solid var(--line2,#343645);border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,.5);overflow:hidden}',
      '.tk-fz-h{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid var(--line,#2a2a32)}',
      '.tk-fz-h b{flex:1}',
      '.tk-fz-b{padding:12px 14px;overflow:auto;display:flex;flex-direction:column;gap:12px}',
      '.tk-fz-sec{display:flex;flex-direction:column;gap:6px}',
      '.tk-fz-sec>b{font-size:13px}',
      '.tk-fz-note{font-size:11.5px;color:var(--tx3,#9a9aa6);line-height:1.45}',
      '.tk-fz-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
      '.tk-fz-row>label{min-width:70px;font-size:12px;color:var(--tx2,#c9c9d3)}',
      '.tk-fz-row select,.tk-fz-row input[type=text]{flex:1;min-width:140px}',
      '.tk-fz-item{display:flex;align-items:center;gap:8px;padding:6px 8px;border:1px solid var(--line2,#343645);border-radius:9px}',
      '.tk-fz-item .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:16px}',
      '.tk-fz-item .k{font-size:10.5px;color:var(--tx3,#9a9aa6)}',
      '.tk-fz-f{display:flex;justify-content:flex-end;gap:8px;padding:10px 14px;border-top:1px solid var(--line,#2a2a32)}',
      '.tk-decorfont{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 8px}',
      '.tk-decorfont>span:first-child{font-size:12px;font-weight:700}',
      '.tk-decorfont select{max-width:220px}',
      'select.tk-mapfont{max-width:130px;height:30px;padding:0 6px;font-size:12px}'
    ].join('\n')
    document.head.appendChild(s)
  }
  function extMime(name) {
    var e = (String(name).split('.').pop() || '').toLowerCase()
    return { ttf: 'font/ttf', otf: 'font/otf', woff: 'font/woff', woff2: 'font/woff2' }[e] || ''
  }
  function renderDialog() {
    var body = openBody
    if (!body) return
    body.innerHTML = ''
    var st = window.__tkRoomFontsState || EMPTY
    var gm = isGM()
    if (gm && !draft) draft = { fonts: st.fonts.map(function (f) { return Object.assign({}, f) }), defaults: Object.assign({}, st.defaults || {}) }
    var view = gm ? draft : st

    // 내 화면 글꼴
    var s1 = el('div', 'tk-fz-sec')
    s1.appendChild(el('b', null, '내 화면 글꼴'))
    s1.appendChild(el('div', 'tk-fz-note', '앱 화면 전체 글꼴을 바꿔요. 이 기기에서만, 다른 방에 가도 그대로예요.'))
    var r1 = el('div', 'tk-fz-row')
    var my = el('select', 'input sm')
    var mine = myFont()
    var o0 = el('option', null, '앱 기본 (설정 › 테마 글꼴)'); o0.value = ''; my.appendChild(o0)
    var pool = st.fonts.slice()
    if (mine && !pool.some(function (f) { return f.name === mine.name })) pool.push(mine)
    pool.forEach(function (f, i) { var o = el('option', null, f.name); o.value = String(i); o.style.fontFamily = familyCss(f.name); my.appendChild(o); if (mine && f.name === mine.name) my.value = String(i) })
    my.addEventListener('change', function () { var f = pool[+my.value]; setMyFont(my.value === '' ? null : { name: f.name, ref: f.ref, google: f.google }) })
    r1.appendChild(my)
    s1.appendChild(r1)
    body.appendChild(s1)

    // 방 글꼴 목록
    var s2 = el('div', 'tk-fz-sec')
    s2.appendChild(el('b', null, '이 방 글꼴' + (gm ? '' : ' (GM 이 등록)')))
    if (!view.fonts.length) s2.appendChild(el('div', 'tk-fz-note', gm ? '아직 없어요. 아래에서 글꼴 파일을 올리거나 구글 폰트 이름을 넣어 추가해요.' : '아직 등록된 글꼴이 없어요.'))
    view.fonts.forEach(function (f, i) {
      loadFont(f)
      var it = el('div', 'tk-fz-item')
      var nm = el('span', 'nm', f.name + ' — 가나다 ABC 123')
      nm.style.fontFamily = familyCss(f.name)
      it.appendChild(nm)
      it.appendChild(el('span', 'k', f.google ? '구글 폰트' : '파일'))
      if (gm) {
        var del = el('button', 'btn sm', '삭제')
        del.type = 'button'
        del.addEventListener('click', function () {
          draft.fonts.splice(i, 1)
          ;['dialog', 'map', 'handout'].forEach(function (k) { if (draft.defaults[k] === f.name) delete draft.defaults[k] })
          renderDialog()
        })
        it.appendChild(del)
      }
      s2.appendChild(it)
    })
    body.appendChild(s2)

    if (gm) {
      // 추가
      var s3 = el('div', 'tk-fz-sec')
      s3.appendChild(el('b', null, '글꼴 추가'))
      var r3 = el('div', 'tk-fz-row')
      var fi = el('input'); fi.type = 'file'; fi.accept = '.ttf,.otf,.woff,.woff2'; fi.style.display = 'none'
      var fb = el('button', 'btn sm', '📁 글꼴 파일 올리기 (.ttf .otf .woff2)')
      fb.type = 'button'
      fb.addEventListener('click', function () { fi.click() })
      fi.addEventListener('change', function () {
        var file = fi.files && fi.files[0]
        fi.value = ''
        if (!file) return
        var mime = extMime(file.name)
        if (!mime) { alert('.ttf / .otf / .woff / .woff2 파일만 올릴 수 있어요.'); return }
        if (file.size > 30 * 1024 * 1024) { alert('글꼴 파일이 너무 커요(30MB 이하).'); return }
        var name = prompt('글꼴 이름 (채팅 꾸미기 등에서 이 이름으로 골라요)', file.name.replace(/\.[^.]+$/, '').slice(0, 40))
        if (name == null) return
        name = name.trim().slice(0, 40)
        if (!name || /["'<>;\\{}()&]/.test(name)) { alert('이름에 따옴표·꺾쇠·괄호 같은 기호는 쓸 수 없어요.'); return }
        if (draft.fonts.some(function (x) { return x.name === name })) { alert('같은 이름의 글꼴이 이미 있어요.'); return }
        fb.disabled = true
        fb.textContent = '올리는 중…'
        var rd = new FileReader()
        rd.onload = function () {
          I().up({ f: rd.result }).then(function (out) {
            var ref = out && out.f
            if (typeof ref !== 'string' || ref.indexOf('asset:') !== 0) throw new Error('업로드 실패')
            draft.fonts.push({ id: 'f' + Date.now().toString(36), name: name, ref: ref })
            renderDialog()
          }).catch(function () { alert('글꼴 파일을 올리지 못했어요. 잠시 뒤 다시 해 주세요.'); fb.disabled = false; fb.textContent = '📁 글꼴 파일 올리기 (.ttf .otf .woff2)' })
        }
        rd.readAsDataURL(new Blob([file], { type: mime }))
      })
      r3.appendChild(fb)
      r3.appendChild(fi)
      s3.appendChild(r3)
      var r4 = el('div', 'tk-fz-row')
      var gi = el('input', 'input sm'); gi.type = 'text'; gi.placeholder = '구글 폰트 이름 (예: Gowun Dodum)'
      var gb = el('button', 'btn sm', '추가')
      gb.type = 'button'
      gb.addEventListener('click', function () {
        var g = gi.value.trim().replace(/\s+/g, ' ')
        if (!/^[A-Za-z0-9 ]{1,40}$/.test(g)) { alert('fonts.google.com 에 나오는 영문 글꼴 이름을 그대로 넣어 주세요. (예: Gowun Dodum, Nanum Pen Script)'); return }
        if (draft.fonts.some(function (x) { return x.name === g })) { alert('같은 이름의 글꼴이 이미 있어요.'); return }
        draft.fonts.push({ id: 'g' + Date.now().toString(36), name: g, google: g })
        gi.value = ''
        renderDialog()
      })
      r4.appendChild(gi)
      r4.appendChild(gb)
      s3.appendChild(r4)
      s3.appendChild(el('div', 'tk-fz-note', '구글 폰트는 fonts.google.com 에서 마음에 드는 글꼴 이름을 그대로 적으면 돼요. 파일은 이 방 참가자 모두가 내려받아요.'))
      body.appendChild(s3)

      // 기본 글꼴
      var s4 = el('div', 'tk-fz-sec')
      s4.appendChild(el('b', null, '방 기본 글꼴 (모두에게 적용)'))
      ;[['dialog', '대사창'], ['map', '맵 글자'], ['handout', '자료 창']].forEach(function (k) {
        var r = el('div', 'tk-fz-row')
        r.appendChild(el('label', null, k[1]))
        var sel = el('select', 'input sm')
        var a0 = el('option', null, '앱 기본'); a0.value = ''; sel.appendChild(a0)
        draft.fonts.forEach(function (f) { var o = el('option', null, f.name); o.value = f.name; sel.appendChild(o) })
        sel.value = draft.defaults[k[0]] || ''
        sel.addEventListener('change', function () { if (sel.value) draft.defaults[k[0]] = sel.value; else delete draft.defaults[k[0]] })
        r.appendChild(sel)
        s4.appendChild(r)
      })
      s4.appendChild(el('div', 'tk-fz-note', '맵 글자는 텍스트 도구의 글꼴 칸에서 글자마다 따로 고를 수도 있어요. 고르지 않은 글자는 여기서 정한 글꼴을 따라가요.'))
      body.appendChild(s4)
    }
  }
  window.__tkFontsOpen = function () {
    css()
    draft = null
    var bg = el('div', 'tk-fz-bg')
    var box = el('div', 'tk-fz')
    box.setAttribute('role', 'dialog')
    box.setAttribute('aria-label', '글꼴')
    bg.appendChild(box)
    var h = el('div', 'tk-fz-h')
    h.appendChild(el('b', null, '글꼴'))
    var x = el('button', 'iconbtn', '✕'); x.type = 'button'; x.setAttribute('aria-label', '닫기')
    h.appendChild(x)
    box.appendChild(h)
    var body = el('div', 'tk-fz-b')
    box.appendChild(body)
    var foot = el('div', 'tk-fz-f')
    box.appendChild(foot)
    function close() { openBody = null; draft = null; bg.remove() }
    x.addEventListener('click', close)
    bg.addEventListener('mousedown', function (e) { if (e.target === bg) close() })
    openBody = body
    renderDialog()
    if (isGM()) {
      var save = el('button', 'btn sm pri', '방 글꼴 저장')
      save.type = 'button'
      save.addEventListener('click', function () {
        var s = sock()
        if (!s || !draft) return
        save.disabled = true
        s.timeout(15000).emit('room:fonts:set', { fonts: draft.fonts, defaults: draft.defaults }, function (err, res) {
          save.disabled = false
          if (err || !res || !res.ok) { alert('저장하지 못했어요: ' + ((res && res.error) || '서버 응답 없음')); return }
          draft = null
          apply(res.data)
          close()
        })
      })
      foot.appendChild(save)
    }
    var cl = el('button', 'btn sm', '닫기'); cl.type = 'button'; cl.addEventListener('click', close)
    foot.appendChild(cl)
    document.body.appendChild(bg)
  }

  function start() {
    css()
    applyCss()
    setInterval(tick, 1000)
    tick()
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start)
  else start()
})()
