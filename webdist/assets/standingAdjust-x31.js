/*
 * 스탠딩 표정별 세부 조정 (standingAdjust)
 *
 * 캐릭터 시트 › 스탠딩 · 표정의 각 칸에 '조정' 버튼 → 그 표정의 자르기·위치·크기를 미리보기 보며 맞춘다.
 *  - 자르기: 위/아래/왼쪽/오른쪽 비율 + '여백 자동 자르기'(투명한 가장자리 찾기). 잘린 부분은 무대에서 공간도 차지하지 않는다.
 *  - 위치: 미리보기에서 끌거나 슬라이더(무대 너비·높이 대비 %).
 *  - 크기: 배율(30~300%).
 * 저장: portrait.standingAdjust[i] = { c:[왼,위,오른,아래], x, y, s } — 캐릭터와 함께 동기화돼 모두에게 같게 보인다.
 * 무대 적용: VN 무대/오버레이의 스탠딩 img 를 원본 주소로 찾아 object-view-box(자르기)·translate·scale 을 건다.
 * (대사창 액자 모드에서는 자르기만 쓴다 — 얼굴만 잘라 액자에 넣기 좋게.)
 */
;(function () {
  if (window.__tkStandAdj) return
  window.__tkStandAdj = true
  var AUTO = 75 // standingSize 의 기본(자동) 높이 %
  var OVB = !!(window.CSS && CSS.supports && CSS.supports('object-view-box', 'inset(0% 0% 0% 0%)'))

  var css = [
    '.tk-adj-btn{position:absolute;right:4px;bottom:4px;z-index:2;height:24px;padding:0 7px;border:0;border-radius:6px;background:rgba(10,12,20,.78);color:#fff;font-size:11px;display:flex;align-items:center;gap:3px;cursor:pointer;opacity:.85}',
    '.tk-adj-btn:hover{opacity:1;background:var(--sheet,var(--accent,#7b8cff))}',
    '.tk-adj-btn.has{background:var(--sheet,var(--accent,#7b8cff));opacity:1}',
    '.tk-adj-btn .material-symbols-outlined{font-size:14px!important}',
    '.tk-adj-bg{position:fixed;inset:0;z-index:9600;background:rgba(0,0,0,.55);display:grid;place-items:center}',
    '.tk-adj{width:min(940px,calc(100vw - 24px));max-height:calc(100vh - 24px);overflow:auto;border-radius:14px;background:var(--bg2,#17181f);border:1px solid var(--line2,#343645);box-shadow:0 20px 60px rgba(0,0,0,.6);color:var(--tx,#e8e8ee);display:flex;flex-direction:column}',
    '.tk-adj-h{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid var(--line,#2a2a32)}',
    '.tk-adj-h b{flex:1;font-size:15px}',
    '.tk-adj-b{display:flex;gap:16px;padding:14px;flex-wrap:wrap}',
    '.tk-adj-stage{position:relative;flex:1 1 520px;min-width:300px;aspect-ratio:16/9;border-radius:10px;overflow:hidden;background:#0d1320;' +
      'background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:24px 24px;border:1px solid var(--line2,#343645);touch-action:none;cursor:grab}',
    '.tk-adj-stage.drag{cursor:grabbing}',
    '.tk-adj-stage img{position:absolute;bottom:0;left:5%;width:auto;max-width:none;object-fit:contain;transform-origin:50% 100%;pointer-events:none;user-select:none;filter:drop-shadow(0 6px 14px rgba(0,0,0,.6))}',
    '.tk-adj-box{position:absolute;left:4%;right:4%;bottom:4%;height:auto;min-height:24%;max-height:60%;overflow:hidden;line-height:1.35;border-radius:8px;background:rgba(10,14,24,.78);border:1px solid rgba(255,255,255,.18);color:rgba(255,255,255,.75);font-size:12px;padding:6px 10px;box-sizing:border-box;pointer-events:none}',
    '.tk-adj-box b{display:block;color:#fff;margin-bottom:2px}',
    '.tk-adj-tip{position:absolute;left:8px;top:8px;font-size:11px;color:rgba(255,255,255,.6);pointer-events:none}',
    '.tk-adj-side{flex:0 1 330px;min-width:260px;display:flex;flex-direction:column;gap:12px}',
    '.tk-adj-sec{display:flex;flex-direction:column;gap:6px}',
    '.tk-adj-sec>span{font-size:12px;font-weight:700;color:var(--tx2,#c9c9d3)}',
    '.tk-adj-row{display:flex;align-items:center;gap:8px;font-size:12px}',
    '.tk-adj-row label{min-width:58px;color:var(--tx3,#9a9aa6)}',
    '.tk-adj-row input[type=range]{flex:1;accent-color:var(--sheet,var(--accent,#7b8cff))}',
    '.tk-adj-row em{font-style:normal;min-width:46px;text-align:right;font-variant-numeric:tabular-nums}',
    '.tk-adj-crop{position:relative;align-self:flex-start;height:150px;border-radius:6px;overflow:hidden;background:#0d1320 repeating-conic-gradient(#1a1f2c 0 25%,#141824 0 50%) 0 0/14px 14px}',
    '.tk-adj-crop img{display:block;height:150px;width:auto}',
    '.tk-adj-crop i{position:absolute;background:rgba(0,0,0,.6);pointer-events:none}',
    '.tk-adj-crop s{position:absolute;border:1.5px dashed #fff;pointer-events:none}',
    '.tk-adj-f{display:flex;gap:8px;justify-content:flex-end;padding:12px 14px;border-top:1px solid var(--line,#2a2a32);flex-wrap:wrap}',
    '.tk-adj-f .sp{flex:1}',
    '.tk-adj-msg{font-size:11px;color:var(--tx3,#9a9aa6);min-height:14px}',
    // 보기 방식(스탠딩 / 왼쪽·오른쪽 액자 / 폰 두상) — 시트의 '대사창 이미지' 설정을 따라 미리보기도 같게
    '.tk-adj-view{display:flex;flex-wrap:wrap;align-items:center;gap:4px;padding:8px 14px 0;font-size:12px;color:var(--tx3,#9a9aa6)}',
    '.tk-adj-view button{height:26px;padding:0 9px;border-radius:13px;border:1px solid var(--line2,#343645);background:transparent;color:var(--tx2,#c9c9d3);font:inherit;font-size:12px;cursor:pointer}',
    '.tk-adj-view button.on{background:var(--sheet,var(--accent,#7b8cff));border-color:transparent;color:#fff;font-weight:700}',
    '.tk-adj-view .now{margin-left:2px;font-size:10px;opacity:.8}',
    '.tk-adj-stage img.tk-adj-fr{bottom:auto;transform-origin:50% 50%;box-sizing:border-box;border:2px solid rgba(255,255,255,.85);border-radius:10px;background:rgba(0,0,0,.35);box-shadow:0 6px 24px rgba(0,0,0,.45);filter:none}',
    '.tk-adj-stage.fr{cursor:default}',
    '.tk-adj-sec.off{opacity:.45;pointer-events:none}',
    '.tk-adj-note{font-size:11px;color:var(--tx3,#9a9aa6);line-height:1.4}'
  ].join('\n')

  function el(tag, cls, text) {
    var e = document.createElement(tag)
    if (cls) e.className = cls
    if (text != null) e.textContent = text
    return e
  }
  function icon(name) {
    var s = el('span', 'material-symbols-outlined', name)
    s.setAttribute('aria-hidden', 'true')
    return s
  }
  function resolve(u) {
    var ta = document.querySelector('textarea[data-chat-input]')
    var r = u
    try { r = (ta && ta.__tkExpr && ta.__tkExpr.resolve(u)) || u } catch (e) {}
    try { return new URL(r, location.href).href } catch (e) { return r }
  }
  function keyOf(u) { return !u ? '' : u.length > 400 ? u.length + ':' + u.slice(0, 200) + u.slice(-120) : u }
  function isDefault(a) { return !a || ((!a.c || !a.c.some(function (n) { return n > 0 })) && !a.x && !a.y && (a.s == null || a.s === 1) && !hasV(a)) }
  function hasV(a) { return !!(a && (a.v === 'center' || a.v === 'left' || a.v === 'right')) }
  // f(얼굴 위치)는 캐릭터 단위 값이라 '조정됨' 표시·초기화와 상관없이 그대로 둔다.
  function hasF(a) { return !!(a && Array.isArray(a.f) && a.f.length === 3) }
  function clean(a) {
    if (isDefault(a)) return hasF(a) ? { f: a.f.slice() } : null
    var o = {}
    if (hasF(a)) o.f = a.f.slice()
    if (hasV(a)) o.v = a.v
    if (a.c && a.c.some(function (n) { return n > 0 })) o.c = a.c.map(function (n) { return Math.round(n * 1000) / 1000 })
    if (a.x) o.x = Math.round(a.x * 10) / 10
    if (a.y) o.y = Math.round(a.y * 10) / 10
    if (a.s != null && a.s !== 1) o.s = Math.round(a.s * 100) / 100
    return o
  }

  // ── 무대에 적용 ──
  var lookup = {}, lookupSig = ''
  function rebuild() {
    var I = window.__tkIdx
    if (!I) return
    var list = []
    try { var r = I.conn.getState().roster || {}; Object.keys(r).forEach(function (k) { list.push([r[k].standings, r[k].standingAdjust]) }) } catch (e) {}
    try { var cs = I.chars.getState().characters || {}; Object.keys(cs).forEach(function (k) { var p = cs[k].portrait || {}; list.push([p.standings, p.standingAdjust]) }) } catch (e) {}
    var sig = ''
    list.forEach(function (x) { sig += (x[0] || []).length + ':' + JSON.stringify(x[1] || null) + '|' })
    if (sig === lookupSig) return
    lookupSig = sig
    lookup = {}
    list.forEach(function (x) {
      var st = x[0] || [], adj = x[1] || []
      for (var i = 0; i < st.length; i++) if (adj[i] && typeof st[i] === 'string') lookup[keyOf(resolve(st[i]))] = adj[i]
    })
  }
  // 다른 스크립트(vnFrame)용 — 무대 그림 주소로 그 표정의 조정값(f 포함) 찾기.
  window.__tkAdjFor = function (u) { try { rebuild(); return lookup[keyOf(u)] || null } catch (e) { return null } }
  function cropCss(c) { return 'inset(' + (c[1] * 100) + '% ' + (c[2] * 100) + '% ' + (c[3] * 100) + '% ' + (c[0] * 100) + '%)' }
  function applyTo(img, a, stageW, stageH, frameOnly) {
    if (img.__vnfFace) { img.__tkAdjSig = ''; return } // 얼굴 액자는 vnFrame 이 직접 자른다
    var sig = JSON.stringify(a || null) + '|' + Math.round(stageW) + 'x' + Math.round(stageH) + (frameOnly ? 'f' : '')
    if (img.__tkAdjSig === sig) return
    img.__tkAdjSig = sig
    var st = img.style
    if (a && a.c && OVB) { st.objectViewBox = cropCss(a.c); st.clipPath = '' }
    else if (a && a.c) { st.objectViewBox = ''; st.clipPath = cropCss(a.c) }
    else { st.objectViewBox = ''; st.clipPath = '' }
    if (!frameOnly && a && (a.x || a.y)) st.translate = Math.round((a.x || 0) * stageW / 100) + 'px ' + Math.round(-(a.y || 0) * stageH / 100) + 'px'
    else st.translate = ''
    if (!frameOnly && a && a.s && a.s !== 1) { st.scale = String(a.s); st.transformOrigin = '50% 100%' }
    else { st.scale = ''; st.transformOrigin = '' }
  }
  function applyStage() {
    var imgs = document.querySelectorAll('.center-vn img.standing-img')
    if (!imgs.length) return
    rebuild()
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i]
      var a = null
      var da = img.getAttribute('data-vnfa') // Room 이 달아 준 값 우선(폰처럼 화면용 주소가 달라도 정확)
      if (da) { try { a = JSON.parse(da) } catch (e) {} }
      if (!a) a = lookup[keyOf(img.currentSrc || img.src)] || null
      var stage = img.closest('.vn-overlay-standings') || img.closest('.center-vn')
      applyTo(img, a, stage ? stage.offsetWidth : 1000, stage ? stage.offsetHeight : 600, img.classList.contains('vnf-frame'))
    }
  }

  // ── 시트: 조정 버튼 ──
  function ensureButtons() {
    var grids = document.querySelectorAll('.standing-grid')
    for (var g = 0; g < grids.length; g++) {
      var grid = grids[g]
      var hook = grid.__tkStand
      if (!hook) continue
      var slots = grid.querySelectorAll(':scope > .standing-slot')
      var adj = (hook.char && hook.char.portrait && hook.char.portrait.standingAdjust) || []
      for (var i = 0; i < slots.length; i++) {
        var th = slots[i].querySelector('.standing-thumb')
        if (!th) continue
        var b = th.querySelector('.tk-adj-btn')
        if (hook.ro) { if (b) b.remove(); continue }
        if (!b) {
          b = el('button', 'tk-adj-btn')
          b.type = 'button'
          b.appendChild(icon('crop'))
          b.appendChild(document.createTextNode('조정'))
          b.addEventListener('click', function (e) {
            e.stopPropagation()
            e.preventDefault()
            var slot = e.currentTarget.closest('.standing-slot')
            var gr = slot && slot.parentElement
            if (!gr || !gr.__tkStand) return
            var idx = Array.prototype.indexOf.call(gr.querySelectorAll(':scope > .standing-slot'), slot)
            openEditor(gr, idx)
          })
          th.appendChild(b)
        }
        var has = !isDefault(adj[i])
        b.classList.toggle('has', has)
        b.title = has ? '이 표정의 자르기·위치·크기 (조정됨)' : '이 표정의 자르기·위치·크기 조정'
      }
    }
  }

  // ── 편집 창 ──
  function baseHeightPct(ch, stageH) {
    var h = ch && ch.portrait && ch.portrait.standingHeight
    if (h == null) return AUTO
    if (h <= 100) return h
    var ref = (document.querySelector('.mapstage, .center-map, .center-vn') || {}).clientHeight || 800
    return Math.max(10, Math.min(100, (h / ref) * 100))
  }

  function openEditor(grid, idx) {
    var hook = grid.__tkStand
    var ch = hook.char
    var p = ch.portrait || {}
    var raw = (p.standings || [])[idx]
    if (!raw) return
    var src = resolve(raw)
    var cur = (p.standingAdjust || [])[idx] || {}
    var a = { c: (cur.c || [0, 0, 0, 0]).slice(), x: cur.x || 0, y: cur.y || 0, s: cur.s || 1, f: hasF(cur) ? cur.f.slice() : void 0, v: hasV(cur) ? cur.v : void 0 }

    var bg = el('div', 'tk-adj-bg')
    var box = el('div', 'tk-adj')
    box.setAttribute('role', 'dialog')
    box.setAttribute('aria-label', '표정 조정')
    bg.appendChild(box)
    var head = el('div', 'tk-adj-h')
    var cmd = (p.commands || [])[idx]
    head.appendChild(el('b', null, '표정 ' + (idx + 1) + (cmd ? ' (/' + cmd + ')' : '') + ' — 위치 · 크기 · 자르기'))
    var x = el('button', 'iconbtn')
    x.type = 'button'
    x.setAttribute('aria-label', '닫기')
    x.appendChild(icon('close'))
    head.appendChild(x)
    box.appendChild(head)

    // 보기 방식 — 기본은 이 캐릭터의 '대사창 이미지' 설정(폰에서는 폰 두상). 미리보기만 바꾸고 설정은 그대로.
    var isMob = document.documentElement.hasAttribute('data-mobile')
    var charMode = p.vnFrame === 'left' || p.vnFrame === 'right' ? p.vnFrame : 'stand'
    // 이 표정만 따로 정한 방식(a.v)이 있으면 그것, 없으면 캐릭터 설정
    function effMode() { return a.v === 'left' || a.v === 'right' ? a.v : a.v === 'center' ? 'stand' : charMode }
    var setMode = effMode()
    var view = isMob ? 'head' : setMode
    var viewBar = el('div', 'tk-adj-view')
    viewBar.appendChild(el('span', null, '미리보기:'))
    var viewBtns = {}
    ;[['stand', '스탠딩'], ['left', '왼쪽 액자'], ['right', '오른쪽 액자'], ['head', '폰 (두상 액자)']].forEach(function (v) {
      var b = el('button', null, v[1])
      b.type = 'button'
      var nowTag = el('span', 'now', '· 현재 설정')
      b.appendChild(nowTag)
      b.__now = nowTag
      b.addEventListener('click', function () { view = v[0]; draw() })
      viewBar.appendChild(b)
      viewBtns[v[0]] = b
    })
    box.appendChild(viewBar)

    var body = el('div', 'tk-adj-b')
    var stage = el('div', 'tk-adj-stage')
    var img = el('img')
    img.src = src
    img.alt = ''
    img.draggable = false
    stage.appendChild(img)
    var vb = el('div', 'tk-adj-box')
    vb.appendChild(el('b', null, ch.info && ch.info.name || '이름'))
    vb.appendChild(document.createTextNode('대사창 자리'))
    stage.appendChild(vb)
    var tip = el('div', 'tk-adj-tip', '그림을 끌어서 위치 조정 · 실제 맵 화면과 같은 비율')
    stage.appendChild(tip)
    body.appendChild(stage)

    var side = el('div', 'tk-adj-side')
    function slider(label, min, max, step, get, set, fmt) {
      var r = el('div', 'tk-adj-row')
      var l = el('label', null, label)
      var inp = el('input')
      inp.type = 'range'; inp.min = min; inp.max = max; inp.step = step
      var v = el('em')
      l.htmlFor = inp.id = 'tkadj-' + label + '-' + Math.random().toString(36).slice(2, 7)
      inp.addEventListener('input', function () { set(Number(inp.value)); draw() })
      r.appendChild(l); r.appendChild(inp); r.appendChild(v)
      r.__sync = function () { inp.value = String(get()); v.textContent = fmt(get()) }
      return r
    }
    var rows = []
    var s1 = el('div', 'tk-adj-sec')
    s1.appendChild(el('span', null, '크기 · 위치'))
    rows.push(slider('크기', 30, 300, 1, function () { return Math.round(a.s * 100) }, function (v) { a.s = v / 100 }, function (v) { return v + '%' }))
    rows.push(slider('가로', -50, 50, 0.5, function () { return a.x }, function (v) { a.x = v }, function (v) { return (v > 0 ? '+' : '') + v + '%' }))
    rows.push(slider('세로', -50, 50, 0.5, function () { return a.y }, function (v) { a.y = v }, function (v) { return (v > 0 ? '+' : '') + v + '%' }))
    rows.slice(0, 3).forEach(function (r) { s1.appendChild(r) })
    var frNote = el('div', 'tk-adj-note', '')
    // 이 표정만 보이는 방식 따로 정하기
    var sv = el('div', 'tk-adj-sec')
    sv.appendChild(el('span', null, '이 표정 보이는 방식'))
    var vrow = el('div', 'tk-adj-row')
    var vsel = el('select', 'input sm')
    vsel.setAttribute('aria-label', '이 표정 보이는 방식')
    var VL = { stand: '스탠딩', left: '대사창 위 왼쪽 액자', right: '대사창 위 오른쪽 액자' }
    ;[['', '캐릭터 설정 따름 (' + VL[charMode] + ')'], ['center', '스탠딩'], ['left', '대사창 위 왼쪽 액자'], ['right', '대사창 위 오른쪽 액자']].forEach(function (o) {
      var op = el('option', null, o[1]); op.value = o[0]; vsel.appendChild(op)
    })
    vsel.value = a.v || ''
    vsel.addEventListener('change', function () {
      a.v = vsel.value || void 0
      setMode = effMode()
      if (!isMob) view = setMode
      draw()
    })
    vrow.appendChild(vsel)
    sv.appendChild(vrow)
    sv.appendChild(el('div', 'tk-adj-note', '캐릭터 전체 설정은 시트의 ‘대사창 이미지’에서, 이 표정만 다르게 하려면 여기서 골라요. 폰에서는 언제나 두상 액자로 보여요.'))
    side.appendChild(sv)
    side.appendChild(frNote)
    side.appendChild(s1)

    var s2 = el('div', 'tk-adj-sec')
    s2.appendChild(el('span', null, '자르기 (여백 줄이기)'))
    var cropBox = el('div', 'tk-adj-crop')
    var cimg = el('img')
    cimg.src = src
    cimg.alt = '원본'
    cropBox.appendChild(cimg)
    var shades = [el('i'), el('i'), el('i'), el('i')]
    shades.forEach(function (s) { cropBox.appendChild(s) })
    var rect = el('s')
    cropBox.appendChild(rect)
    s2.appendChild(cropBox)
    ;[['위', 1], ['아래', 3], ['왼쪽', 0], ['오른쪽', 2]].forEach(function (d) {
      var r = slider(d[0], 0, 45, 0.5, function () { return Math.round(a.c[d[1]] * 1000) / 10 }, function (v) {
        a.c[d[1]] = v / 100
        var o = d[1] === 0 ? 2 : d[1] === 2 ? 0 : d[1] === 1 ? 3 : 1
        if (a.c[d[1]] + a.c[o] > 0.9) a.c[d[1]] = 0.9 - a.c[o]
      }, function (v) { return v + '%' })
      rows.push(r)
      s2.appendChild(r)
    })
    var autoRow = el('div', 'tk-adj-row')
    var autoBtn = el('button', 'btn sm')
    autoBtn.type = 'button'
    autoBtn.appendChild(icon('auto_fix_high'))
    autoBtn.appendChild(document.createTextNode(' 여백 자동 자르기'))
    var msg = el('span', 'tk-adj-msg')
    autoRow.appendChild(autoBtn)
    autoRow.appendChild(msg)
    s2.appendChild(autoRow)
    side.appendChild(s2)
    body.appendChild(side)
    box.appendChild(body)

    var foot = el('div', 'tk-adj-f')
    function btn(label, cls, fn) { var b = el('button', 'btn sm' + (cls ? ' ' + cls : ''), label); b.type = 'button'; b.addEventListener('click', fn); foot.appendChild(b); return b }
    btn('이 표정 초기화', '', function () { a = { c: [0, 0, 0, 0], x: 0, y: 0, s: 1, f: a.f }; setMode = effMode(); if (!isMob) view = setMode; draw() })
    btn('모든 표정에 똑같이 적용', '', function () { save(true) }).title = '자르기·위치·크기를 이 캐릭터의 모든 표정에 복사해 저장'
    foot.appendChild(el('span', 'sp'))
    btn('취소', '', close)
    btn('저장', 'pri', function () { save(false) })
    box.appendChild(foot)

    var FR_PROPS = ['left', 'top', 'width', 'height', 'max-height', 'object-fit', 'object-position']
    function headSrc() {
      var hs = (p.headshots || [])[idx] || p.headshot
      return hs && hs !== raw ? resolve(hs) : ''
    }
    function faceRect(f, nw, nh) {
      var side = f[2] * nw
      var l = Math.max(0, f[0] * nw - side / 2), t = Math.max(0, f[1] * nh - side / 2)
      var r = Math.max(0, nw - (l + side)), b = Math.max(0, nh - (t + side))
      return { px: side, inset: 'inset(' + (t / nh * 100) + '% ' + (r / nw * 100) + '% ' + (b / nh * 100) + '% ' + (l / nw * 100) + '%)' }
    }
    function drawFrame(W, H) {
      // vnFrame 과 같은 규칙: 대사창 바로 위 왼쪽/오른쪽, 무대 높이 42%·너비 32% 안, 원래 크기보다 크게 안 늘림(미리보기 비율로 환산).
      // 폰 두상: 그 표정의 두상(없으면 스탠딩 윗부분)을 정사각형으로, 무대 높이 26%·너비 34% 안.
      var head = view === 'head'
      var hsrc = head ? headSrc() : ''
      var want = hsrc || src
      if (img.getAttribute('src') !== want) { img.src = want; return }
      var nw = img.naturalWidth, nh = img.naturalHeight
      if (!nw || !nh) return
      var face = !hsrc && hasF(a) && OVB
      if (face) {
        // 얼굴 위치를 정해 두었으면 액자·폰 두상 모두 그 부분을 정사각형으로(실제 무대와 같은 규칙)
        var fr = faceRect(a.f, nw, nh)
        var refH0 = (document.querySelector('.center-vn, .mapstage, .center-map') || {}).clientHeight || 800
        var k0 = Math.min(1, H / refH0)
        var side0 = Math.max(1, Math.round(Math.min(H * 0.26, W * 0.34, fr.px * 1.5 * k0)))
        var right0 = view === 'right' || (head && setMode === 'right')
        var s0 = img.style
        s0.left = Math.round(right0 ? vb.offsetLeft + vb.offsetWidth - side0 : vb.offsetLeft) + 'px'
        s0.top = Math.round(Math.max(0, vb.offsetTop - 8 * k0 - side0)) + 'px'
        s0.width = s0.height = side0 + 'px'
        s0.maxHeight = 'none'; s0.translate = ''; s0.scale = ''
        s0.objectFit = 'fill'; s0.objectPosition = ''
        s0.objectViewBox = fr.inset; s0.clipPath = ''
        return
      }
      var useCrop = !hsrc && a.c.some(function (n) { return n > 0 })
      var cw0 = useCrop ? nw * (1 - a.c[0] - a.c[2]) : nw
      var ch0 = useCrop ? nh * (1 - a.c[1] - a.c[3]) : nh
      var refH = (document.querySelector('.center-vn, .mapstage, .center-map') || {}).clientHeight || 800
      var k = Math.min(1, H / refH)
      var w, h
      if (head) {
        w = h = Math.max(1, Math.round(Math.min(H * 0.26, W * 0.34, Math.max(cw0, ch0) * 1.5 * k)))
      } else {
        var r = Math.min(Math.min(ch0 * k, H * 0.42) / ch0, Math.min(cw0 * k, W * 0.32) / cw0)
        w = Math.max(1, Math.round(cw0 * r)); h = Math.max(1, Math.round(ch0 * r))
      }
      var gap = 8 * k
      var bTop = vb.offsetTop, bL = vb.offsetLeft, bR = vb.offsetLeft + vb.offsetWidth
      var right = view === 'right' || (head && setMode === 'right')
      var st = img.style
      st.left = Math.round(right ? bR - w : bL) + 'px'
      st.top = Math.round(Math.max(0, bTop - gap - h)) + 'px'
      st.width = w + 'px'
      st.height = h + 'px'
      st.maxHeight = 'none'
      st.translate = ''
      st.scale = ''
      st.objectFit = head ? 'cover' : 'contain'
      st.objectPosition = head ? (hsrc ? '50% 50%' : '50% 6%') : ''
      if (OVB) { st.objectViewBox = useCrop ? cropCss(a.c) : ''; st.clipPath = '' }
      else { st.clipPath = ''; st.objectViewBox = '' }
    }
    function draw() {
      rows.forEach(function (r) { r.__sync() })
      var H = stage.clientHeight || 300, W = stage.clientWidth || 530
      for (var vk in viewBtns) { viewBtns[vk].classList.toggle('on', vk === view); viewBtns[vk].__now.style.display = vk === setMode ? '' : 'none' }
      if (vsel.value !== (a.v || '')) vsel.value = a.v || ''
      var fr = view !== 'stand'
      stage.classList.toggle('fr', fr)
      s1.classList.toggle('off', fr)
      img.classList.toggle('tk-adj-fr', fr)
      var hasFace = hasF(a)
      tip.textContent = fr ? (view === 'head' ? '폰에서 보이는 모습 · 그 표정의 두상' + (hasFace ? '(없으면 얼굴 위치)' : '(없으면 스탠딩 윗부분)') + '이 액자로 떠요' : hasFace ? '얼굴 위치를 정해 둬서 얼굴 부분이 액자로 떠요' : '액자로 보일 때는 자르기만 적용돼요') : '그림을 끌어서 위치 조정 · 실제 맵 화면과 같은 비율'
      frNote.textContent = fr ? (hasFace ? '액자에는 시트에서 정한 얼굴 위치가 들어가요(바꾸려면 목록 위 ‘얼굴 위치 바꾸기’). 크기·위치·자르기는 스탠딩으로 보일 때 쓰여요.' : '액자로 보일 때는 크기·위치 대신 자르기만 적용돼요. 얼굴 쪽만 남기거나, 목록 위 ‘얼굴 위치 지정’을 하면 액자에 얼굴이 들어가요.') : ''
      frNote.style.display = fr ? '' : 'none'
      if (fr) { drawFrame(W, H); drawCrop(); return }
      if (img.getAttribute('src') !== src) img.src = src
      for (var q = 0; q < FR_PROPS.length; q++) img.style.removeProperty(FR_PROPS[q])
      img.style.height = baseHeightPct(ch) + '%'
      img.style.maxHeight = '98%'
      if (OVB) { img.style.objectViewBox = a.c.some(function (n) { return n > 0 }) ? cropCss(a.c) : '' }
      else img.style.clipPath = a.c.some(function (n) { return n > 0 }) ? cropCss(a.c) : ''
      img.style.translate = Math.round(a.x * W / 100) + 'px ' + Math.round(-a.y * H / 100) + 'px'
      img.style.scale = String(a.s)
      drawCrop()
    }
    function drawCrop() {
      // 자르기 미리보기 음영
      var cw = cimg.clientWidth || 100, chh = cimg.clientHeight || 150
      var L = a.c[0] * cw, T = a.c[1] * chh, R = a.c[2] * cw, B = a.c[3] * chh
      cropBox.style.width = cw + 'px'
      shades[0].style.cssText = 'left:0;top:0;width:' + cw + 'px;height:' + T + 'px'
      shades[1].style.cssText = 'left:0;bottom:0;width:' + cw + 'px;height:' + B + 'px'
      shades[2].style.cssText = 'left:0;top:' + T + 'px;width:' + L + 'px;height:' + Math.max(0, chh - T - B) + 'px'
      shades[3].style.cssText = 'right:0;top:' + T + 'px;width:' + R + 'px;height:' + Math.max(0, chh - T - B) + 'px'
      rect.style.cssText = 'left:' + L + 'px;top:' + T + 'px;width:' + Math.max(0, cw - L - R) + 'px;height:' + Math.max(0, chh - T - B) + 'px'
    }
    cimg.addEventListener('load', draw)
    img.addEventListener('load', draw)

    // 끌어서 위치
    var dragging = null
    stage.addEventListener('pointerdown', function (e) {
      if (view !== 'stand') return
      dragging = { x: e.clientX, y: e.clientY, ax: a.x, ay: a.y }
      stage.classList.add('drag')
      stage.setPointerCapture(e.pointerId)
    })
    stage.addEventListener('pointermove', function (e) {
      if (!dragging) return
      var W = stage.clientWidth, H = stage.clientHeight
      a.x = Math.max(-50, Math.min(50, Math.round((dragging.ax + (e.clientX - dragging.x) / W * 100) * 2) / 2))
      a.y = Math.max(-50, Math.min(50, Math.round((dragging.ay - (e.clientY - dragging.y) / H * 100) * 2) / 2))
      draw()
    })
    function endDrag() { dragging = null; stage.classList.remove('drag') }
    stage.addEventListener('pointerup', endDrag)
    stage.addEventListener('pointercancel', endDrag)

    autoBtn.addEventListener('click', function () {
      msg.textContent = '찾는 중…'
      trimBounds(src, function (err, c) {
        if (err) { msg.textContent = err; return }
        a.c = c
        msg.textContent = c.some(function (n) { return n > 0.001 }) ? '투명한 여백을 잘랐어요.' : '잘라낼 투명 여백이 없어요.'
        draw()
      })
    })

    function close() { bg.remove(); document.removeEventListener('keydown', onKey, true) }
    function onKey(e) { if (e.key === 'Escape') { e.stopPropagation(); close() } }
    document.addEventListener('keydown', onKey, true)
    x.addEventListener('click', close)
    bg.addEventListener('mousedown', function (e) { if (e.target === bg) close() })

    function save(all) {
      var hk = grid.__tkStand || hook
      var c0 = hk.char
      var pp = c0.portrait || {}
      var n = (pp.standings || []).length
      var arr = (pp.standingAdjust || []).slice(0, n)
      while (arr.length < n) arr.push(null)
      var v = clean(a)
      if (all) for (var i = 0; i < n; i++) arr[i] = v ? JSON.parse(JSON.stringify(v)) : null
      else arr[idx] = v
      var any = arr.some(function (q) { return !!q })
      var next = Object.assign({}, c0, { portrait: Object.assign({}, pp, { standingAdjust: any ? arr : void 0 }) })
      try { hk.save(next) } catch (e) { msg.textContent = '저장하지 못했어요: ' + e.message; return }
      lookupSig = ''
      close()
    }

    document.body.appendChild(bg)
    requestAnimationFrame(draw)
  }

  // 투명 여백 찾기 — 그림을 캔버스에 그려 알파가 있는 범위를 잰다.
  function trimBounds(src, cb) {
    var im = new Image()
    if (!/^data:|^blob:/.test(src)) im.crossOrigin = 'anonymous'
    im.onload = function () {
      try {
        var W = im.naturalWidth, H = im.naturalHeight
        var k = Math.min(1, 600 / Math.max(W, H))
        var w = Math.max(1, Math.round(W * k)), h = Math.max(1, Math.round(H * k))
        var cv = document.createElement('canvas')
        cv.width = w; cv.height = h
        var ctx = cv.getContext('2d', { willReadFrequently: true })
        ctx.drawImage(im, 0, 0, w, h)
        var d = ctx.getImageData(0, 0, w, h).data
        var minX = w, minY = h, maxX = -1, maxY = -1
        for (var yy = 0; yy < h; yy++) for (var xx = 0; xx < w; xx++) {
          if (d[(yy * w + xx) * 4 + 3] > 12) {
            if (xx < minX) minX = xx
            if (xx > maxX) maxX = xx
            if (yy < minY) minY = yy
            if (yy > maxY) maxY = yy
          }
        }
        if (maxX < 0) return cb('그림이 전부 투명해요.')
        var pad = 1
        var c = [Math.max(0, minX - pad) / w, Math.max(0, minY - pad) / h, Math.max(0, w - 1 - maxX - pad) / w, Math.max(0, h - 1 - maxY - pad) / h]
        c = c.map(function (n) { return Math.round(Math.min(0.45, n) * 1000) / 1000 })
        cb(null, c)
      } catch (e) {
        cb('이 그림은 자동으로 잴 수 없어요 — 슬라이더로 맞춰 주세요.')
      }
    }
    im.onerror = function () { cb('그림을 불러오지 못했어요 — 슬라이더로 맞춰 주세요.') }
    im.src = src
  }

  var queued = false
  function tick() { queued = false; ensureButtons(); applyStage() }
  function schedule() { if (!queued) { queued = true; requestAnimationFrame(tick) } }
  function start() {
    var s = el('style')
    s.id = 'tk-adj-style'
    s.textContent = css
    document.head.appendChild(s)
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'class', 'data-vnfa'] })
    window.addEventListener('resize', function () { var im = document.querySelectorAll('.center-vn img.standing-img'); for (var i = 0; i < im.length; i++) im[i].__tkAdjSig = ''; schedule() })
    setInterval(schedule, 1500)
    schedule()
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start)
  else start()
})()
