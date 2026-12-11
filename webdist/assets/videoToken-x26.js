/*
 * 맵 위 영상 오브젝트 (유튜브)
 *
 * 토큰에 video:{ yt, mode, playing, pos, at } 가 있으면 맵 캔버스의 그 토큰 자리 위에 유튜브 영상을 겹쳐 띄운다.
 * - loop(반복 재생): 소리 없이 계속 돈다. 움직이는 배경·장식용.
 * - sync(동기화 재생): GM 이 재생·정지·되감기를 하면 모두에게 같은 장면이 나온다. 소리는 각자 음량.
 * 영상 위를 클릭해도 아래 토큰이 잡히도록 영상 자체는 클릭을 통과시키고, 아래 막대만 누를 수 있다.
 * 유튜브는 서버 주소의 ytv.html 안에서 재생한다(설치판 로컬 주소는 유튜브가 막는다 · 오류 153).
 * ⚠ 웹판(webdist/assets/videoToken-x26.js)과 설치판(out/renderer/assets/videoToken.js)은 같은 파일이다.
 */
;(function () {
  'use strict'
  if (window.__tkVideoToken) return
  window.__tkVideoToken = true

  var VOL_KEY = 'tkbox.videoVol'
  var GLOBAL = '__global__'

  function I() {
    return window.__tkIdx || null
  }
  function base() {
    var idx = I()
    try {
      var s = idx && idx.server ? idx.server() : ''
      if (s) return String(s).replace(/\/+$/, '')
    } catch (e) {}
    return location.origin
  }
  function vol() {
    try {
      var v = Number(localStorage.getItem(VOL_KEY))
      return isFinite(v) && localStorage.getItem(VOL_KEY) !== null ? Math.max(0, Math.min(100, v)) : 60
    } catch (e) {
      return 60
    }
  }
  function setVol(v) {
    try {
      localStorage.setItem(VOL_KEY, String(v))
    } catch (e) {}
  }
  function ytId(u) {
    u = String(u || '').trim()
    if (/^[A-Za-z0-9_-]{11}$/.test(u)) return u
    var m = /(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/.exec(u)
    return m ? m[1] : null
  }
  function fmt(t) {
    t = Math.max(0, Math.floor(t || 0))
    var h = Math.floor(t / 3600)
    var m = Math.floor((t % 3600) / 60)
    var s = t % 60
    return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (s < 10 ? '0' : '') + s
  }
  function isGM() {
    var idx = I()
    var c = idx && idx.conn.getState()
    return !!(c && c.self && c.self.role === 'GM')
  }
  function want(v) {
    // sync 의 지금 위치 — 서버가 찍은 at 기준
    var pos = v.pos || 0
    if (v.playing && v.at) pos += Math.max(0, (Date.now() - v.at) / 1000)
    return pos
  }

  // ---------- 상태 ----------
  var views = {} // tokenId → view
  var layer = null
  var unlocked = false

  function stageEl() {
    var c = document.querySelector('.mapstage canvas')
    return c ? c.parentElement : null
  }
  function ensureLayer(stage) {
    if (layer && layer.parentElement === stage) return layer
    if (layer) layer.remove()
    layer = document.createElement('div')
    layer.className = 'vt-layer'
    stage.appendChild(layer)
    return layer
  }

  function videoTokens() {
    var idx = I()
    if (!idx) return []
    var ms = idx.maps.getState()
    var mp = ms.maps && ms.maps[ms.activeMapId]
    if (!mp) return []
    var out = []
    ;(mp.tokens || []).forEach(function (t) {
      if (t.video && t.video.yt) out.push({ t: t, mapId: ms.activeMapId, grid: mp.grid })
    })
    ;(ms.globalTokens || []).forEach(function (t) {
      if (!t.video || !t.video.yt) return
      if (t.mapIds && t.mapIds.length && t.mapIds.indexOf(ms.activeMapId) < 0) return
      out.push({ t: t, mapId: GLOBAL, grid: mp.grid })
    })
    return out
  }

  function send(v, m) {
    if (!v.ready || !v.frame.contentWindow) return
    try {
      v.frame.contentWindow.postMessage(Object.assign({ __ytv: 1 }, m), '*')
    } catch (e) {}
  }

  function loadMsg(v) {
    var vd = v.video
    if (vd.mode === 'sync') return { type: 'load', id: vd.yt, start: want(vd), playing: !!vd.playing, muted: !unlocked && v.forceMute, loop: false, volume: vol() }
    return { type: 'load', id: vd.yt, start: 0, playing: true, muted: true, loop: true, volume: 0 }
  }

  function makeView(id) {
    var v = { id: id, ready: false, video: null, sig: '', t: 0, dur: 0, state: -1, stuckSince: 0, forceMute: false }
    var wrap = document.createElement('div')
    wrap.className = 'vt-wrap'
    var frame = document.createElement('iframe')
    frame.className = 'vt-frame'
    frame.setAttribute('allow', 'autoplay; encrypted-media')
    frame.setAttribute('title', '영상')
    frame.setAttribute('tabindex', '-1')
    frame.src = base() + '/ytv.html#k=' + encodeURIComponent(id)
    var bar = document.createElement('div')
    bar.className = 'vt-bar'
    bar.innerHTML =
      '<button type="button" class="vt-btn vt-play" title="재생 / 정지 (모두에게)">▶</button>' +
      '<input type="range" class="vt-seek" min="0" max="1000" value="0" aria-label="재생 위치">' +
      '<span class="vt-time">0:00</span>' +
      '<button type="button" class="vt-btn vt-snd" title="소리 켜기" style="display:none">소리 켜기</button>' +
      '<input type="range" class="vt-vol" min="0" max="100" aria-label="내 음량" title="내 음량 (나에게만)">' +
      '<button type="button" class="vt-btn vt-edit" title="영상 바꾸기">✎</button>'
    var chip = document.createElement('button')
    chip.type = 'button'
    chip.className = 'vt-btn vt-chip'
    chip.title = '영상 바꾸기'
    chip.textContent = '✎'
    var err = document.createElement('div')
    err.className = 'vt-err'
    wrap.appendChild(frame)
    wrap.appendChild(bar)
    wrap.appendChild(chip)
    wrap.appendChild(err)
    v.wrap = wrap
    v.frame = frame
    v.bar = bar
    v.chip = chip
    v.err = err
    bar.addEventListener('pointerdown', function (e) {
      e.stopPropagation()
    })
    chip.addEventListener('pointerdown', function (e) {
      e.stopPropagation()
    })
    var volEl = bar.querySelector('.vt-vol')
    volEl.value = String(vol())
    volEl.addEventListener('input', function () {
      setVol(Number(volEl.value))
      Object.keys(views).forEach(function (k) {
        if (views[k].video && views[k].video.mode === 'sync') send(views[k], { type: 'volume', v: Number(volEl.value) })
      })
    })
    bar.querySelector('.vt-play').addEventListener('click', function () {
      if (!isGM() || !v.video) return
      var playing = !v.video.playing
      push(v, { playing: playing, pos: playing ? (v.video.playing ? want(v.video) : v.video.pos || 0) : want(v.video) })
    })
    var seek = bar.querySelector('.vt-seek')
    seek.addEventListener('change', function () {
      if (!isGM() || !v.video || !v.dur) return
      push(v, { playing: !!v.video.playing, pos: (Number(seek.value) / 1000) * v.dur })
    })
    seek.addEventListener('input', function () {
      v.seeking = true
    })
    seek.addEventListener('change', function () {
      v.seeking = false
    })
    bar.querySelector('.vt-snd').addEventListener('click', unlock)
    bar.querySelector('.vt-edit').addEventListener('click', function () {
      editDialog(v)
    })
    chip.addEventListener('click', function () {
      editDialog(v)
    })
    return v
  }

  function tokenOf(v) {
    var list = videoTokens()
    for (var i = 0; i < list.length; i++) if (list[i].t.id === v.id) return list[i]
    return null
  }
  function push(v, patch) {
    var idx = I()
    var e = tokenOf(v)
    if (!idx || !e) return
    var nv = Object.assign({}, e.t.video, patch)
    delete nv.at
    var req = { id: e.t.id, x: e.t.x, y: e.t.y, video: nv }
    idx.maps.getState().place(req, e.mapId === GLOBAL ? undefined : e.mapId)
  }

  function onVideoChange(v, nv) {
    var old = v.video
    v.video = nv
    if (!v.ready) return
    if (!old || old.yt !== nv.yt || old.mode !== nv.mode) {
      send(v, loadMsg(v))
      return
    }
    if (nv.mode === 'sync') send(v, { type: nv.playing ? 'play' : 'pause', t: want(nv) })
  }

  function unlock() {
    unlocked = true
    Object.keys(views).forEach(function (k) {
      var v = views[k]
      if (v.video && v.video.mode === 'sync') {
        v.forceMute = false
        send(v, { type: 'mute', on: false })
        send(v, { type: 'volume', v: vol() })
      }
    })
  }

  window.addEventListener('message', function (e) {
    var m = e.data
    if (!m || !m.__ytvh) return
    var v = views[m.key]
    if (!v || e.source !== v.frame.contentWindow) return
    if (m.type === 'ready') {
      v.ready = true
      if (v.video) send(v, loadMsg(v))
    } else if (m.type === 'error') {
      v.err.textContent =
        m.err === 101 || m.err === 150
          ? '이 영상은 다른 곳에서 재생하도록 허락되지 않았어요'
          : m.err === 100
            ? '영상을 찾을 수 없어요 (삭제·비공개)'
            : '영상을 재생할 수 없어요 (코드 ' + m.err + ')'
      v.err.style.display = 'flex'
    } else if (m.type === 'tick') {
      v.t = m.t || 0
      v.dur = m.dur || 0
      v.state = m.state
      var vd = v.video
      if (!vd) return
      if (vd.mode === 'loop') {
        if (m.state !== 1 && m.state !== 3) send(v, { type: 'play' })
        return
      }
      var target = want(vd)
      if (vd.playing) {
        if (m.state === 1 && Math.abs(v.t - target) > 2.5 && (!v.dur || target < v.dur)) send(v, { type: 'seek', t: target })
        if (m.state !== 1 && m.state !== 3) {
          // 자동 재생이 막혔으면 소리 없이라도 틀고 '소리 켜기'를 보인다
          if (!v.stuckSince) v.stuckSince = Date.now()
          else if (Date.now() - v.stuckSince > 2500 && !v.forceMute && !unlocked) {
            v.forceMute = true
            send(v, { type: 'mute', on: true })
            send(v, { type: 'play', t: target })
          } else send(v, { type: 'play', t: target })
        } else v.stuckSince = 0
      } else if (m.state === 1) send(v, { type: 'pause', t: target })
      paintBar(v)
    }
  })
  document.addEventListener(
    'pointerdown',
    function () {
      if (!unlocked && Object.keys(views).some(function (k) {
        return views[k].forceMute
      }))
        unlock()
    },
    true
  )

  function paintBar(v) {
    var vd = v.video
    if (!vd) return
    var sync = vd.mode === 'sync'
    var gm = isGM()
    v.bar.style.display = sync ? 'flex' : 'none'
    v.chip.style.display = !sync && gm ? 'block' : 'none'
    var play = v.bar.querySelector('.vt-play')
    play.style.display = gm ? '' : 'none'
    play.textContent = vd.playing ? '❚❚' : '▶'
    var seek = v.bar.querySelector('.vt-seek')
    seek.disabled = !gm
    if (!v.seeking && v.dur) seek.value = String(Math.round((Math.min(v.dur, want(vd)) / v.dur) * 1000))
    v.bar.querySelector('.vt-time').textContent = fmt(Math.min(v.dur || 1e9, want(vd))) + (v.dur ? ' / ' + fmt(v.dur) : '')
    v.bar.querySelector('.vt-snd').style.display = v.forceMute && !unlocked ? '' : 'none'
    v.bar.querySelector('.vt-edit').style.display = gm ? '' : 'none'
  }

  // ---------- 매 프레임 위치 맞추기 ----------
  function frame() {
    requestAnimationFrame(frame)
    var idx = I()
    var stage = stageEl()
    var list = idx && stage ? videoTokens() : []
    var seen = {}
    if (!list.length && !Object.keys(views).length) return
    var vref = window.__tkMapView && window.__tkMapView.current
    var showMap = stage && stage.offsetParent !== null && vref
    if (stage) ensureLayer(stage)
    var cv = stage && stage.querySelector('canvas')
    var ox = cv ? cv.offsetLeft : 0
    var oy = cv ? cv.offsetTop : 0
    list.forEach(function (e) {
      var t = e.t
      seen[t.id] = true
      var v = views[t.id]
      if (!v) {
        v = views[t.id] = makeView(t.id)
        layer.appendChild(v.wrap)
      } else if (v.wrap.parentElement !== layer) layer.appendChild(v.wrap)
      var sig = JSON.stringify(t.video)
      if (sig !== v.sig) {
        v.sig = sig
        v.err.style.display = 'none'
        onVideoChange(v, t.video)
        paintBar(v)
      }
      if (!showMap) {
        v.wrap.style.display = 'none'
        return
      }
      var g = (e.grid && e.grid.size) || 64
      var wc = t.w && t.h ? t.w : t.size || 1
      var hc = t.w && t.h ? t.h : t.size || 1
      var s = vref.scale || 1
      var w = wc * g * s
      var h = hc * g * s
      var cx = ox + t.x * s + vref.x
      var cy = oy + t.y * s + vref.y
      var st = v.wrap.style
      st.display = 'block'
      st.width = w + 'px'
      st.height = h + 'px'
      st.left = cx - w / 2 + 'px'
      st.top = cy - h / 2 + 'px'
      st.transform = t.rotation ? 'rotate(' + t.rotation + 'deg)' : ''
      v.wrap.classList.toggle('vt-small', h < 90)
    })
    Object.keys(views).forEach(function (k) {
      if (!seen[k]) {
        views[k].wrap.remove()
        delete views[k]
      }
    })
  }

  // ---------- 추가·편집 창 ----------
  function dialog(title, init, onOk, onDelete) {
    var ov = document.createElement('div')
    ov.className = 'vt-ov'
    ov.innerHTML =
      '<div class="vt-panel" role="dialog" aria-label="' + title + '">' +
      '<div class="vt-title"></div>' +
      '<label class="vt-field">유튜브 링크<input class="input vt-url" placeholder="https://www.youtube.com/watch?v=..."></label>' +
      '<div class="vt-modes">' +
      '<label><input type="radio" name="vtmode" value="sync"> <b>동기화 재생</b><span>GM이 재생·정지·되감기를 하면 모두에게 같은 장면이 나와요. 소리 있음(각자 음량).</span></label>' +
      '<label><input type="radio" name="vtmode" value="loop"> <b>반복 재생</b><span>소리 없이 계속 돌아가요. 움직이는 배경·장식용.</span></label>' +
      '</div>' +
      '<div class="vt-msg"></div>' +
      '<div class="vt-btns"><button type="button" class="btn vt-del" style="margin-right:auto;display:none">영상 해제</button><button type="button" class="btn vt-cancel">취소</button><button type="button" class="btn pri vt-ok">확인</button></div>' +
      '</div>'
    ov.querySelector('.vt-title').textContent = title
    var url = ov.querySelector('.vt-url')
    url.value = init.yt ? 'https://youtu.be/' + init.yt : ''
    ov.querySelector('input[value="' + (init.mode || 'sync') + '"]').checked = true
    function close() {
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
    ov.querySelector('.vt-cancel').addEventListener('click', close)
    if (onDelete) {
      var del = ov.querySelector('.vt-del')
      del.style.display = ''
      del.addEventListener('click', function () {
        close()
        onDelete()
      })
    }
    ov.querySelector('.vt-ok').addEventListener('click', function () {
      var id = ytId(url.value)
      if (!id) {
        ov.querySelector('.vt-msg').textContent = '유튜브 주소(또는 영상 id)를 알아볼 수 없어요.'
        return
      }
      var mode = ov.querySelector('input[name="vtmode"]:checked').value
      close()
      onOk(id, mode)
    })
    document.body.appendChild(ov)
    setTimeout(function () {
      url.focus()
    }, 0)
  }

  function editDialog(v) {
    if (!isGM() || !v.video) return
    dialog('영상 바꾸기', v.video, function (id, mode) {
      push(v, { yt: id, mode: mode, playing: false, pos: 0 })
    }, function () {
      var idx = I()
      var e = tokenOf(v)
      if (idx && e) idx.maps.getState().place({ id: e.t.id, x: e.t.x, y: e.t.y, video: null }, e.mapId === GLOBAL ? undefined : e.mapId)
    })
  }

  function addVideo() {
    var idx = I()
    if (!idx || !isGM()) return
    dialog('영상 추가', { mode: 'sync' }, function (id, mode) {
      var ms = idx.maps.getState()
      var mp = ms.maps[ms.activeMapId]
      var g = (mp && mp.grid && mp.grid.size) || 64
      var vref = window.__tkMapView && window.__tkMapView.current
      var cv = document.querySelector('.mapstage canvas')
      var x = 0
      var y = 0
      if (vref && cv) {
        x = (cv.clientWidth / 2 - vref.x) / (vref.scale || 1)
        y = (cv.clientHeight / 2 - vref.y) / (vref.scale || 1)
      }
      // 16:9 · 가로 8칸(화면이 작으면 줄인다)
      var wc = 8
      if (cv && vref) wc = Math.max(2, Math.min(8, Math.floor((cv.clientWidth * 0.6) / (g * (vref.scale || 1)))))
      var hc = Math.round(wc * 9 / 16 * 4) / 4
      ms.place({
        x: Math.round(x),
        y: Math.round(y),
        size: wc,
        w: wc,
        h: hc,
        layer: 'bg',
        label: '영상',
        hideName: true,
        image: 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg',
        video: { yt: id, mode: mode, playing: false, pos: 0 }
      })
    })
  }
  window.__tkAddVideo = addVideo

  // 왼쪽 도구 막대에 '영상 추가' 버튼(GM)
  function ensureButton() {
    var ref = document.querySelector('button[title^="라이브러리 이미지를 레이어로"]') || document.querySelector('button[title^="토큰 추가"]')
    var have = document.querySelector('.vt-add')
    if (!ref || !isGM()) {
      if (have) have.remove()
      return
    }
    if (have && have.parentElement === ref.parentElement) return
    if (have) have.remove()
    var b = document.createElement('button')
    b.type = 'button'
    b.className = ref.className.replace(/\b(on|active)\b/g, '') + ' vt-add'
    b.title = '영상 추가 (유튜브 링크를 맵 위에 띄우기)'
    b.setAttribute('aria-label', '영상 추가')
    b.innerHTML =
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2"></rect><path d="M16 10l5-3v10l-5-3z"></path></svg>'
    b.addEventListener('click', addVideo)
    ref.parentElement.insertBefore(b, ref.nextSibling)
  }

  var css =
    '.vt-layer{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:1}' +
    '.vt-wrap{position:absolute;display:none;background:#000;border-radius:4px;overflow:hidden;transform-origin:50% 50%}' +
    '.vt-frame{position:absolute;inset:0;width:100%;height:100%;border:0;pointer-events:none}' +
    '.vt-bar{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:6px;padding:4px 6px;background:rgba(0,0,0,.62);pointer-events:auto;font-size:11px;color:#eee}' +
    '.vt-small .vt-bar{padding:2px 4px;gap:4px}.vt-small .vt-vol,.vt-small .vt-time{display:none}' +
    '.vt-btn{border:0;background:rgba(255,255,255,.14);color:#fff;border-radius:5px;min-width:24px;height:22px;padding:0 6px;font-size:11px;cursor:pointer}' +
    '.vt-btn:hover{background:rgba(255,255,255,.26)}' +
    '.vt-seek{flex:1;min-width:30px}.vt-vol{width:56px}.vt-time{white-space:nowrap;opacity:.85}' +
    '.vt-chip{position:absolute;right:4px;top:4px;pointer-events:auto;display:none}' +
    '.vt-err{position:absolute;inset:0;display:none;align-items:center;justify-content:center;text-align:center;padding:8px;background:rgba(0,0,0,.8);color:#ffd2d2;font-size:12px}' +
    '.vt-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(5,6,12,.62);display:flex;align-items:center;justify-content:center;padding:16px}' +
    '.vt-panel{background:var(--bg2,#1b1d2a);color:var(--tx,#eef);border:1px solid var(--line2,#ffffff22);border-radius:12px;padding:18px;width:min(440px,100%);box-shadow:0 12px 40px #0008;display:flex;flex-direction:column;gap:10px}' +
    '.vt-title{font-weight:800;font-size:16px}' +
    '.vt-field{display:flex;flex-direction:column;gap:6px;font-size:13px}.vt-field input{width:100%;box-sizing:border-box}' +
    '.vt-modes{display:flex;flex-direction:column;gap:8px}.vt-modes label{display:grid;grid-template-columns:auto 1fr;column-gap:6px;font-size:13px;cursor:pointer}' +
    '.vt-modes span{grid-column:2;font-size:12px;opacity:.75}' +
    '.vt-msg{font-size:12px;color:#ff9c9c;min-height:1em}' +
    '.vt-btns{display:flex;justify-content:flex-end;gap:8px}'

  function start() {
    var el = document.createElement('style')
    el.id = 'vt-style'
    el.textContent = css
    document.head.appendChild(el)
    new MutationObserver(ensureButton).observe(document.body, { childList: true, subtree: true })
    ensureButton()
    requestAnimationFrame(frame)
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start)
  else start()
})()
