/*
 * 대사창 이미지 액자 (vnFrame)
 *
 * 캐릭터 시트의 '대사창 이미지' 설정이 왼쪽/오른쪽 액자이거나, 스탠딩 없이 두상만 있는 캐릭터가 말할 때
 * 대사창(.vn-box) 바로 위 왼쪽/오른쪽에 이미지를 액자로 띄운다.
 * - 원래 크기보다 크게 늘리지 않는다(두상이 말도 안 되게 확대되던 문제).
 * - 화면이 작으면 무대 높이 42%·너비 32% 안으로 줄인다.
 * - 대사창을 끌어 옮기거나 크기를 바꾸면 액자도 따라간다.
 * 어떤 자리에 띄울지는 Room 번들이 img 에 data-vnf 로 달아 준다(캐릭터별 동기화 값).
 * ⚠ 웹판(webdist/assets/vnFrame-x15.js)과 설치판(out/renderer/assets/vnFrame.js)은 같은 파일이다.
 */
;(function () {
  'use strict'
  if (window.__tkVnFrame) return
  window.__tkVnFrame = true

  var GAP = 8
  var PROPS = ['position', 'left', 'right', 'top', 'bottom', 'transform', 'height', 'width', 'max-height', 'max-width', 'translate', 'scale']

  function reset(img) {
    if (!img.__vnfOn) return
    for (var i = 0; i < PROPS.length; i++) img.style.removeProperty(PROPS[i])
    img.classList.remove('vnf-frame')
    img.__vnfOn = false
  }

  function place(img, mode) {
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
    var sig = [mode, Math.round(x), Math.round(y), w, h].join(',')
    if (img.__vnfOn && img.__vnfSig === sig) return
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
      for (var i = 0; i < imgs.length; i++) {
        var img = imgs[i]
        var mode = img.getAttribute('data-vnf')
        try {
          if (mode === 'left' || mode === 'right') place(img, mode)
          else reset(img)
        } catch (e) {}
      }
    })
  }

  var css =
    '.center-vn img.standing-img.vnf-frame{object-fit:contain;box-sizing:border-box;border:2px solid rgba(255,255,255,.85);' +
    'border-radius:10px;background:rgba(0,0,0,.35);box-shadow:0 6px 24px rgba(0,0,0,.45);z-index:3;animation:none!important;filter:none!important}' +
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
      attributeFilter: ['style', 'src', 'data-vnf', 'class']
    })
    window.addEventListener('resize', schedule)
    schedule()
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start)
  else start()
})()
