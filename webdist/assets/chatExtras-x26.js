/*
 * 채팅 부가 기능 (chatExtras)
 *
 * 1) 스크립트 캐릭터 (GM) — 캐릭터 시트 › 스탠딩 · 표정 맨 위 '스크립트 캐릭터' 칸.
 *    켜 두면 그 캐릭터로 말할 때 모든 채팅이 프로필·이름 없이 스크립트로, 여기서 정한 양식
 *    (글자색·배경·굵게·크기·정렬 + '{내용}' 이 들어간 문구 틀)으로 나간다. 주사위 명령은 그대로.
 *    저장: portrait.scriptStyle = { on, fmt, tpl } (실제 적용은 Chat 번들의 전송 경로).
 * 2) 꾸미기 북마크 편집 — 북마크 줄마다 '편집' 버튼: 태그는 숨기고 글자·링크(이미지 주소)만 칸으로 고친다.
 */
;(function () {
  if (window.__tkChatExtras) return
  window.__tkChatExtras = true

  var css = [
    '.tk-ss{margin:4px 0 12px;border:1px solid var(--sheet-border,var(--line2,#343645));border-radius:10px;background:rgba(255,255,255,.02)}',
    '.tk-ss>summary{cursor:pointer;padding:8px 10px;font-weight:700;font-size:13px;display:flex;align-items:center;gap:6px;list-style:none}',
    '.tk-ss>summary::-webkit-details-marker{display:none}',
    '.tk-ss>summary .on{margin-left:auto;font-size:11px;font-weight:700;padding:1px 7px;border-radius:9px;background:var(--sheet,var(--accent,#7b8cff));color:#fff}',
    '.tk-ss-b{padding:0 10px 10px;display:flex;flex-direction:column;gap:8px;font-size:12px}',
    '.tk-ss-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap}',
    '.tk-ss-row>label.l{min-width:56px;color:var(--tx3,#8b93a7)}',
    '.tk-ss-t{height:28px;min-width:30px;padding:0 8px;border-radius:6px;border:1px solid var(--line2,#3a3a44);background:transparent;color:inherit;font:inherit;cursor:pointer}',
    '.tk-ss-t.on{border-color:var(--sheet,var(--accent,#7b8cff));background:color-mix(in srgb,var(--sheet,var(--accent,#7b8cff)) 22%,transparent)}',
    '.tk-ss input[type=color]{width:30px;height:26px;padding:0;border:1px solid var(--line2,#3a3a44);border-radius:6px;background:none}',
    '.tk-ss-prev{padding:8px 10px;border-radius:8px;background:var(--bg,#0f1015);border:1px dashed var(--line2,#3a3a44);min-height:20px;line-height:1.6}',
    '.tk-ss-note{color:var(--tx3,#8b93a7);font-size:11px}',
    '.tk-me-bg{position:fixed;inset:0;z-index:9650;background:rgba(0,0,0,.5);display:grid;place-items:center}',
    '.tk-me{width:min(520px,calc(100vw - 20px));max-height:calc(100vh - 20px);overflow:auto;border-radius:14px;background:var(--bg2,#17181f);border:1px solid var(--line2,#343645);color:var(--tx,#e8e8ee);display:flex;flex-direction:column}',
    '.tk-me-h{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid var(--line,#2a2a32)}',
    '.tk-me-h b{flex:1}',
    '.tk-me-b{padding:12px 14px;display:flex;flex-direction:column;gap:10px}',
    '.tk-me-f{display:flex;flex-direction:column;gap:4px;font-size:12px}',
    '.tk-me-f span{color:var(--tx3,#8b93a7)}',
    '.tk-me-f input,.tk-me-f textarea{width:100%;box-sizing:border-box}',
    '.tk-me-prev{padding:8px 10px;border-radius:8px;background:var(--bg,#0f1015);border:1px dashed var(--line2,#3a3a44);line-height:1.6;word-break:break-all}',
    '.tk-me-foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 14px;border-top:1px solid var(--line,#2a2a32)}',
    '.tk-me-edit{width:24px;height:24px}',
    '.tk-newmsg{position:fixed;z-index:60;transform:translateX(-50%);display:none;align-items:center;gap:4px;height:32px;padding:0 14px;border-radius:16px;border:0;' +
      'background:var(--accent,#7b8cff);color:#fff;font:inherit;font-size:13px;font-weight:700;box-shadow:0 6px 18px rgba(0,0,0,.35);cursor:pointer}',
    '.tk-newmsg .material-symbols-outlined{font-size:18px!important}'
  ].join('\n')

  function el(tag, cls, text) {
    var e = document.createElement(tag)
    if (cls) e.className = cls
    if (text != null) e.textContent = text
    return e
  }
  function icon(name, size) {
    var s = el('span', 'material-symbols-outlined', name)
    s.setAttribute('aria-hidden', 'true')
    if (size) s.style.fontSize = size + 'px'
    return s
  }
  function isGM() { try { return (window.__tkIdx.conn.getState().self || {}).role === 'GM' } catch (e) { return false } }
  function md(src) { try { return window.__tkIdx.md(src) } catch (e) { return String(src).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c] }) } }

  // ── 1) 스크립트 캐릭터 ──
  var SIZES = [12, 14, 16, 20, 24, 32]
  function ensureScriptPanels() {
    var grids = document.querySelectorAll('.standing-grid')
    for (var g = 0; g < grids.length; g++) {
      var grid = grids[g]
      var hook = grid.__tkStand
      if (!hook) continue
      var host = grid.parentElement
      var panel = host.querySelector(':scope > .tk-ss')
      if (!isGM() || hook.ro) { if (panel) panel.remove(); continue }
      if (!panel) {
        panel = buildPanel(grid)
        var anchor = null
        var kids = host.children
        for (var i = 0; i < kids.length; i++) {
          var k = kids[i]
          if (k.querySelector && (k.querySelector('.ss-ctl') || k.querySelector('input[type=number][placeholder="기본"]'))) { anchor = k; break }
        }
        host.insertBefore(panel, anchor || grid)
      }
      if (panel.__sync) panel.__sync()
    }
  }

  function buildPanel(grid) {
    var d = el('details', 'tk-ss')
    var sum = el('summary')
    sum.appendChild(icon('theater_comedy', 16))
    sum.appendChild(el('span', null, '스크립트 캐릭터 (GM)'))
    var badge = el('span', 'on', '켜짐')
    sum.appendChild(badge)
    d.appendChild(sum)
    var b = el('div', 'tk-ss-b')
    d.appendChild(b)

    var st = null // 편집 중인 값
    function load() {
      var c = grid.__tkStand.char
      var s = (c.portrait || {}).scriptStyle || {}
      return { on: !!s.on, fmt: Object.assign({ b: false, i: false, u: false, s: false, color: '', bg: '', size: 0, align: '', bubble: false, plain: false }, s.fmt || {}), tpl: s.tpl || '' }
    }
    var timer = null
    function save() {
      clearTimeout(timer)
      timer = setTimeout(function () {
        var hk = grid.__tkStand
        var c = hk.char
        var p = c.portrait || {}
        var f = st.fmt
        var any = f.b || f.i || f.u || f.s || f.color || f.bg || f.size || f.align || f.plain
        var val = st.on || any || st.tpl ? { on: st.on, fmt: f, tpl: st.tpl || undefined } : undefined
        hk.save(Object.assign({}, c, { portrait: Object.assign({}, p, { scriptStyle: val }) }))
      }, 350)
    }

    var onRow = el('label', 'tk-ss-row')
    var onBox = el('input')
    onBox.type = 'checkbox'
    onRow.appendChild(onBox)
    onRow.appendChild(el('span', null, '이 캐릭터로 말하면 항상 스크립트로 보내기 (프로필·이름 없이, 아래 양식으로)'))
    b.appendChild(onRow)
    onBox.addEventListener('change', function () { st.on = onBox.checked; render(); save() })

    var r1 = el('div', 'tk-ss-row')
    r1.appendChild(el('label', 'l', '글자'))
    var toggles = [['b', '굵게', 'format_bold'], ['i', '기울임', 'format_italic'], ['u', '밑줄', 'format_underlined'], ['s', '취소선', 'strikethrough_s']]
    var tBtns = {}
    toggles.forEach(function (t) {
      var x = el('button', 'tk-ss-t')
      x.type = 'button'
      x.title = t[1]
      x.setAttribute('aria-label', t[1])
      x.appendChild(icon(t[2], 16))
      x.addEventListener('click', function () { st.fmt[t[0]] = !st.fmt[t[0]]; render(); save() })
      tBtns[t[0]] = x
      r1.appendChild(x)
    })
    var size = el('select', 'input sm')
    size.title = '글자 크기'
    size.appendChild(new Option('크기 기본', ''))
    SIZES.forEach(function (n) { size.appendChild(new Option(n + 'px', String(n))) })
    size.addEventListener('change', function () { st.fmt.size = Number(size.value) || 0; render(); save() })
    r1.appendChild(size)
    b.appendChild(r1)

    var r2 = el('div', 'tk-ss-row')
    function colorPick(label, key) {
      r2.appendChild(el('label', 'l', label))
      var c = el('input')
      c.type = 'color'
      c.title = label
      var x = el('button', 'tk-ss-t', '없음')
      x.type = 'button'
      c.addEventListener('input', function () { st.fmt[key] = c.value; render(); save() })
      x.addEventListener('click', function () { st.fmt[key] = ''; render(); save() })
      r2.appendChild(c)
      r2.appendChild(x)
      return { c: c, x: x }
    }
    var fc = colorPick('글자색', 'color')
    var bc = colorPick('배경', 'bg')
    b.appendChild(r2)

    var r3 = el('div', 'tk-ss-row')
    r3.appendChild(el('label', 'l', '정렬'))
    var aBtns = {}
    ;[['left', '왼쪽', 'format_align_left'], ['center', '가운데', 'format_align_center'], ['right', '오른쪽', 'format_align_right']].forEach(function (a) {
      var x = el('button', 'tk-ss-t')
      x.type = 'button'
      x.title = a[1]
      x.setAttribute('aria-label', a[1] + ' 정렬')
      x.appendChild(icon(a[2], 16))
      x.addEventListener('click', function () { st.fmt.align = st.fmt.align === a[0] ? '' : a[0]; render(); save() })
      aBtns[a[0]] = x
      r3.appendChild(x)
    })
    var plainL = el('label', 'tk-ss-row')
    var plain = el('input')
    plain.type = 'checkbox'
    plainL.appendChild(plain)
    plainL.appendChild(el('span', null, '투명 배경'))
    plain.addEventListener('change', function () { st.fmt.plain = plain.checked; render(); save() })
    r3.appendChild(plainL)
    b.appendChild(r3)

    var r4 = el('div', 'tk-ss-row')
    r4.appendChild(el('label', 'l', '문구 틀'))
    var tpl = el('input', 'input sm')
    tpl.placeholder = '예: 【{내용}】  ·  비우면 내용 그대로'
    tpl.style.flex = '1'
    tpl.addEventListener('input', function () { st.tpl = tpl.value; render(); save() })
    r4.appendChild(tpl)
    b.appendChild(r4)
    b.appendChild(el('div', 'tk-ss-note', '{내용} 자리에 채팅에 쓴 말이 들어가요. 주사위 명령(CC, 1d100 …)은 양식 없이 그대로 굴려요.'))
    var prev = el('div', 'tk-ss-prev')
    b.appendChild(el('div', 'tk-ss-note', '미리보기'))
    b.appendChild(prev)

    function render() {
      onBox.checked = st.on
      badge.style.display = st.on ? '' : 'none'
      Object.keys(tBtns).forEach(function (k) { tBtns[k].classList.toggle('on', !!st.fmt[k]) })
      Object.keys(aBtns).forEach(function (k) { aBtns[k].classList.toggle('on', st.fmt.align === k) })
      size.value = st.fmt.size ? String(st.fmt.size) : ''
      fc.c.value = st.fmt.color || '#ffffff'
      fc.x.classList.toggle('on', !st.fmt.color)
      bc.c.value = st.fmt.bg || '#222233'
      bc.x.classList.toggle('on', !st.fmt.bg)
      plain.checked = !!st.fmt.plain
      if (document.activeElement !== tpl) tpl.value = st.tpl
      var sample = '어두운 복도 끝에서 발소리가 들린다.'
      var text = st.tpl && st.tpl.indexOf('{내용}') >= 0 ? st.tpl.split('{내용}').join(sample) : sample
      var src = text
      try { src = window.__tkIdx.fmt(text, st.fmt, true) } catch (e) {}
      prev.innerHTML = md(src)
    }
    d.__sync = function () {
      if (d.contains(document.activeElement) && st) return
      var n = load()
      if (!st || JSON.stringify(n) !== JSON.stringify(st)) { st = n; render() }
    }
    d.__sync()
    if (st.on) d.open = true
    return d
  }

  // ── 2) 꾸미기 북마크: 글자·링크만 고치기 ──
  var TAG_RE = /\[(\/?)([a-z]+)(?:=([^\]]*))?\]/g
  var URL_TAGS = { img: '이미지 주소' }
  var URL_RE = /(https?:\/\/[^\s\[\]]+)/

  function tokenize(src) {
    var out = [], last = 0, m
    TAG_RE.lastIndex = 0
    while ((m = TAG_RE.exec(src))) {
      if (m.index > last) out.push({ k: 'text', v: src.slice(last, m.index) })
      out.push({ k: 'tag', close: !!m[1], name: m[2], val: m[3], raw: m[0] })
      last = m.index + m[0].length
    }
    if (last < src.length) out.push({ k: 'text', v: src.slice(last) })
    // 글자 속 링크(https://…)는 따로 떼어 '링크 주소' 칸으로
    var res = []
    out.forEach(function (t) {
      if (t.k !== 'text') return res.push(t)
      t.v.split(URL_RE).forEach(function (piece, i) {
        if (!piece) return
        res.push(i % 2 ? { k: 'text', v: piece, url: true } : { k: 'text', v: piece })
      })
    })
    return res
  }
  function untokenize(toks) {
    return toks.map(function (t) {
      if (t.k === 'text') return t.v
      if (t.close) return '[/' + t.name + ']'
      return t.val != null ? '[' + t.name + '=' + t.val + ']' : '[' + t.name + ']'
    }).join('')
  }

  function bookmarkWindowRows() {
    var lists = document.querySelectorAll('.mk-macros')
    for (var i = 0; i < lists.length; i++) {
      var L = lists[i]
      var save = Array.prototype.some.call(L.querySelectorAll('button'), function (b) { return /현재 꾸미기 저장/.test(b.textContent) })
      if (save) return L.querySelectorAll(':scope > .mk-macro')
    }
    return []
  }
  function ensureMacroButtons() {
    var S = window.__tkMacroStore
    if (!S) return
    var rows = bookmarkWindowRows()
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i]
      if (row.querySelector('.tk-me-edit')) continue
      var b = el('button', 'iconbtn tk-me-edit')
      b.type = 'button'
      b.title = '문구·링크 고치기 (꾸미기 태그는 그대로)'
      b.setAttribute('aria-label', '문구·링크 고치기')
      b.appendChild(icon('edit_note', 15))
      b.addEventListener('click', function (e) {
        var r = e.currentTarget.closest('.mk-macro')
        var idx = Array.prototype.indexOf.call(bookmarkWindowRows(), r)
        var m = S.getState().macros[idx]
        if (m) openMacroEditor(m)
      })
      var name = row.querySelector('.mk-macro-name')
      var after = name && name.nextElementSibling
      row.insertBefore(b, after ? after.nextElementSibling || null : null)
    }
  }

  function openMacroEditor(m) {
    var S = window.__tkMacroStore
    var toks = tokenize(m.text || '')
    var bg = el('div', 'tk-me-bg')
    var box = el('div', 'tk-me')
    box.setAttribute('role', 'dialog')
    box.setAttribute('aria-label', '북마크 문구 고치기')
    bg.appendChild(box)
    var h = el('div', 'tk-me-h')
    h.appendChild(el('b', null, '「' + m.name + '」 문구 · 링크 고치기'))
    var x = el('button', 'iconbtn')
    x.type = 'button'
    x.setAttribute('aria-label', '닫기')
    x.appendChild(icon('close'))
    h.appendChild(x)
    box.appendChild(h)
    var body = el('div', 'tk-me-b')
    box.appendChild(body)
    var nText = 0, nLink = 0, nImg = 0, fields = 0
    var free = null
    toks.forEach(function (t) {
      if (t.k === 'text') {
        if (!t.v.trim()) return
        fields++
        var f = el('label', 'tk-me-f')
        if (t.url) { nLink++; f.appendChild(el('span', null, '링크 주소' + (nLink > 1 ? ' ' + nLink : ''))) }
        else { nText++; f.appendChild(el('span', null, '글자 ' + nText)) }
        var inp = t.v.length > 40 || t.v.indexOf('\n') >= 0 ? el('textarea', 'input') : el('input', 'input sm')
        if (inp.tagName === 'TEXTAREA') inp.rows = 3
        inp.value = t.v
        inp.addEventListener('input', function () { t.v = inp.value; preview() })
        f.appendChild(inp)
        body.appendChild(f)
      } else if (!t.close && URL_TAGS[t.name] && t.val != null) {
        nImg++
        fields++
        var f2 = el('label', 'tk-me-f')
        f2.appendChild(el('span', null, URL_TAGS[t.name] + (nImg > 1 ? ' ' + nImg : '')))
        var u = el('input', 'input sm')
        u.value = t.val
        u.spellcheck = false
        u.addEventListener('input', function () { t.val = u.value; preview() })
        f2.appendChild(u)
        body.appendChild(f2)
      }
    })
    if (!fields) {
      body.appendChild(el('div', 'tk-ss-note', m.text ? '고칠 글자·링크가 없어요(꾸미기 태그만 있어요).' : '이 북마크엔 문구가 없어요. 아래에 쓰면 이 꾸미기와 함께 입력칸에 들어가요.'))
      var f3 = el('label', 'tk-me-f')
      f3.appendChild(el('span', null, '문구'))
      free = el('textarea', 'input')
      free.rows = 3
      free.value = m.text || ''
      free.addEventListener('input', preview)
      f3.appendChild(free)
      body.appendChild(f3)
    }
    body.appendChild(el('div', 'tk-ss-note', '미리보기'))
    var pv = el('div', 'tk-me-prev')
    body.appendChild(pv)
    function result() { return free ? free.value : untokenize(toks) }
    function preview() {
      var src = result()
      try { src = window.__tkIdx.fmt(src, Object.assign({}, window.__tkIdx.emptyFmt, m.fmt || {}), !!m.scriptMode) } catch (e) {}
      pv.innerHTML = md(src) || '<span class="tk-ss-note">(비어 있음)</span>'
    }
    preview()
    var foot = el('div', 'tk-me-foot')
    var cancel = el('button', 'btn sm', '취소')
    cancel.type = 'button'
    var ok = el('button', 'btn sm pri', '저장')
    ok.type = 'button'
    foot.appendChild(cancel)
    foot.appendChild(ok)
    box.appendChild(foot)
    function close() { bg.remove(); document.removeEventListener('keydown', onKey, true) }
    function onKey(e) { if (e.key === 'Escape') { e.stopPropagation(); close() } }
    document.addEventListener('keydown', onKey, true)
    x.addEventListener('click', close)
    cancel.addEventListener('click', close)
    bg.addEventListener('mousedown', function (e) { if (e.target === bg) close() })
    ok.addEventListener('click', function () {
      var t = result()
      S.setState(function (s) { return { macros: s.macros.map(function (q) { return q.id === m.id ? Object.assign({}, q, { text: t || undefined }) : q }) } })
      close()
    })
    document.body.appendChild(bg)
    var first = body.querySelector('input, textarea')
    if (first) first.focus()
  }

  // ── 3) 새 메시지 따라가기 ──
  // 채팅 목록이 바닥에서 조금만(손가락·키보드로 살짝) 올라가 있어도 새 대사가 화면 아래로 쌓이기만 해서
  // '갱신이 멈춘 것'처럼 보였다. 살짝 올라가 있으면 계속 따라 내려가고, 많이 올라가 있으면(지난 대화 읽는 중)
  // '새 메시지 N개 ↓' 버튼을 띄운다.
  var FOLLOW_GAP = 260
  function watchLogs() {
    var logs = document.querySelectorAll('.log')
    for (var i = 0; i < logs.length; i++) {
      var log = logs[i]
      if (log.__tkFollow) { placePill(log); continue }
      log.__tkFollow = { n: 0, last: log.scrollHeight, gap: 0 }
      var pill = el('button', 'tk-newmsg')
      pill.type = 'button'
      pill.appendChild(icon('arrow_downward'))
      var txt = el('span')
      pill.appendChild(txt)
      pill.__txt = txt
      pill.addEventListener('click', (function (lg) { return function () { toBottom(lg) } })(log))
      document.body.appendChild(pill)
      log.__tkPill = pill
      log.addEventListener('scroll', (function (lg) {
        return function () {
          var f = lg.__tkFollow
          f.gap = lg.scrollHeight - lg.scrollTop - lg.clientHeight
          if (f.gap < 40) { f.n = 0; placePill(lg) }
        }
      })(log), { passive: true })
      new MutationObserver((function (lg) {
        return function (muts) {
          var f = lg.__tkFollow
          var added = 0
          muts.forEach(function (m) {
            m.addedNodes.forEach(function (nd) { if (nd.nodeType === 1 && nd.matches && nd.matches('.msg, .msg-script, [class*="msg"]')) added++ })
          })
          var grewBy = lg.scrollHeight - f.last
          f.last = lg.scrollHeight
          if (!added || grewBy <= 0) return
          var gapBefore = lg.scrollHeight - grewBy - lg.scrollTop - lg.clientHeight
          if (gapBefore < 40) return // 앱이 알아서 따라감
          if (gapBefore <= FOLLOW_GAP) { toBottom(lg); return }
          f.n += added
          placePill(lg)
        }
      })(log)).observe(log, { childList: true, subtree: true })
    }
  }
  function toBottom(lg) {
    lg.scrollTop = lg.scrollHeight
    lg.dispatchEvent(new Event('scroll')) // 앱의 '바닥 붙음' 상태도 되살린다
    lg.__tkFollow.n = 0
    placePill(lg)
  }
  function placePill(lg) {
    var p = lg.__tkPill, f = lg.__tkFollow
    if (!p) return
    if (!lg.isConnected) { p.remove(); return }
    var r = lg.getBoundingClientRect()
    if (!f.n || !r.width || !r.height) { p.style.display = 'none'; return }
    p.__txt.textContent = '새 메시지 ' + f.n + '개'
    p.style.display = 'flex'
    p.style.left = r.left + r.width / 2 + 'px'
    p.style.top = r.bottom - 44 + 'px'
  }

  var queued = false
  function tick() { queued = false; ensureScriptPanels(); ensureMacroButtons(); watchLogs() }
  function schedule() { if (!queued) { queued = true; requestAnimationFrame(tick) } }
  function start() {
    var s = el('style')
    s.id = 'tk-chatx-style'
    s.textContent = css
    document.head.appendChild(s)
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true })
    setInterval(schedule, 2000)
    schedule()
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start)
  else start()
})()
