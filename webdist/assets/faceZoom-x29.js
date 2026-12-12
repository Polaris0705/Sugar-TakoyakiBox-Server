/*
 * 스탠딩 목록 얼굴 확대 (faceZoom)
 *
 * 시트의 '스탠딩 · 표정' 목록(.standing-grid)에서 각 표정 썸네일을 얼굴 부분만 확대해 보여 준다.
 * - 캐릭터마다 얼굴 위치를 한 번 지정하면 그 캐릭터의 모든 표정에 같은 위치가 적용된다.
 * - 설정은 이 기기(브라우저·앱)에만 저장된다. 서버로 가지 않으므로 다른 참가자 화면에는 영향이 없다.
 * - 위치를 지정하지 않은 캐릭터는 지금처럼 전신으로 보인다.
 * - 편집할 수 있는 목록(삭제 버튼·추가 칸이 있는 목록)에만 '얼굴 위치' 버튼을 붙인다.
 *
 * 캐릭터는 스탠딩 이미지 자체로 알아본다(이미지마다 짧은 지문을 만들어 같은 설정 번호에 묶는다).
 * 그래서 목록의 이미지 하나라도 설정에 묶여 있으면 나머지(새로 추가한 표정 포함)도 같은 설정을 따른다.
 */
;(function () {
  'use strict'
  if (window.__tkFaceZoom) return
  window.__tkFaceZoom = true

  var LS = 'tkbox.faceZoom.v1'
  var MAX_KEYS = 6000

  function load() {
    try {
      var v = JSON.parse(localStorage.getItem(LS) || 'null')
      if (v && v.k && v.c) return v
    } catch (e) {}
    return { k: {}, c: {} }
  }
  function save(d) {
    try {
      var ks = Object.keys(d.k)
      if (ks.length > MAX_KEYS) for (var i = 0; i < ks.length - MAX_KEYS; i++) delete d.k[ks[i]]
      localStorage.setItem(LS, JSON.stringify(d))
    } catch (e) {}
  }
  var data = load()

  // 이미지 지문 — data URL 은 수 MB 라 통째로 쓰지 않고 길이 + 고르게 뽑은 글자들의 해시로 만든다.
  var keyCache = new WeakMap()
  function imgKey(img) {
    var src = img.getAttribute('src') || ''
    var c = keyCache.get(img)
    if (c && c.src === src) return c.key
    var key = strKey(src)
    keyCache.set(img, { src: src, key: key })
    return key
  }
  function strKey(src) {
    src = typeof src === 'string' ? src : ''
    var key
    if (src.length <= 256) key = src
    else {
      var n = src.length
      var h = 2166136261
      var step = Math.max(1, Math.floor(n / 4093))
      for (var i = 0; i < n; i += step) {
        h ^= src.charCodeAt(i)
        h = Math.imul(h, 16777619)
      }
      for (var j = Math.max(0, n - 128); j < n; j++) {
        h ^= src.charCodeAt(j)
        h = Math.imul(h, 16777619)
      }
      key = n + ':' + (h >>> 0).toString(36)
    }
    return key
  }

  // 다른 화면(@표정 선택창 등)에서 쓰는 조회 — 스탠딩 주소 목록 중 하나라도 얼굴 위치에 묶여 있으면 그 설정.
  window.__tkFaceFor = function (srcs) {
    var d = load()
    for (var i = 0; i < (srcs || []).length; i++) {
      var id = d.k[strKey(srcs[i])]
      if (id && d.c[id]) return d.c[id]
    }
    return null
  }

  function gridImgs(g) {
    return Array.prototype.slice.call(g.querySelectorAll('.standing-thumb img'))
  }
  function cropIdFor(imgs) {
    for (var i = 0; i < imgs.length; i++) {
      var id = data.k[imgKey(imgs[i])]
      if (id && data.c[id]) return id
    }
    return null
  }

  // ---------- 썸네일에 적용 ----------
  var IMG_PROPS = ['position', 'max-width', 'max-height', 'width', 'height', 'left', 'top', 'object-fit']
  function clearImg(img) {
    if (!img.__fz) return
    for (var i = 0; i < IMG_PROPS.length; i++) img.style.removeProperty(IMG_PROPS[i])
    var t = img.parentElement
    if (t) t.style.removeProperty('aspect-ratio')
    img.__fz = null
  }
  function applyImg(img, cr) {
    var t = img.parentElement
    if (!t) return
    var nw = img.naturalWidth
    var nh = img.naturalHeight
    if (!nw || !nh) {
      if (!img.__fzWait) {
        img.__fzWait = true
        img.addEventListener('load', function () {
          img.__fzWait = false
          schedule()
        }, { once: true })
      }
      return
    }
    var sig = cr.cx + ',' + cr.cy + ',' + cr.s + ',' + nw + 'x' + nh
    if (img.__fz === sig) return
    var w = 100 / cr.s
    var left = 50 - cr.cx * w
    var top = 50 - cr.cy * (nh / nw) * w
    t.style.setProperty('aspect-ratio', '1 / 1', 'important')
    var st = img.style
    st.setProperty('position', 'absolute', 'important')
    st.setProperty('max-width', 'none', 'important')
    st.setProperty('max-height', 'none', 'important')
    st.setProperty('width', w + '%', 'important')
    st.setProperty('height', 'auto', 'important')
    st.setProperty('left', left + '%', 'important')
    st.setProperty('top', top + '%', 'important')
    st.setProperty('object-fit', 'fill', 'important')
    img.__fz = sig
  }

  // ---------- 채팅 프사(두상)도 얼굴로 ----------
  // 켜면 그 캐릭터의 '비어 있는' 두상 칸을 얼굴 영역으로 잘라 채운다. 두상은 원래 모두에게 공유되므로
  // 다른 참가자 화면도 그대로 바뀐다. 직접 넣은 두상은 건드리지 않고, 우리가 만든 두상만 다시 만들거나 비운다.
  if (!data.h) data.h = {} // charId → true(켜짐)
  if (!data.g) data.g = [] // 우리가 만든 두상 지문 목록
  function isGen(v) {
    return typeof v === 'string' && v && data.g.indexOf(strKey(v)) >= 0
  }
  function markGen(v) {
    var k = strKey(v)
    if (data.g.indexOf(k) < 0) data.g.push(k)
    if (data.g.length > 3000) data.g.splice(0, data.g.length - 3000)
  }
  function idx() {
    return window.__tkIdx || null
  }
  function charOfGrid(imgs) {
    var I = idx()
    if (!I || !imgs.length) return null
    var keys = imgs.map(imgKey)
    var cs = I.chars.getState().characters || {}
    for (var id in cs) {
      var st = (cs[id].portrait && cs[id].portrait.standings) || []
      if (!st.length) continue
      for (var i = 0; i < st.length; i++) if (keys.indexOf(strKey(st[i])) >= 0) return cs[id]
    }
    return null
  }
  var cropCache = {}
  function loadImg(src) {
    return new Promise(function (res, rej) {
      var im = new Image()
      im.onload = function () {
        res(im)
      }
      im.onerror = function () {
        rej(new Error('img'))
      }
      im.src = src
    })
  }
  async function cropHead(src, cr) {
    var ck = strKey(src) + '@' + cr.cx + ',' + cr.cy + ',' + cr.s
    if (cropCache[ck]) return cropCache[ck]
    var im = await loadImg(src)
    var nw = im.naturalWidth
    var nh = im.naturalHeight
    if (!nw || !nh) throw new Error('size')
    var side = cr.s * nw
    var sx = cr.cx * nw - side / 2
    var sy = cr.cy * nh - side / 2
    var out = Math.max(64, Math.min(320, Math.round(side)))
    var cv = document.createElement('canvas')
    cv.width = out
    cv.height = out
    cv.getContext('2d').drawImage(im, sx, sy, side, side, 0, 0, out, out)
    var url = cv.toDataURL('image/webp', 0.9)
    if (url.indexOf('data:image/webp') !== 0) url = cv.toDataURL('image/png')
    cropCache[ck] = url
    return url
  }
  var syncing = {}
  async function syncHeads(charId, cr) {
    var I = idx()
    if (!I || syncing[charId]) return
    syncing[charId] = true
    try {
      var c = (I.chars.getState().characters || {})[charId]
      if (!c || !c.portrait) return
      var st = c.portrait.standings || []
      var on = !!data.h[charId] && !!cr
      var hs = (c.portrait.headshots || []).slice()
      while (hs.length < st.length) hs.push('')
      var changed = false
      for (var i = 0; i < st.length; i++) {
        var cur = hs[i] || ''
        // 직접 넣은 두상은 그대로. 단, 스탠딩과 똑같은 이미지(전신을 그대로 넣어 둔 칸)는 채울 대상으로 본다.
        var same = !!cur && cur === st[i]
        if (cur && !isGen(cur) && !same) continue
        var want = same ? cur : ''
        if (on && typeof st[i] === 'string' && st[i]) {
          try {
            want = await cropHead(st[i], cr)
          } catch (e) {
            want = cur
          }
        }
        if (want && !isGen(want)) markGen(want)
        if (want !== cur) {
          hs[i] = want
          changed = true
        }
      }
      if (!changed) return
      hs.length = st.length
      save(data)
      var fresh = (I.chars.getState().characters || {})[charId] || c
      var next = Object.assign({}, fresh, { portrait: Object.assign({}, fresh.portrait, { headshots: hs }) })
      I.chars.getState().upsertCharacter(next)
      var sock = I.sock && I.sock()
      if (sock) sock.emit('char:save', (I.chars.getState().characters || {})[charId] || next)
    } finally {
      syncing[charId] = false
    }
  }

  // ---------- 얼굴 위치를 캐릭터에 실어 모두와 공유 ----------
  // 얼굴 위치 자체는 이 기기에 저장되지만, 액자·폰 두상에서 쓰려면 다른 참가자도 알아야 한다.
  // 그래서 캐릭터의 표정별 조정값(standingAdjust)에 f:[가로 중심, 세로 중심, 한 변] 으로 함께 실어 동기화한다.
  // cr 가 null 이면(‘전신으로 보기’) 지운다. 이 기기에 설정이 없다고 해서 지우지는 않는다(다른 기기에서 정한 값 보존).
  var faceSyncing = {}
  function sameF(a, b) {
    return !!a && !!b && a.length === 3 && Math.abs(a[0] - b[0]) < 1e-3 && Math.abs(a[1] - b[1]) < 1e-3 && Math.abs(a[2] - b[2]) < 1e-3
  }
  function syncFace(charId, cr) {
    var I = idx()
    if (!I || faceSyncing[charId]) return
    var c = (I.chars.getState().characters || {})[charId]
    if (!c || !c.portrait) return
    var st = c.portrait.standings || []
    if (!st.length) return
    var f = cr ? [+cr.cx.toFixed(4), +cr.cy.toFixed(4), +cr.s.toFixed(4)] : null
    var arr = (c.portrait.standingAdjust || []).slice(0, st.length)
    while (arr.length < st.length) arr.push(null)
    var changed = false
    for (var i = 0; i < st.length; i++) {
      var a = arr[i] ? Object.assign({}, arr[i]) : null
      if (f) {
        if (a && sameF(a.f, f)) continue
        a = a || {}
        a.f = f.slice()
        arr[i] = a
        changed = true
      } else if (a && a.f) {
        delete a.f
        arr[i] = Object.keys(a).length ? a : null
        changed = true
      }
    }
    if (!changed) return
    faceSyncing[charId] = true
    try {
      var any = arr.some(function (q) { return !!q })
      var next = Object.assign({}, c, { portrait: Object.assign({}, c.portrait, { standingAdjust: any ? arr : void 0 }) })
      I.chars.getState().upsertCharacter(next)
      var sock = I.sock && I.sock()
      if (sock) sock.emit('char:save', (I.chars.getState().characters || {})[charId] || next)
    } finally {
      faceSyncing[charId] = false
    }
  }

  // ---------- 목록 위 버튼줄 ----------
  function bar(g, editable, hasImgs, id) {
    var b = g.previousElementSibling
    if (!b || !b.classList || !b.classList.contains('fz-bar')) b = null
    if (!editable || !hasImgs) {
      if (b) b.remove()
      return
    }
    if (!b) {
      b = document.createElement('div')
      b.className = 'fz-bar'
      b.innerHTML =
        '<button type="button" class="btn xs fz-set"></button>' +
        '<button type="button" class="btn xs fz-off">전신으로 보기</button>' +
        '<label class="fz-head" title="켜면 비어 있는 두상 칸을 얼굴 영역으로 채워, 채팅 프사가 모두에게 얼굴로 보입니다. 직접 넣은 두상은 그대로 둡니다."><input type="checkbox"> 채팅 프사도 얼굴로</label>' +
        '<span class="muted small fz-hint">얼굴 위치는 이 기기에만 저장돼요</span>'
      b.querySelector('.fz-set').addEventListener('click', function (e) {
        e.preventDefault()
        e.stopPropagation()
        openPicker(b.nextElementSibling)
      })
      b.querySelector('.fz-off').addEventListener('click', function (e) {
        e.preventDefault()
        e.stopPropagation()
        var gg = b.nextElementSibling
        if (!gg) return
        var imgs = gridImgs(gg)
        var cid = cropIdFor(imgs)
        if (cid) delete data.c[cid]
        for (var i = 0; i < imgs.length; i++) {
          var k = imgKey(imgs[i])
          if (data.k[k] === cid) delete data.k[k]
        }
        save(data)
        if (b.__charId) {
          syncHeads(b.__charId, null)
          syncFace(b.__charId, null)
        }
        schedule()
      })
      b.querySelector('.fz-head input').addEventListener('change', function (e) {
        e.stopPropagation()
        if (!b.__charId) return
        if (this.checked) data.h[b.__charId] = true
        else delete data.h[b.__charId]
        save(data)
        var gg = b.nextElementSibling
        var cid = gg ? cropIdFor(gridImgs(gg)) : null
        syncHeads(b.__charId, cid ? data.c[cid] : null)
      })
      g.parentNode.insertBefore(b, g)
    }
    var label = id ? '얼굴 위치 바꾸기' : '얼굴 위치 지정'
    var setBtn = b.querySelector('.fz-set')
    if (setBtn.textContent !== label) setBtn.textContent = label
    var off = b.querySelector('.fz-off')
    var disp = id ? '' : 'none'
    if (off.style.display !== disp) off.style.display = disp
    var head = b.querySelector('.fz-head')
    var ch = id ? charOfGrid(gridImgs(g)) : null
    b.__charId = ch ? ch.id : null
    var hd = ch ? '' : 'none'
    if (head.style.display !== hd) head.style.display = hd
    if (ch) {
      var box = head.querySelector('input')
      var want = !!data.h[ch.id]
      if (box.checked !== want) box.checked = want
      if (want) syncHeads(ch.id, data.c[id]) // 표정 추가·위치 변경 시 자동으로 다시 만든다(바뀐 게 없으면 아무것도 안 함)
      if (id && data.c[id]) syncFace(ch.id, data.c[id]) // 액자·폰 두상용 얼굴 위치 공유(같으면 아무것도 안 함)
    }
  }

  function processGrid(g) {
    var imgs = gridImgs(g)
    var editable = !!g.querySelector('.standing-rm, .standing-add')
    var id = cropIdFor(imgs)
    if (id) {
      var cr = data.c[id]
      var changed = false
      for (var i = 0; i < imgs.length; i++) {
        var k = imgKey(imgs[i])
        if (data.k[k] !== id) {
          data.k[k] = id // 새로 추가한 표정도 같은 캐릭터 설정을 따른다
          changed = true
        }
        applyImg(imgs[i], cr)
      }
      if (changed) save(data)
    } else {
      for (var j = 0; j < imgs.length; j++) clearImg(imgs[j])
    }
    bar(g, editable, imgs.length > 0, id)
  }

  var queued = false
  function schedule() {
    if (queued) return
    queued = true
    requestAnimationFrame(function () {
      queued = false
      var grids = document.querySelectorAll('.standing-grid')
      for (var i = 0; i < grids.length; i++) {
        try {
          processGrid(grids[i])
        } catch (e) {}
      }
    })
  }

  // ---------- 얼굴 위치 지정 창 ----------
  function openPicker(g) {
    if (!g) return
    var imgs = gridImgs(g)
    if (!imgs.length) return
    var onImg = g.querySelector('.standing-slot.on .standing-thumb img') || imgs[0]
    var src = onImg.getAttribute('src')
    var id = cropIdFor(imgs)
    var cur = id ? data.c[id] : { cx: 0.5, cy: 0.22, s: 0.42 }
    var cx = cur.cx
    var cy = cur.cy
    var s = cur.s

    var ov = document.createElement('div')
    ov.className = 'fz-ov'
    ov.innerHTML =
      '<div class="fz-panel" role="dialog" aria-label="얼굴 위치 지정">' +
      '<div class="fz-title">얼굴 위치 지정</div>' +
      '<div class="fz-desc">네모를 끌어서 얼굴에 맞추고, 아래 막대로 크기를 조절하세요. 이 캐릭터의 모든 표정에 같은 위치가 적용돼요.</div>' +
      '<div class="fz-body">' +
      '<div class="fz-stage"><img class="fz-src" alt="" draggable="false"><div class="fz-box"></div></div>' +
      '<div class="fz-side"><div class="fz-prev-l">미리보기</div><div class="fz-prev"><img alt="" draggable="false"></div></div>' +
      '</div>' +
      '<label class="fz-size">크기 <input type="range" min="5" max="100" step="1"></label>' +
      '<div class="fz-btns"><button type="button" class="btn fz-cancel">취소</button><button type="button" class="btn pri fz-save">저장</button></div>' +
      '</div>'
    document.body.appendChild(ov)
    var stage = ov.querySelector('.fz-stage')
    var im = ov.querySelector('.fz-src')
    var box = ov.querySelector('.fz-box')
    var prevImg = ov.querySelector('.fz-prev img')
    var range = ov.querySelector('.fz-size input')
    im.src = src
    prevImg.src = src
    range.value = String(Math.round(s * 100))

    function nat() {
      return { w: im.naturalWidth || 1, h: im.naturalHeight || 1 }
    }
    function clamp() {
      var n = nat()
      var maxS = Math.min(1, n.h / n.w)
      s = Math.max(0.05, Math.min(maxS, s))
      var half = s / 2
      var halfY = (s * n.w) / n.h / 2
      cx = Math.max(half, Math.min(1 - half, cx))
      cy = Math.max(halfY, Math.min(1 - halfY, cy))
    }
    function draw() {
      clamp()
      var n = nat()
      var W = im.clientWidth
      var H = im.clientHeight
      var side = s * W
      box.style.width = side + 'px'
      box.style.height = side + 'px'
      box.style.left = im.offsetLeft + cx * W - side / 2 + 'px'
      box.style.top = im.offsetTop + cy * H - side / 2 + 'px'
      var w = 100 / s
      prevImg.style.width = w + '%'
      prevImg.style.left = 50 - cx * w + '%'
      prevImg.style.top = 50 - cy * (n.h / n.w) * w + '%'
      range.value = String(Math.round(s * 100))
    }
    if (im.complete && im.naturalWidth) draw()
    else im.addEventListener('load', draw, { once: true })

    var drag = null
    function toImg(e) {
      var r = im.getBoundingClientRect()
      return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }
    }
    stage.addEventListener('pointerdown', function (e) {
      e.preventDefault()
      var p = toImg(e)
      if (e.target === box) drag = { dx: p.x - cx, dy: p.y - cy }
      else {
        cx = p.x
        cy = p.y
        drag = { dx: 0, dy: 0 }
        draw()
      }
      try {
        stage.setPointerCapture(e.pointerId)
      } catch (er) {}
    })
    stage.addEventListener('pointermove', function (e) {
      if (!drag) return
      var p = toImg(e)
      cx = p.x - drag.dx
      cy = p.y - drag.dy
      draw()
    })
    function end() {
      drag = null
    }
    stage.addEventListener('pointerup', end)
    stage.addEventListener('pointercancel', end)
    stage.addEventListener(
      'wheel',
      function (e) {
        e.preventDefault()
        s *= e.deltaY > 0 ? 1.06 : 1 / 1.06
        draw()
      },
      { passive: false }
    )
    range.addEventListener('input', function () {
      s = Number(range.value) / 100
      draw()
    })
    function onResize() {
      draw()
    }
    window.addEventListener('resize', onResize)
    function close() {
      window.removeEventListener('resize', onResize)
      document.removeEventListener('keydown', onKey, true)
      ov.remove()
    }
    function onKey(e) {
      if (e.key === 'Escape') {
        e.stopPropagation()
        close()
      }
    }
    document.addEventListener('keydown', onKey, true)
    ov.addEventListener('pointerdown', function (e) {
      if (e.target === ov) close()
    })
    ov.querySelector('.fz-cancel').addEventListener('click', close)
    ov.querySelector('.fz-save').addEventListener('click', function () {
      clamp()
      var cid = id || 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
      data.c[cid] = { cx: +cx.toFixed(4), cy: +cy.toFixed(4), s: +s.toFixed(4) }
      var all = gridImgs(g)
      for (var i = 0; i < all.length; i++) data.k[imgKey(all[i])] = cid
      save(data)
      close()
      schedule()
    })
  }

  // ---------- 스타일 ----------
  var css =
    '.fz-bar{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:6px 0 0}' +
    '.fz-bar .fz-hint{opacity:.7}' +
    '.fz-bar .fz-head{display:inline-flex;align-items:center;gap:4px;font-size:12px;cursor:pointer;user-select:none}' +
    '.fz-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(5,6,12,.72);display:flex;align-items:center;justify-content:center;padding:16px}' +
    '.fz-panel{background:var(--bg2,#1b1d2a);color:var(--tx,#eef);border:1px solid var(--line2,#ffffff22);border-radius:12px;padding:16px;max-width:min(760px,100%);max-height:100%;overflow:auto;box-shadow:0 12px 40px #0008}' +
    '.fz-title{font-weight:800;font-size:16px;margin-bottom:4px}' +
    '.fz-desc{font-size:13px;opacity:.8;margin-bottom:12px;line-height:1.5}' +
    '.fz-body{display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap}' +
    '.fz-stage{position:relative;touch-action:none;user-select:none;-webkit-user-select:none;cursor:crosshair;background:#00000040;border-radius:8px;line-height:0}' +
    '.fz-src{display:block;max-width:min(460px,80vw);max-height:56vh;width:auto;height:auto;pointer-events:none}' +
    '.fz-box{position:absolute;border:2px solid var(--accent,#7c9cff);border-radius:6px;box-shadow:0 0 0 9999px rgba(0,0,0,.45);cursor:move;touch-action:none}' +
    '.fz-side{display:flex;flex-direction:column;gap:6px;align-items:center}' +
    '.fz-prev-l{font-size:12px;opacity:.75}' +
    '.fz-prev{position:relative;width:112px;height:112px;overflow:hidden;border-radius:8px;background:#00000040;border:1px solid var(--line2,#ffffff22)}' +
    '.fz-prev img{position:absolute;max-width:none;height:auto}' +
    '.fz-size{display:flex;align-items:center;gap:8px;margin:12px 0 4px;font-size:13px}' +
    '.fz-size input{flex:1}' +
    '.fz-btns{display:flex;justify-content:flex-end;gap:8px;margin-top:10px}'
  function addStyle() {
    var el = document.createElement('style')
    el.id = 'fz-style'
    el.textContent = css
    document.head.appendChild(el)
  }

  function start() {
    addStyle()
    new MutationObserver(schedule).observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['src']
    })
    schedule()
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start)
  else start()
})()
