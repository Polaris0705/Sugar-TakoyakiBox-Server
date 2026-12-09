// 맵 위 영상 오브젝트용 유튜브 플레이어 제어(ytv.html 짝).
// 부모 → { __ytv:1, type:'load'|'play'|'pause'|'seek'|'volume'|'mute', ... }
// 부모 ← { __ytvh:1, key, type:'ready'|'tick'|'error', t, dur, state, muted, err }
;(function () {
  var key = (location.hash.match(/k=([^&]+)/) || [])[1] || ''
  var player = null
  var ready = false
  var pending = null
  function post(m) {
    try {
      parent.postMessage(Object.assign({ __ytvh: 1, key: decodeURIComponent(key) }, m), '*')
    } catch (e) {}
  }
  function apply(m) {
    if (!player || !ready) {
      if (m.type === 'load') pending = m
      return
    }
    try {
      if (m.type === 'load') {
        player.__loop = !!m.loop
        if (m.muted) player.mute()
        else player.unMute()
        if (typeof m.volume === 'number') player.setVolume(Math.max(0, Math.min(100, m.volume)))
        var start = Math.max(0, m.start || 0)
        if (player.__id !== m.id) {
          player.__id = m.id
          if (m.playing) player.loadVideoById({ videoId: m.id, startSeconds: start })
          else player.cueVideoById({ videoId: m.id, startSeconds: start })
        } else {
          player.seekTo(start, true)
          if (m.playing) player.playVideo()
          else player.pauseVideo()
        }
      } else if (m.type === 'play') {
        if (typeof m.t === 'number') player.seekTo(m.t, true)
        player.playVideo()
      } else if (m.type === 'pause') {
        if (typeof m.t === 'number') player.seekTo(m.t, true)
        player.pauseVideo()
      } else if (m.type === 'seek') {
        player.seekTo(Math.max(0, m.t || 0), true)
      } else if (m.type === 'volume') {
        player.setVolume(Math.max(0, Math.min(100, m.v | 0)))
      } else if (m.type === 'mute') {
        if (m.on) player.mute()
        else player.unMute()
      }
    } catch (e) {}
  }
  window.addEventListener('message', function (e) {
    var m = e.data
    if (m && m.__ytv) apply(m)
  })
  window.onYouTubeIframeAPIReady = function () {
    player = new YT.Player('p', {
      width: '100%',
      height: '100%',
      playerVars: { controls: 0, disablekb: 1, modestbranding: 1, rel: 0, playsinline: 1, iv_load_policy: 3, fs: 0 },
      events: {
        onReady: function () {
          ready = true
          post({ type: 'ready' })
          if (pending) {
            var p = pending
            pending = null
            apply(p)
          }
        },
        onStateChange: function (ev) {
          // 반복 재생: 끝나면 처음부터
          if (ev.data === 0 && player.__loop) {
            try {
              player.seekTo(0, true)
              player.playVideo()
            } catch (e) {}
          }
        },
        onError: function (ev) {
          post({ type: 'error', err: ev.data })
        }
      }
    })
  }
  setInterval(function () {
    if (!player || !ready) return
    try {
      post({ type: 'tick', t: player.getCurrentTime(), dur: player.getDuration(), state: player.getPlayerState(), muted: player.isMuted() })
    } catch (e) {}
  }, 1000)
  var s = document.createElement('script')
  s.src = 'https://www.youtube.com/iframe_api'
  document.head.appendChild(s)
})()
