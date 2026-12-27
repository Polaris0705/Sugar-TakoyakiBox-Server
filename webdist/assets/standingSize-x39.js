/*
 * 스탠딩 크기 — 맵 화면에 맞춤 + 미리보기 (standingSize)
 *
 * - 기본(자동): 스탠딩 높이 = 무대(맵 화면) 높이의 75%. 예전 기본 92% 는 너무 커서 줄였다.
 * - 캐릭터 시트 › 스탠딩 · 표정의 '무대 크기' 칸(px 숫자 입력)을 슬라이더(자동 · 10~100%)로 바꾸고,
 *   바로 아래에 작은 무대 미리보기를 붙인다(지금 고른 표정 + 대사창 자리).
 * - 저장 값: 100 이하 = 무대 높이의 %, 그보다 크면 예전 px 고정값(그대로 존중, 슬라이더를 움직이면 % 로 바뀜).
 * 값은 원래 입력칸(React onChange)에 넣어서 저장하므로 저장·동기화 경로는 그대로다.
 */
;(function () {
  if (window.__tkStandingSize) return
  window.__tkStandingSize = true
  var AUTO = 75

  var css =
    // 가로로 넓은 그림도 정한 높이를 지키게(예전 62% 제한은 창 너비에 따라 크기가 달라지게 했다)
    '.center-vn img.standing-img{height:' + AUTO + '%;max-width:95%}' +
    '.ss-hide{display:none!important}' +
    '.ss-ctl{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap}' +
    '.ss-ctl input[type=range]{width:140px;accent-color:var(--sheet,var(--accent,#7b8cff))}' +
    '.ss-val{min-width:64px;font-weight:700;font-variant-numeric:tabular-nums}' +
    '.ss-auto.on{border-color:var(--sheet,var(--accent,#7b8cff));color:var(--sheet,var(--accent,#7b8cff))}' +
    '.ss-prev{margin:0 0 12px;display:flex;flex-direction:column;gap:4px;max-width:360px}' +
    '.ss-stage{position:relative;width:100%;aspect-ratio:16/9;border-radius:8px;overflow:hidden;' +
    'background:#0d1320;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);' +
    'background-size:18px 18px;border:1px solid var(--sheet-border,var(--line2,rgba(255,255,255,.15)))}' +
    '.ss-stage img{position:absolute;bottom:0;left:5%;width:auto;max-width:95%;max-height:98%;object-fit:contain;' +
    'filter:drop-shadow(0 4px 10px rgba(0,0,0,.6));pointer-events:none}' +
    '.ss-box{position:absolute;left:4%;right:4%;bottom:4%;height:24%;border-radius:6px;background:rgba(10,14,24,.78);' +
    'border:1px solid rgba(255,255,255,.18);color:rgba(255,255,255,.75);font-size:10px;padding:4px 7px;box-sizing:border-box}' +
    '.ss-box b{display:block;font-size:10px;color:#fff;margin-bottom:2px}' +
    '.ss-empty{position:absolute;inset:0;display:grid;place-items:center;color:rgba(255,255,255,.45);font-size:11px}' +
    '.ss-cap{font-size:11px;color:var(--tx3,#8b93a7)}' +
    '.ss-stage img.ss-fr{bottom:auto;max-width:none;max-height:none;box-sizing:border-box;border:2px solid rgba(255,255,255,.85);border-radius:7px;background:rgba(0,0,0,.35);filter:none}'

  var nativeSet = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set

  function setReact(input, v) {
    nativeSet.call(input, v)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  }

  function stageH() {
    var st = document.querySelector('.mapstage, .center-map, .center-vn')
    return (st && st.clientHeight) || 800
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag)
    if (cls) e.className = cls
    if (text != null) e.textContent = text
    return e
  }

  function enhance(input) {
    var row = input.parentElement
    if (!row || row.__ss) return
    row.__ss = true
    input.classList.add('ss-hide')
    var px = input.nextElementSibling
    if (px && px.textContent.trim() === 'px') px.classList.add('ss-hide')

    var ctl = el('span', 'ss-ctl')
    var range = el('input')
    range.type = 'range'
    range.min = '10'
    range.max = '100'
    range.step = '1'
    range.title = '맵(무대) 화면 높이 대비 스탠딩 높이'
    var val = el('span', 'ss-val')
    var auto = el('button', 'btn xs ss-auto', '자동')
    auto.type = 'button'
    auto.title = '맵 화면에 자동으로 맞춤 (높이 ' + AUTO + '%)'
    ctl.appendChild(range)
    ctl.appendChild(val)
    ctl.appendChild(auto)
    input.parentNode.insertBefore(ctl, input)

    range.addEventListener('input', function () {
      if (input.disabled) return
      setReact(input, range.value)
      sync(row)
    })
    auto.addEventListener('click', function () {
      if (input.disabled) return
      setReact(input, '')
      sync(row)
    })

    var prev = el('div', 'ss-prev')
    var stage = el('div', 'ss-stage')
    var img = el('img')
    img.alt = ''
    img.draggable = false
    var empty = el('div', 'ss-empty', '스탠딩을 추가하면 여기서 크기를 미리 볼 수 있어요')
    var box = el('div', 'ss-box')
    box.appendChild(el('b', null, '이름'))
    box.appendChild(document.createTextNode('대사창 자리'))
    stage.appendChild(img)
    stage.appendChild(empty)
    stage.appendChild(box)
    prev.appendChild(stage)
    prev.appendChild(el('div', 'ss-cap', '미리보기 — 실제 맵 화면에서도 같은 비율로 보여요 (지금 고른 표정)'))
    row.parentNode.insertBefore(prev, row.nextSibling)
    row.__ssParts = { input: input, range: range, val: val, auto: auto, img: img, empty: empty, stage: stage }
    sync(row)
  }

  function sync(row) {
    var P = row.__ssParts
    if (!P) return
    var raw = (P.input.value || '').trim()
    var n = raw === '' ? NaN : Number(raw)
    var dis = P.input.disabled
    P.range.disabled = dis
    P.auto.disabled = dis
    // React 가 '기본값' 버튼을 다시 그려도 숨긴다(자동 버튼이 대신함).
    var btns = row.querySelectorAll('button')
    for (var i = 0; i < btns.length; i++) if (btns[i].textContent.trim() === '기본값') btns[i].classList.add('ss-hide')
    var h
    if (!isFinite(n)) {
      P.range.value = String(AUTO)
      P.val.textContent = '자동 (' + AUTO + '%)'
      P.auto.classList.add('on')
      h = AUTO + '%'
    } else if (n <= 100) {
      P.range.value = String(n)
      P.val.textContent = n + '%'
      P.auto.classList.remove('on')
      h = n + '%'
    } else {
      var pct = Math.max(10, Math.min(100, Math.round((n / stageH()) * 100)))
      P.range.value = String(pct)
      P.val.textContent = n + 'px 고정'
      P.val.title = '예전 방식(px 고정) — 슬라이더를 움직이면 맵 화면 비율(%)로 바뀝니다'
      P.auto.classList.remove('on')
      h = pct + '%'
    }
    P.img.style.height = h
    // 지금 고른 표정(테두리 켜진 칸) → 없으면 첫 칸
    var scope = row.parentElement || document
    var pick = scope.querySelector('.standing-slot.on .standing-thumb img') || scope.querySelector('.standing-thumb img')
    var src = pick && pick.getAttribute('src')
    // 표정별 조정(자르기·위치·크기)도 미리보기에 반영
    var adj = null, port = null, idx = -1
    try {
      var slot = pick && pick.closest('.standing-slot'), grid = slot && slot.parentElement
      if (grid && grid.__tkStand) {
        idx = Array.prototype.indexOf.call(grid.querySelectorAll(':scope > .standing-slot'), slot)
        port = grid.__tkStand.char.portrait || {}
        adj = (port.standingAdjust || [])[idx] || null
      }
    } catch (e) {}
    // 시트의 '대사창 이미지'가 왼쪽/오른쪽 액자면(폰에서는 항상 두상 액자) 미리보기도 실제 무대처럼 액자로
    var vnf = port && (port.vnFrame === 'left' || port.vnFrame === 'right') ? port.vnFrame : ''
    if (adj && (adj.v === 'left' || adj.v === 'right')) vnf = adj.v // 이 표정만 따로 정한 방식
    else if (adj && adj.v === 'center') vnf = ''
    var mob = document.documentElement.hasAttribute('data-mobile')
    if (src && (vnf || mob)) {
      frame(P, src, adj, port, idx, vnf, mob)
      return
    }
    if (P.img.__ssFr) {
      P.img.__ssFr = false
      P.img.classList.remove('ss-fr')
      ;['left', 'top', 'width', 'max-height', 'object-fit', 'object-position'].forEach(function (k) { P.img.style.removeProperty(k) })
      P.img.style.height = h
    }
    var cap = P.stage.nextElementSibling
    if (cap && cap.__ssCap) { cap.textContent = cap.__ssCap; cap.__ssCap = null }
    var c = adj && adj.c
    var box = c ? 'inset(' + c[1] * 100 + '% ' + c[2] * 100 + '% ' + c[3] * 100 + '% ' + c[0] * 100 + '%)' : ''
    if (window.CSS && CSS.supports && CSS.supports('object-view-box', 'inset(0% 0% 0% 0%)')) P.img.style.objectViewBox = box
    else P.img.style.clipPath = box
    var SW = P.stage.clientWidth || 360, SH = P.stage.clientHeight || 200
    P.img.style.translate = adj && (adj.x || adj.y) ? Math.round((adj.x || 0) * SW / 100) + 'px ' + Math.round(-(adj.y || 0) * SH / 100) + 'px' : ''
    P.img.style.scale = adj && adj.s ? String(adj.s) : ''
    P.img.style.transformOrigin = '50% 100%'
    if (src) {
      if (P.img.getAttribute('src') !== src) P.img.src = src
      P.img.style.display = ''
      P.empty.style.display = 'none'
    } else {
      P.img.removeAttribute('src')
      P.img.style.display = 'none'
      P.empty.style.display = ''
    }
  }

  var OVB = !!(window.CSS && CSS.supports && CSS.supports('object-view-box', 'inset(0% 0% 0% 0%)'))
  // 액자 미리보기 — vnFrame 과 같은 규칙(대사창 바로 위 왼쪽/오른쪽, 무대 높이 42%·너비 32% 안, 원래 크기 이상 안 키움).
  // 얼굴 위치(f)가 있으면 그 부분을 정사각형으로, 폰은 그 표정 두상 → 얼굴 위치 → 스탠딩 윗부분 순.
  function frame(P, src, adj, port, idx, vnf, mob) {
    var img = P.img
    var hs = mob ? ((port.headshots || [])[idx] || port.headshot || '') : ''
    var raw = (port.standings || [])[idx]
    if (hs && hs === raw) hs = ''
    var want = hs || src
    if (img.getAttribute('src') !== want) img.src = want
    img.style.display = ''
    P.empty.style.display = 'none'
    var cap = P.stage.nextElementSibling
    if (cap && !cap.__ssCap) cap.__ssCap = cap.textContent
    var nw = img.naturalWidth, nh = img.naturalHeight
    if (!nw || !nh) { img.onload = function () { img.onload = null; sync(P.input.parentElement) }; return }
    img.__ssFr = true
    img.classList.add('ss-fr')
    var SW = P.stage.clientWidth || 360, SH = P.stage.clientHeight || 200
    var k = Math.min(1, SH / stageH())
    var f = !hs && adj && Array.isArray(adj.f) && adj.f.length === 3 && OVB ? adj.f : null
    var c = !hs && !f && adj && adj.c ? adj.c : null
    var st = img.style, w, hh, vbx = ''
    if (f) {
      var side = f[2] * nw
      var l = Math.max(0, f[0] * nw - side / 2), t = Math.max(0, f[1] * nh - side / 2)
      vbx = 'inset(' + (t / nh * 100) + '% ' + (Math.max(0, nw - l - side) / nw * 100) + '% ' + (Math.max(0, nh - t - side) / nh * 100) + '% ' + (l / nw * 100) + '%)'
      w = hh = Math.max(1, Math.round(Math.min(SH * 0.26, SW * 0.34, side * 1.5 * k)))
      st.objectFit = 'fill'; st.objectPosition = ''
    } else if (mob) {
      w = hh = Math.max(1, Math.round(Math.min(SH * 0.26, SW * 0.34, Math.max(nw, nh) * 1.5 * k)))
      st.objectFit = 'cover'; st.objectPosition = hs ? '50% 50%' : '50% 6%'
      if (c) vbx = 'inset(' + c[1] * 100 + '% ' + c[2] * 100 + '% ' + c[3] * 100 + '% ' + c[0] * 100 + '%)'
    } else {
      var cw = c ? nw * (1 - c[0] - c[2]) : nw, ch = c ? nh * (1 - c[1] - c[3]) : nh
      var r = Math.min(Math.min(ch * k, SH * 0.42) / ch, Math.min(cw * k, SW * 0.32) / cw)
      w = Math.max(1, Math.round(cw * r)); hh = Math.max(1, Math.round(ch * r))
      st.objectFit = 'contain'; st.objectPosition = ''
      if (c) vbx = 'inset(' + c[1] * 100 + '% ' + c[2] * 100 + '% ' + c[3] * 100 + '% ' + c[0] * 100 + '%)'
    }
    var box = P.stage.querySelector('.ss-box')
    var right = vnf === 'right'
    st.left = Math.round(right ? box.offsetLeft + box.offsetWidth - w : box.offsetLeft) + 'px'
    st.top = Math.round(Math.max(0, box.offsetTop - 6 * k - hh)) + 'px'
    st.width = w + 'px'
    st.height = hh + 'px'
    st.translate = ''; st.scale = ''
    if (OVB) { st.objectViewBox = vbx; st.clipPath = '' } else st.clipPath = ''
    if (cap) cap.textContent = mob ? '미리보기 — 폰에서는 두상 액자로 보여요 (지금 고른 표정)' : '미리보기 — 대사창 위 ' + (right ? '오른쪽' : '왼쪽') + ' 액자 (지금 고른 표정' + (f ? ' · 얼굴 위치' : '') + ')'
  }

  var queued = false
  function scan() {
    queued = false
    var ins = document.querySelectorAll('input[type=number][placeholder="기본"][step="10"]')
    for (var i = 0; i < ins.length; i++) {
      var inp = ins[i]
      var sib = inp.nextElementSibling
      if (!sib || sib.textContent.trim() !== 'px') { if (!(inp.parentElement && inp.parentElement.__ss)) continue }
      if (!inp.parentElement.__ss) enhance(inp)
      else sync(inp.parentElement)
    }
  }
  function schedule() {
    if (queued) return
    queued = true
    requestAnimationFrame(scan)
  }

  function start() {
    var st = document.createElement('style')
    st.id = 'ss-style'
    st.textContent = css
    document.head.appendChild(st)
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'src', 'value', 'disabled'] })
    schedule()
    setInterval(function () { var r = document.querySelectorAll('.ss-ctl'); for (var i = 0; i < r.length; i++) sync(r[i].parentElement) }, 1000)
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start)
  else start()
})()
