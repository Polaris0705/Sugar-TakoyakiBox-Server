/*
 * 대사창 이미지 액자 (vnFrame)
 *
 * 캐릭터 시트의 '대사창 이미지' 설정이 왼쪽/오른쪽 액자이거나, 스탠딩 없이 두상만 있는 캐릭터가 말할 때
 * 대사창(.vn-box) 바로 위 왼쪽/오른쪽에 이미지를 액자로 띄운다.
 * - 원래 크기보다 크게 늘리지 않는다(두상이 말도 안 되게 확대되던 문제).
 * - 화면이 작으면 무대 높이 42%·너비 32% 안으로 줄인다.
 * - 대사창을 끌어 옮기거나 크기를 바꾸면 액자도 따라간다.
 * 어떤 자리에 띄울지는 Room 번들이 img 에 data-vnf 로 달아 준다(캐릭터별 동기화 값).
 * ⚠ 웹판(webdist/assets/vnFrame-x39.js)과 설치판(out/renderer/assets/vnFrame.js)은 같은 파일이다.
 */
;(function () {
  'use strict'
  if (window.__tkVnFrame) return
  window.__tkVnFrame = true

  var GAP = 8
  var PROPS = ['position', 'left', 'right', 'top', 'bottom', 'transform', 'height', 'width', 'max-height', 'max-width', 'translate', 'scale', 'object-fit', 'object-position', 'display']

  var OVB = !!(window.CSS && CSS.supports && CSS.supports('object-view-box', 'inset(0% 0% 0% 0%)'))
  // 얼굴 위치(시트 '얼굴 위치 지정' — 캐릭터와 함께 공유되는 f:[가로 중심, 세로 중심, 한 변]) 찾기
  function faceOf(img) {
    if (!OVB) return null
    var a = null
    var da = img.getAttribute('data-vnfa') // Room 이 달아 준 그 표정의 조정값(가장 정확)
    if (da) { try { a = JSON.parse(da) } catch (e) {} }
    if (!a && typeof window.__tkAdjFor === 'function') a = window.__tkAdjFor(img.currentSrc || img.src)
    var f = a && a.f
    return Array.isArray(f) && f.length === 3 ? f : null
  }
  function clearFace(img) {
    if (!img.__vnfFace) return
    img.__vnfFace = null
    img.style.objectViewBox = ''
    img.__tkAdjSig = '' // standingAdjust 가 자르기를 다시 걸게
  }
  function reset(img) {
    clearFace(img)
    if (!img.__vnfOn) return
    for (var i = 0; i < PROPS.length; i++) img.style.removeProperty(PROPS[i])
    img.classList.remove('vnf-frame')
    img.__vnfOn = false
  }

  // ── 모바일: 스탠딩 대신 두상 액자 ──
  // 그 표정의 두상(없으면 대표 두상)으로 바꿔 끼우고, 두상이 없으면 스탠딩 윗부분(얼굴 쪽)을 정사각형으로 잘라 보인다.
  function isMobile() { return document.documentElement.hasAttribute('data-mobile') }
  function resolve(u) {
    var ta = document.querySelector('textarea[data-chat-input]')
    var r = u
    try { r = (ta && ta.__tkExpr && ta.__tkExpr.resolve(u)) || u } catch (e) {}
    try { return new URL(r, location.href).href } catch (e) { return r }
  }
  var heads = {}, headsSig = ''
  function rebuildHeads() {
    var I = window.__tkIdx
    if (!I) return
    var list = []
    try { var ro = I.conn.getState().roster || {}; Object.keys(ro).forEach(function (k) { var c = ro[k]; list.push([c.standings, c.headshots, c.headshot]) }) } catch (e) {}
    try { var cs = I.chars.getState().characters || {}; Object.keys(cs).forEach(function (k) { var p = cs[k].portrait || {}; list.push([p.standings, p.headshots, p.headshot]) }) } catch (e) {}
    var sig = list.map(function (x) { return (x[0] || []).length + ':' + (x[1] || []).join(',').length + ':' + String(x[2] || '').length }).join('|')
    if (sig === headsSig) return
    headsSig = sig
    heads = {}
    list.forEach(function (x) {
      var st = x[0] || [], hs = x[1] || []
      for (var i = 0; i < st.length; i++) {
        var h = hs[i] || x[2]
        if (st[i] && h && h !== st[i]) heads[resolve(st[i])] = resolve(h)
      }
    })
  }

  function place(img, mode, head, face) {
    var nw = img.naturalWidth
    var nh = img.naturalHeight
    if (!nw || !nh) {
      if (!img.__vnfWait) {
        img.__vnfWait = true
        img.addEventListener('load', function () {
          img.__vnfWait = false
          schedule()
        }, { once: true })
      }
      return
    }
    var stage = img.closest('.center-vn')
    var parent = img.offsetParent
    if (!stage || !parent) return
    var pr = parent.getBoundingClientRect()
    var scale = parent.offsetWidth ? pr.width / parent.offsetWidth : 1
    if (!scale || !isFinite(scale)) scale = 1
    var sr = stage.getBoundingClientRect()
    var box = stage.querySelector('.vn-box')
    var br = box ? box.getBoundingClientRect() : null
    // 무대 기준 최대 크기 → 부모 좌표(확대·축소 반영)로 환산. 원래 크기 이상은 안 키운다.
    var maxH = Math.min(nh, (sr.height * 0.42) / scale)
    var maxW = Math.min(nw, (sr.width * 0.32) / scale)
    var r = Math.min(maxH / nh, maxW / nw, 1)
    var w = Math.max(1, Math.round(nw * r))
    var h = Math.max(1, Math.round(nh * r))
    var fside = 0, finset = ''
    if (face) {
      // 얼굴 위치 액자 — 그 부분을 정사각형으로. 크기 규칙은 두상과 같다.
      fside = face[2] * nw
      var fl = Math.max(0, face[0] * nw - fside / 2), ft = Math.max(0, face[1] * nh - fside / 2)
      var fr = Math.max(0, nw - (fl + fside)), fb = Math.max(0, nh - (ft + fside))
      finset = 'inset(' + (ft / nh * 100) + '% ' + (fr / nw * 100) + '% ' + (fb / nh * 100) + '% ' + (fl / nw * 100) + '%)'
      var fsq = Math.min((sr.height * 0.26) / scale, (sr.width * 0.34) / scale, fside * 1.5)
      w = h = Math.max(1, Math.round(fsq))
    } else if (head) {
      // 정사각 두상 — 무대 높이 26%·너비 34% 안, 원본의 1.5배 이상으로는 키우지 않는다.
      var sq = Math.min((sr.height * 0.26) / scale, (sr.width * 0.34) / scale, Math.max(nw, nh) * 1.5)
      w = h = Math.max(1, Math.round(sq))
    }
    var bottomY = br ? br.top - GAP : sr.top + sr.height * 0.7 // 화면 좌표
    var y = (bottomY - pr.top) / scale - h
    var x
    if (mode === 'right') {
      var rightX = br ? br.right : sr.right - 16
      x = (rightX - pr.left) / scale - w
    } else {
      var leftX = br ? br.left : sr.left + 16
      x = (leftX - pr.left) / scale
    }
    var sig = [mode, Math.round(x), Math.round(y), w, h, head ? 'h' + (img.__vnfSwap ? 1 : 0) : '', finset].join(',')
    // 다른 스크립트·React 가 높이나 클래스를 되돌려 놓았으면 다시 건다
    if (img.__vnfOn && img.__vnfSig === sig && img.classList.contains('vnf-frame') && img.style.height === h + 'px') return
    var st = img.style
    st.setProperty('position', 'absolute', 'important')
    st.setProperty('left', Math.round(x) + 'px', 'important')
    st.setProperty('top', Math.round(Math.max(0, y)) + 'px', 'important')
    st.setProperty('right', 'auto', 'important')
    st.setProperty('bottom', 'auto', 'important')
    st.setProperty('transform', 'none', 'important')
    st.setProperty('translate', 'none', 'important')
    st.setProperty('scale', 'none', 'important')
    st.setProperty('width', w + 'px', 'important')
    st.setProperty('height', h + 'px', 'important')
    st.setProperty('max-width', 'none', 'important')
    st.setProperty('max-height', 'none', 'important')
    if (face) {
      st.setProperty('object-fit', 'fill', 'important')
      st.removeProperty('object-position')
      st.objectViewBox = finset
      img.__vnfFace = finset
    } else if (head) {
      if (img.__vnfFace) clearFace(img)
      st.setProperty('object-fit', 'cover', 'important')
      st.setProperty('object-position', img.__vnfSwap ? '50% 50%' : '50% 6%', 'important')
    } else {
      if (img.__vnfFace) clearFace(img)
      st.removeProperty('object-fit')
      st.removeProperty('object-position')
    }
    img.classList.add('vnf-frame')
    img.__vnfOn = true
    img.__vnfSig = sig
  }

  var queued = false
  function schedule() {
    if (queued) return
    queued = true
    requestAnimationFrame(function () {
      queued = false
      var imgs = document.querySelectorAll('.center-vn img.standing-img')
      var mob = isMobile()
      if (mob) rebuildHeads()
      for (var i = 0; i < imgs.length; i++) {
        var img = imgs[i]
        var mode = img.getAttribute('data-vnf')
        try {
          if (mob) {
            // 여러 명이 서 있어도 지금 말하는 사람만 액자로(나머지는 숨김), 퇴장 연출 이미지는 숨김.
            var idle = imgs.length > 1 && (img.classList.contains('idle') || img.classList.contains('standing-exit'))
            if (idle) { img.style.setProperty('display', 'none', 'important'); img.__vnfOn = true; continue }
            img.style.removeProperty('display')
            if (img.__vnfSwap && img.src !== img.__vnfSwap) img.__vnfSwap = null // React 가 새 그림으로 바꿈
            var mface = null
            if (!img.__vnfSwap) {
              // Room 이 달아 준 그 캐릭터의 두상(data-vnh) 우선 — 같은 그림을 쓰는 다른 캐릭터의 두상을 주소로 잘못 집지 않게.
              // '' = 그 캐릭터는 이 표정 두상이 없음(주소로 찾지 않고 얼굴 위치·윗부분으로).
              var dh = img.getAttribute('data-vnh')
              var hs = dh != null ? (dh ? resolve(dh) : '') : heads[img.currentSrc || img.src]
              if (hs) { img.__vnfSwap = hs; img.src = hs }
              else mface = faceOf(img) // 두상이 없으면 얼굴 위치, 그것도 없으면 스탠딩 윗부분
            }
            place(img, mode === 'right' ? 'right' : 'left', true, mface)
          } else if (mode === 'left' || mode === 'right') place(img, mode, false, faceOf(img))
          else reset(img)
        } catch (e) {}
      }
    })
  }

  var css =
    '.center-vn img.standing-img.vnf-frame{object-fit:contain;box-sizing:border-box;border:2px solid rgba(255,255,255,.85);' +
    'border-radius:10px;background:rgba(0,0,0,.35);box-shadow:0 6px 24px rgba(0,0,0,.45);z-index:3;animation:none!important;filter:none!important}' +
    // 액자 자리를 잡기 전에 전신 크기로 번쩍이지 않게
    '.center-vn img.standing-img[data-vnf=left]:not(.vnf-frame),.center-vn img.standing-img[data-vnf=right]:not(.vnf-frame){visibility:hidden}' +
    '.vn-box.vn-box-closable{cursor:pointer}.vn-box.vn-box-closable .vn-text{cursor:pointer}'

  function start() {
    var el = document.createElement('style')
    el.id = 'vnf-style'
    el.textContent = css
    document.head.appendChild(el)
    new MutationObserver(schedule).observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['style', 'src', 'data-vnf', 'data-vnfa', 'data-vnh', 'class']
    })
    window.addEventListener('resize', schedule)
    schedule()
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start)
  else start()
})()
