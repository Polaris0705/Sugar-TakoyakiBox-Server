/*
 * @표정 선택창 (exprPicker)
 *
 * 채팅 입력창에서 '@'를 치면 지금 말하는 캐릭터의 표정(스탠딩) 썸네일을 입력창 위에 띄운다.
 * - '@웃' 처럼 이어 치면 그 이름이 들어간 명령어만 남긴다.
 * - 썸네일을 누르거나 ←→ 후 Enter/Tab → 그 표정으로 바로 바뀐다(채팅은 보내지 않음).
 *   바꾼 뒤 입력창의 '@…'는 지운다.
 * - 왼쪽에 큰 미리보기. 마우스를 올리거나 방향키로 고르면 바뀐다.
 * 표정을 바꾸는 방법은 Chat 번들이 입력창(textarea[data-chat-input])에 붙여 둔 __tkExpr
 * (= /명령어와 같은 경로, 분리 창·고정 화자 포함)를 그대로 쓴다.
 */
;(function () {
  if (window.__tkExprPicker) return
  window.__tkExprPicker = true

  var css =
    '.xp-pop{position:fixed;z-index:9000;display:flex;gap:10px;padding:10px;border-radius:12px;' +
    'background:var(--bg2,#14171f);border:1px solid var(--line2,rgba(255,255,255,.14));box-shadow:0 10px 30px rgba(0,0,0,.35);color:var(--tx,#e8eaf0);' +
    'font-size:12px;max-width:min(560px,calc(100vw - 16px));box-sizing:border-box}' +
    '.xp-prev{flex:0 0 auto;width:132px;display:flex;flex-direction:column;gap:6px}' +
    '.xp-prev-img{position:relative;overflow:hidden;width:132px;height:168px;border-radius:8px;background:color-mix(in srgb,var(--tx,#fff) 6%,transparent)}' +
    '.xp-prev-n{font-weight:700;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.xp-side{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:6px}' +
    '.xp-head{display:flex;justify-content:space-between;gap:8px;color:var(--tx2,#aab1c2)}' +
    '.xp-head b{color:var(--tx,#e8eaf0)}' +
    '.xp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(62px,1fr));gap:6px;max-height:196px;overflow:auto;padding:2px}' +
    '.xp-it{display:flex;flex-direction:column;align-items:center;gap:3px;padding:4px;border-radius:8px;border:1px solid transparent;' +
    'background:color-mix(in srgb,var(--tx,#fff) 4%,transparent);cursor:pointer;color:inherit;font:inherit}' +
    '.xp-it:hover,.xp-it.sel{border-color:var(--accent,#7b8cff);background:color-mix(in srgb,var(--accent,#7b8cff) 16%,transparent)}' +
    '.xp-it.cur .xp-l::after{content:" · 지금";color:var(--ok,#2fa36b)}' +
    '.xp-th{position:relative;width:54px;height:68px;overflow:hidden;border-radius:6px}' +
    '.xp-th img,.xp-prev-img img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain}' +
    '.xp-th.face{width:60px;height:60px}' +
    '.xp-prev-img.face{height:132px}' +
    '.xp-th.face img,.xp-prev-img.face img{object-fit:fill;max-width:none;max-height:none}' +
    '.xp-l{max-width:62px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:11px}' +
    '.xp-empty{color:var(--tx2,#aab1c2);padding:8px 2px}' +
    '.xp-hint{color:var(--tx3,#7d8496);font-size:11px}' +
    '@media (max-width:560px){.xp-pop{gap:8px;padding:8px}.xp-prev{width:92px}.xp-prev-img{width:92px;height:116px}.xp-prev-img.face{height:92px}' +
    '.xp-hint{display:none}.xp-head b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:150px;display:inline-block;vertical-align:bottom}' +
    '.xp-grid{grid-template-columns:repeat(auto-fill,minmax(58px,1fr));max-height:200px}}'

  var pop = null
  var state = null // { ta, api, items, sel, tokenStart, q }
  var dismissedFor = null // Esc 로 닫은 토큰(같은 글자 그대로면 다시 안 띄움)

  function el(tag, cls, text) {
    var e = document.createElement(tag)
    if (cls) e.className = cls
    if (text != null) e.textContent = text
    return e
  }

  function tokenAt(ta) {
    var v = ta.value || ''
    var pos = ta.selectionStart == null ? v.length : ta.selectionStart
    if (ta.selectionEnd != null && ta.selectionEnd !== pos) return null
    var before = v.slice(0, pos)
    var m = /(^|\s)@([^\s@]*)$/.exec(before)
    if (!m) return null
    return { start: m.index + m[1].length, end: pos, q: m[2] }
  }

  function listFor(api, q) {
    var c = api && api.char
    if (!c || !c.portrait) return null
    var st = c.portrait.standings || []
    var cmds = c.portrait.commands || []
    var cur = c.portrait.currentExpression || 0
    var ql = (q || '').toLowerCase()
    var out = []
    for (var i = 0; i < st.length; i++) {
      if (typeof st[i] !== 'string' || !st[i]) continue
      var cmd = String(cmds[i] || '').replace(/^\/+/, '').trim()
      var label = cmd || '#' + (i + 1)
      if (ql) {
        var hay = (cmd + ' #' + (i + 1) + ' ' + (i + 1)).toLowerCase()
        if (hay.indexOf(ql) < 0) continue
      }
      out.push({ i: i, label: label, cmd: cmd, src: st[i], adj: (c.portrait.standingAdjust || [])[i] || null, cur: i === cur, starts: !!ql && cmd.toLowerCase().indexOf(ql) === 0 })
    }
    // 시트의 '얼굴 위치'(이 기기 저장) — 있으면 얼굴만 보이게
    var face = null
    try { if (window.__tkFaceFor) face = window.__tkFaceFor(st.map(function (u) { return url(api, u) }).concat(st)) } catch (e) {}
    out.forEach(function (it) { it.face = face })
    if (ql) out.sort(function (a, b) { return (b.starts ? 1 : 0) - (a.starts ? 1 : 0) || a.i - b.i })
    return { name: (c.info && c.info.name) || '', items: out, total: st.length }
  }

  function url(api, src) {
    try { return (api.resolve && api.resolve(src)) || src } catch (e) { return src }
  }

  // 썸네일 그리기 — 얼굴 위치가 있으면 그 부분만(시트 목록과 같은 방식), 없으면 '조정'의 자르기, 그것도 없으면 전신.
  function paint(box, api, it) {
    var u = url(api, it.src)
    var img = box.querySelector('img')
    if (!img) { img = document.createElement('img'); img.alt = ''; img.draggable = false; box.appendChild(img) }
    box.classList.toggle('face', !!it.face)
    function lay() {
      var st = img.style
      if (it.face) {
        var nw = img.naturalWidth, nh = img.naturalHeight
        if (!nw || !nh) return
        var w = 100 / it.face.s
        st.width = w + '%'
        st.height = 'auto'
        st.left = (50 - it.face.cx * w) + '%'
        st.top = (50 - it.face.cy * (nh / nw) * w) * (box.clientWidth / (box.clientHeight || box.clientWidth)) + '%'
        st.objectViewBox = ''
      } else {
        st.width = st.height = '100%'
        st.left = st.top = '0'
        var c = it.adj && it.adj.c
        st.objectViewBox = c ? 'inset(' + c[1] * 100 + '% ' + c[2] * 100 + '% ' + c[3] * 100 + '% ' + c[0] * 100 + '%)' : ''
      }
    }
    img.onload = lay
    if (img.getAttribute('src') !== u) img.src = u
    lay()
  }

  function hide() {
    if (pop) pop.style.display = 'none'
    state = null
  }

  function ensurePop() {
    if (pop) return pop
    pop = el('div', 'xp-pop')
    pop.style.display = 'none'
    pop.addEventListener('mousedown', function (e) { e.preventDefault() })
    document.body.appendChild(pop)
    return pop
  }

  function setSel(n) {
    if (!state || !state.items.length) return
    var len = state.items.length
    state.sel = ((n % len) + len) % len
    var its = pop.querySelectorAll('.xp-it')
    for (var k = 0; k < its.length; k++) its[k].classList.toggle('sel', k === state.sel)
    var it = state.items[state.sel]
    var pv = pop.querySelector('.xp-prev-img')
    if (pv) paint(pv, state.api, it)
    var pn = pop.querySelector('.xp-prev-n')
    if (pn) pn.textContent = it.label
    if (its[state.sel] && its[state.sel].scrollIntoView) its[state.sel].scrollIntoView({ block: 'nearest' })
  }

  function render(ta, api, tok) {
    var L = listFor(api, tok.q)
    if (!L) return hide()
    var p = ensurePop()
    p.innerHTML = ''
    state = { ta: ta, api: api, items: L.items, sel: 0, tok: tok }
    var prev = el('div', 'xp-prev')
    prev.appendChild(el('div', 'xp-prev-img'))
    prev.appendChild(el('div', 'xp-prev-n', ''))
    var side = el('div', 'xp-side')
    var head = el('div', 'xp-head')
    var t = el('span')
    t.appendChild(el('b', null, L.name || '캐릭터'))
    t.appendChild(document.createTextNode(' 표정'))
    head.appendChild(t)
    head.appendChild(el('span', 'xp-hint', '클릭=바로 적용 · ←→ Enter · Esc'))
    side.appendChild(head)
    if (!L.items.length) {
      side.appendChild(el('div', 'xp-empty', L.total ? '“' + tok.q + '” 이(가) 들어간 표정 명령어가 없어요.' : '등록된 스탠딩이 없어요. 캐릭터 시트 › 스탠딩 · 표정에서 추가하세요.'))
      p.appendChild(side)
    } else {
      var grid = el('div', 'xp-grid')
      L.items.forEach(function (it, k) {
        var b = el('button', 'xp-it' + (it.cur ? ' cur' : ''))
        b.type = 'button'
        b.title = (it.cmd ? '@' + it.cmd : '명령어 없음 (' + it.label + ')') + ' — 클릭하면 바로 이 표정으로'
        var th = el('div', 'xp-th')
        paint(th, api, it)
        b.appendChild(th)
        b.appendChild(el('div', 'xp-l', it.label))
        b.addEventListener('mousemove', function () { if (state && state.sel !== k) setSel(k) })
        b.addEventListener('click', function () { choose(k) })
        grid.appendChild(b)
      })
      side.appendChild(grid)
      p.appendChild(prev)
      p.appendChild(side)
    }
    p.style.display = 'flex'
    place(ta)
    if (L.items.length) {
      var ci = 0
      for (var k = 0; k < L.items.length; k++) if (L.items[k].cur && !tok.q) ci = k
      setSel(ci)
    }
  }

  function place(ta) {
    if (!pop || pop.style.display === 'none') return
    var r = ta.getBoundingClientRect()
    var w = pop.offsetWidth, h = pop.offsetHeight
    var left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8))
    var top = r.top - h - 8
    if (top < 8) top = Math.min(window.innerHeight - h - 8, r.bottom + 8)
    pop.style.left = left + 'px'
    pop.style.top = top + 'px'
  }

  function choose(k) {
    if (!state || !state.items[k]) return
    var s = state, it = s.items[k], ta = s.ta
    try { s.api.apply(it.i) } catch (e) {}
    var v = ta.value || ''
    var tok = tokenAt(ta) || s.tok
    var before = v.slice(0, tok.start), after = v.slice(tok.end)
    if (/\s$/.test(before) && /^\s/.test(after)) after = after.replace(/^\s+/, ' ').slice(1)
    var nv = before + after
    var caret = before.length
    hide()
    try { s.api.setText(nv) } catch (e) {}
    requestAnimationFrame(function () {
      try { ta.focus(); ta.setSelectionRange(caret, caret) } catch (e) {}
    })
  }

  function update(ta) {
    if (!ta || !ta.matches || !ta.matches('textarea[data-chat-input]')) return
    var api = ta.__tkExpr
    var tok = tokenAt(ta)
    if (!tok || !api || !api.char) return hide()
    var key = ta.value + '|' + tok.start
    if (dismissedFor === key) return hide()
    dismissedFor = null
    render(ta, api, tok)
  }

  // 채팅 '표정' 버튼 — @ 없이 바로 연다(고르면 입력창 글자는 그대로).
  window.__tkExprOpen = function (ta) {
    if (!ta) return
    var api = ta.__tkExpr
    try { ta.focus() } catch (e) {}
    var pos = ta.selectionStart == null ? (ta.value || '').length : ta.selectionStart
    if (!api || !api.char) {
      var p = ensurePop()
      p.innerHTML = ''
      p.appendChild(el('div', 'xp-empty', '말할 캐릭터를 먼저 고르세요 (입력창 위 캐릭터 선택).'))
      p.style.display = 'flex'
      state = { ta: ta, api: api, items: [], sel: 0, tok: { start: pos, end: pos, q: '' } }
      place(ta)
      return
    }
    render(ta, api, { start: pos, end: pos, q: '' })
  }

  function start() {
    var st = document.createElement('style')
    st.id = 'xp-style'
    st.textContent = css
    document.head.appendChild(st)
    document.addEventListener('input', function (e) { update(e.target) }, true)
    document.addEventListener('click', function (e) {
      if (pop && pop.contains(e.target)) return
      if (e.target && e.target.matches && e.target.matches('textarea[data-chat-input]')) update(e.target)
      else hide()
    }, true)
    document.addEventListener('keyup', function (e) {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'Home' || e.key === 'End') {
        if (!state) update(e.target)
      }
    }, true)
    document.addEventListener('focusout', function (e) {
      if (state && e.target === state.ta) setTimeout(function () { if (state && document.activeElement !== state.ta) hide() }, 120)
    }, true)
    // 방향키·Enter·Esc — React 보다 먼저 잡아서(캡처 단계) 채팅이 전송되지 않게 한다.
    document.addEventListener('keydown', function (e) {
      if (!state || e.target !== state.ta) return
      if (e.isComposing || e.keyCode === 229) return
      var n = state.items.length
      if (e.key === 'Escape') {
        dismissedFor = state.ta.value + '|' + state.tok.start
        hide()
      } else if (n && (e.key === 'ArrowRight' || e.key === 'ArrowDown')) setSel(state.sel + 1)
      else if (n && (e.key === 'ArrowLeft' || e.key === 'ArrowUp')) setSel(state.sel - 1)
      else if (n && ((e.key === 'Enter' && !e.shiftKey) || e.key === 'Tab')) choose(state.sel)
      else return
      e.preventDefault()
      e.stopImmediatePropagation()
    }, true)
    window.addEventListener('resize', function () { if (state) place(state.ta) })
    window.addEventListener('scroll', function () { if (state) place(state.ta) }, true)
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start)
  else start()
})()
