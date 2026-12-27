/*
 * 코코포리아식 화면 배치 (cocoLayout)
 *
 * 기능은 그대로 두고 '어디에 있는지'만 코코포리아에 익숙한 배치로 바꾼다.
 * - 왼쪽 도구 막대(.rail)와 접힌 '맵 도구' 줄을 숨기고, 위쪽 메뉴 줄에 이름 붙은 버튼(캐릭터·스크린·마커·장면·
 *   컷인·BGM·영상·그리기·덱·맵 도구)을 둔다. 각 버튼은 숨긴 원래 버튼을 그대로 눌러 준다(동작·권한 동일).
 * - 왼쪽 위 ☰ 방 메뉴: 화면 배치 초기화·두상 카드·참가자 오브젝트·채팅 꾸미기·북마크·선택지·스냅·화면 배치 전환.
 * - 맵 왼쪽 위 캐릭터 상태(HP·MP·SAN), 오른쪽 아래 확대/축소/전체 보기.
 * - 맵 우클릭 메뉴(원래 있던 것)에 영상·텍스트·그리기 도구·맵세트·맵 도구 항목을 덧붙인다.
 * - 채팅 입력 아래 '표정' 버튼(= @ 표정 선택창).
 * '예전 화면'으로 돌리기: 설정 › 테마 › 화면 배치, 또는 ☰ 메뉴. (내 기기에만 저장)
 */
;(function () {
  if (window.__tkCoco) return
  window.__tkCoco = true
  var KEY = 'tk-layout'

  function isClassic() {
    try { return localStorage.getItem(KEY) === 'classic' } catch (e) { return false }
  }
  function setClassic(v) {
    try { localStorage.setItem(KEY, v ? 'classic' : 'coco') } catch (e) {}
    apply()
  }
  window.__tkSetLayout = function (mode) { setClassic(mode === 'classic') }

  var css = [
    'body.tk-coco .app{grid-template-columns:0 1fr var(--chat-w,346px)!important}',
    'body.tk-coco .app>.rail{visibility:hidden!important;width:0!important;min-width:0!important;padding:0!important;border:0!important;overflow:hidden!important}',
    'body.tk-coco:not(.tk-mt-open) .mapwrap>.map-tools{display:none!important}',
    'body.tk-coco .tk-dup{display:none!important}',
    'body.tk-coco .topbar>*{flex-shrink:0}',
    'body.tk-coco .topbar>.rn{flex-shrink:1;min-width:0;overflow:hidden}',
    'body.tk-coco .topbar>.rn .material-symbols-outlined{display:none}',
    'body.tk-coco .topbar .vn-overlay-toggle{font-size:0!important;padding:0 9px!important}',
    'body.tk-coco .topbar .vn-overlay-toggle .material-symbols-outlined{font-size:20px!important}',
    // 위쪽 메뉴 줄
    '.tk-nav{display:none;align-items:stretch;gap:1px;margin-left:auto;margin-right:4px}',
    'body.tk-coco .tk-nav{display:flex}',
    '.tk-nb{min-width:46px;height:46px;padding:0 3px;border:0;border-radius:8px;background:transparent;color:var(--tx,#e8e8ee);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:10.5px;line-height:1;cursor:pointer;white-space:nowrap}',
    '.tk-nb:hover{background:color-mix(in srgb,var(--accent,#8ea2ff) 16%,transparent)}',
    '.tk-nb.on{background:color-mix(in srgb,var(--accent,#8ea2ff) 24%,transparent);color:#fff}',
    '.tk-nb .material-symbols-outlined{font-size:21px!important}',
    '.tk-burger{display:none;width:40px;height:40px;border:0;border-radius:8px;background:transparent;color:var(--tx,#e8e8ee);cursor:pointer;align-items:center;justify-content:center;flex:none}',
    'body.tk-coco .tk-burger{display:inline-flex}',
    '.tk-burger:hover{background:color-mix(in srgb,var(--accent,#8ea2ff) 16%,transparent)}',
    // 메뉴(☰, 그리기, 우클릭 덧붙임)
    '.tk-menu{position:fixed;z-index:9500;min-width:220px;padding:6px;border-radius:10px;background:var(--bg2,#1a1b22);border:1px solid var(--line2,#343645);box-shadow:0 12px 32px rgba(0,0,0,.5);display:flex;flex-direction:column;gap:1px;color:var(--tx,#e8e8ee)}',
    '.tk-mi{display:flex;align-items:center;gap:9px;height:34px;padding:0 10px;border:0;border-radius:6px;background:transparent;color:inherit;font:inherit;font-size:13px;text-align:left;cursor:pointer;white-space:nowrap}',
    '.tk-mi:hover{background:color-mix(in srgb,var(--accent,#8ea2ff) 16%,transparent)}',
    '.tk-mi .material-symbols-outlined{font-size:18px!important;opacity:.9}',
    '.tk-mi .tk-chk{margin-left:auto;color:var(--accent,#8ea2ff);font-weight:800}',
    '.tk-msep{height:1px;margin:4px 2px;background:var(--line,#2e2e3a)}',
    '.tk-mh{padding:4px 10px 2px;font-size:11px;color:var(--tx3,#8b93a7)}',
    // 맵 위 떠 있는 것들
    '.tk-status{position:absolute;left:10px;top:10px;z-index:6;width:200px;display:none;flex-direction:column;gap:5px;pointer-events:auto}',
    'body.tk-coco:not(.tk-mt-open) .tk-status{display:flex}',
    '.tk-st-h{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--tx3,#9a9aa6);padding:0 4px;cursor:pointer;user-select:none}',
    '.tk-st{display:flex;gap:8px;align-items:center;padding:5px 8px;border-radius:10px;background:color-mix(in srgb,var(--bg2,#15151a) 90%,transparent);border:1px solid var(--line,#2a2a32)}',
    '.tk-st-a{width:32px;height:32px;flex:none;border-radius:50%;background:#555 center/cover no-repeat;display:grid;place-items:center;font-weight:800;font-size:12px;color:#fff}',
    '.tk-st-b{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}',
    '.tk-st-n{font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.tk-st-r{display:flex;align-items:center;gap:4px;font-size:10px;color:var(--tx2,#b5b5c0)}',
    '.tk-st-r i{flex:1;height:5px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden;position:relative}',
    '.tk-st-r i b{position:absolute;left:0;top:0;bottom:0;border-radius:3px}',
    '.tk-st-r em{font-style:normal;min-width:34px;text-align:right;font-variant-numeric:tabular-nums}',
    '.tk-zoom{position:absolute;right:10px;bottom:10px;z-index:6;display:none;flex-direction:column;gap:6px}',
    'body.tk-coco .tk-zoom{display:flex}',
    'body.tk-vn .tk-zoom,body.tk-vn .tk-hint,body.tk-vn .tk-draw,body.tk-vn .tk-status{display:none!important}',
    '.tk-zb{width:40px;height:40px;border-radius:8px;border:1px solid var(--line2,#2e2e36);background:color-mix(in srgb,var(--bg2,#15151a) 92%,transparent);color:var(--tx,#e8e8ee);display:grid;place-items:center;cursor:pointer;font-size:18px}',
    '.tk-zb:hover{border-color:var(--accent,#8ea2ff)}',
    '.tk-hint{position:absolute;right:10px;top:10px;z-index:6;display:none;align-items:center;gap:6px;padding:6px 6px 6px 10px;border-radius:8px;background:color-mix(in srgb,var(--bg2,#15151a) 90%,transparent);border:1px solid var(--line,#2a2a32);font-size:11px;color:var(--tx2,#b5b5c0)}',
    'body.tk-coco:not(.tk-mt-open):not(.tk-hint-off) .tk-hint{display:flex}',
    '.tk-hint b{color:var(--tx,#e8e8ee)}',
    '.tk-hint button{width:22px;height:22px;border:0;border-radius:5px;background:transparent;color:inherit;cursor:pointer}',
    '.tk-draw{position:absolute;left:50%;top:10px;transform:translateX(-50%);z-index:7;display:none;gap:2px;padding:4px;border-radius:10px;background:color-mix(in srgb,var(--bg2,#15151a) 94%,transparent);border:1px solid var(--line2,#343645);box-shadow:0 8px 24px rgba(0,0,0,.4)}',
    'body.tk-coco.tk-draw-on .tk-draw{display:flex}',
    '.tk-draw .tk-nb{min-width:52px;height:44px}',
    '.tk-chat-btn{display:inline-flex;align-items:center;gap:2px;white-space:nowrap}',
    '.tk-chat-btn.on{color:var(--accent,#8ea2ff)!important;border-color:var(--accent,#8ea2ff)!important}',
    '.tk-chat-btn .material-symbols-outlined{font-size:16px!important}',
    // 설정 › 화면 배치
    '.tk-set{margin:8px 0 4px;display:flex;gap:10px;flex-wrap:wrap}',
    '.tk-set label{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:10px;border:1px solid var(--line2,#343645);cursor:pointer;font-size:13px}',
    '.tk-set label.on{border-color:var(--accent,#8ea2ff);box-shadow:0 0 0 1px var(--accent,#8ea2ff)}'
  ].join('\n')

  function icon(name) {
    var s = document.createElement('span')
    s.className = 'material-symbols-outlined'
    s.setAttribute('aria-hidden', 'true')
    s.style.cssText = 'font-size:20px;line-height:1;vertical-align:middle'
    s.textContent = name
    return s
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag)
    if (cls) e.className = cls
    if (text != null) e.textContent = text
    return e
  }

  // ── 원래 버튼 찾기 ──
  function byTitle(prefix, scope) {
    var bs = (scope || document).querySelectorAll('button[title], label[title]')
    for (var i = 0; i < bs.length; i++) if ((bs[i].getAttribute('title') || '').indexOf(prefix) === 0 && !mine(bs[i])) return bs[i]
    return null
  }
  function byText(text, scope) {
    var bs = (scope || document).querySelectorAll('button')
    for (var i = 0; i < bs.length; i++) {
      var t = (bs[i].innerText || '').replace(/\s+/g, ' ')
      if (t.indexOf(text) >= 0 && !mine(bs[i])) return bs[i]
    }
    return null
  }
  function lockChip() {
    var cs = document.querySelectorAll('.topbar .parts .chip')
    for (var i = 0; i < cs.length; i++) if (/lock/.test(cs[i].innerText)) return cs[i]
    return null
  }
  function mine(e) { return !!(e.closest && e.closest('.tk-nav, .tk-draw, .tk-menu, .tk-zoom, .tk-burger, .tk-status')) }
  function rail() { return document.querySelector('.app > .rail') }
  function press(b) { if (b) { b.click(); return true } return false }

  function mtToggle() { return byTitle('맵 도구 (') || byTitle('맵 도구 접기') }
  function openMapTools(then) {
    var t = byTitle('맵 도구 (')
    if (t) t.click()
    if (then) setTimeout(then, 60)
  }
  function inMapTools(text) {
    openMapTools(function () {
      var mt = document.querySelector('.mapwrap > .map-tools')
      press(byText(text, mt || document))
    })
  }

  var NAV = [
    { k: 'char', label: '캐릭터', icon: 'recent_actors', find: function () { return byTitle('캐릭터 관리') } },
    { k: 'screen', label: '스크린', icon: 'layers', title: '스크린 패널(레이어) 목록', find: function () { return byTitle('레이어 목록 창', rail()) } },
    { k: 'marker', label: '마커', icon: 'add_circle', title: '마커(토큰) 추가', find: function () { return byTitle('토큰 추가', rail()) } },
    { k: 'scene', label: '장면', icon: 'map', title: '장면(맵세트) 목록', find: function () { return byTitle('맵세트 목록 창', rail()) } },
    { k: 'cut', label: '컷인', icon: 'movie', title: '컷인(비주얼 카드) — 맵 도구 안의 비주얼 카드', find: function () { return mtToggle() && (byTitle('이미지·음향 카드') || byTitle('맵 도구 (')) }, run: function () { inMapTools('비주얼 카드') } },
    { k: 'bgm', label: 'BGM', icon: 'library_music', find: function () { return byTitle('BGM 관리') } },
    { k: 'video', label: '영상', icon: 'smart_display', title: '유튜브 영상을 맵에 띄우기', find: function () { var r = rail(); return r && r.querySelector('.vt-add') } },
    { k: 'draw', label: '그리기', icon: 'draw', title: '그리기 도구 모음 열기/닫기', find: function () { return byTitle('그리기 (', rail()) }, run: function () { document.body.classList.toggle('tk-draw-on'); syncDraw() } },
    { k: 'deck', label: '덱', icon: 'style', find: function () { return byTitle('덱 (', rail()) } },
    { k: 'mt', label: '맵 도구', icon: 'tune', title: '맵세트·무대·바탕·레이어·그리드·저장 (맵 도구)', find: function () { return mtToggle() } }
  ]

  var DRAW = [
    { label: '선택', icon: 'near_me', t: '선택 / 조정' },
    { label: '이동', icon: 'pan_tool', t: '화면 이동' },
    { label: '펜', icon: 'draw', t: '그리기 (' },
    { label: '텍스트', icon: 'text_fields', t: '텍스트 (' },
    { label: '색', icon: 'palette', t: '그리기 색' },
    { label: '지우개', icon: 'ink_eraser', t: '지우개 (' },
    { label: '전체 지움', icon: 'delete_sweep', t: '드로잉·텍스트 전체 지우기' },
    { label: '핑', icon: 'my_location', t: '핑 (' },
    { label: '닫기', icon: 'close', close: true }
  ]

  function menuItem(iconName, label, onClick, checked) {
    var b = el('button', 'tk-mi')
    b.type = 'button'
    b.appendChild(icon(iconName))
    b.appendChild(el('span', null, label))
    if (checked) b.appendChild(el('span', 'tk-chk', '✓'))
    b.addEventListener('click', function (e) { e.stopPropagation(); closeMenus(); onClick() })
    return b
  }
  var openMenu = null
  function closeMenus() { if (openMenu) { openMenu.remove(); openMenu = null } }
  function showMenu(m, x, y) {
    closeMenus()
    document.body.appendChild(m)
    var w = m.offsetWidth, h = m.offsetHeight
    m.style.left = Math.max(6, Math.min(x, innerWidth - w - 6)) + 'px'
    m.style.top = Math.max(6, Math.min(y, innerHeight - h - 6)) + 'px'
    openMenu = m
  }

  function burgerMenu(btn) {
    var m = el('div', 'tk-menu')
    m.setAttribute('role', 'menu')
    var add = function (t, ic, lb) { var b = byTitle(t); if (b) m.appendChild(menuItem(ic, lb, function () { b.click() }, b.classList.contains('on'))) }
    var lk = lockChip()
    if (lk) m.appendChild(menuItem(/잠김|잠금 중/.test(lk.innerText) ? 'lock' : 'lock_open', /잠김|잠금 중/.test(lk.innerText) ? '방 잠금 풀기 (지금: 잠김)' : '방 잠그기 (새로 못 들어옴)', function () { lk.click() }))
    var po = byText('참가자 오브젝트')
    if (po) m.appendChild(menuItem('add_reaction', '참가자 오브젝트 허용', function () { po.click() }, po.classList.contains('on')))
    add('접속자 두상 카드', 'person_pin', '접속자 두상 카드 숨기기/보이기')
    add('화면 배치를 처음', 'settings_backup_restore', '창 배치 처음으로')
    m.appendChild(el('div', 'tk-msep'))
    var r = rail()
    var add2 = function (t, ic, lb) { var b = byTitle(t, r); if (b) m.appendChild(menuItem(ic, lb, function () { b.click() }, b.classList.contains('on'))) }
    add2('스냅 정렬', 'grid_on', '칸에 맞춰 움직이기(스냅)')
    add2('선택지 만들기', 'quiz', '선택지 만들기')
    add2('채팅 꾸미기', 'palette', '채팅 꾸미기')
    add2('꾸미기 북마크', 'bookmarks', '꾸미기 북마크')
    m.appendChild(el('div', 'tk-msep'))
    m.appendChild(el('div', 'tk-mh', '화면 배치 (내 기기에만)'))
    m.appendChild(menuItem('view_quilt', '코코포리아식', function () { setClassic(false) }, !isClassic()))
    m.appendChild(menuItem('view_sidebar', '예전 화면', function () { setClassic(true) }, isClassic()))
    var r2 = btn.getBoundingClientRect()
    showMenu(m, r2.left, r2.bottom + 4)
  }

  // ── 위쪽 메뉴 줄 ──
  function ensureTop() {
    var tb = document.querySelector('.topbar')
    if (!tb) return
    if (!tb.querySelector('.tk-burger')) {
      var bg = el('button', 'tk-burger')
      bg.type = 'button'
      bg.title = '방 메뉴'
      bg.setAttribute('aria-label', '방 메뉴')
      bg.appendChild(icon('menu'))
      bg.addEventListener('click', function (e) { e.stopPropagation(); if (openMenu) closeMenus(); else burgerMenu(bg) })
      tb.insertBefore(bg, tb.firstChild)
    }
    var nav = tb.querySelector('.tk-nav')
    if (!nav) {
      nav = el('nav', 'tk-nav')
      nav.setAttribute('aria-label', '방 도구')
      NAV.forEach(function (n) {
        var b = el('button', 'tk-nb')
        b.type = 'button'
        b.dataset.k = n.k
        b.title = n.title || n.label
        b.appendChild(icon(n.icon))
        b.appendChild(el('span', null, n.label))
        b.addEventListener('click', function () { if (n.run) n.run(); else press(n.find()) ; setTimeout(syncNav, 80) })
        nav.appendChild(b)
      })
      var parts = tb.querySelector('.parts')
      var anchor = parts || null
      // .parts 가 상단바 바로 아래가 아니면 그 조상 중 상단바 직계를 찾는다
      while (anchor && anchor.parentElement !== tb) anchor = anchor.parentElement
      tb.insertBefore(nav, anchor)
    }
    // 겹치는 원래 버튼은 숨김(메뉴 줄·☰ 로 옮김)
    ;['BGM 관리', '캐릭터 관리', '화면 배치를 처음', '접속자 두상 카드'].forEach(function (t) {
      var b = byTitle(t, tb)
      if (b) b.classList.add('tk-dup')
    })
    var po = byText('참가자 오브젝트', tb)
    if (po) po.classList.add('tk-dup')
    var lk = lockChip()
    if (lk) lk.classList.add('tk-dup')
    var vo = tb.querySelector('.vn-overlay-toggle')
    if (vo && !vo.__tkT) { vo.__tkT = 1; vo.title = 'VN 오버레이 — ' + (vo.title || '맵 위에 대사창+스탠딩 표시') }
    syncNav()
  }
  function syncNav() {
    var nav = document.querySelector('.tk-nav')
    if (!nav) return
    NAV.forEach(function (n) {
      var b = nav.querySelector('[data-k="' + n.k + '"]')
      if (!b) return
      var t = null
      try { t = n.find() } catch (e) {}
      b.style.display = t ? '' : 'none'
      var on = n.k === 'draw' ? document.body.classList.contains('tk-draw-on') : n.k === 'mt' ? document.body.classList.contains('tk-mt-open') : !!(t && t.classList.contains('on') && n.k !== 'cut')
      b.classList.toggle('on', on)
    })
  }

  // ── 맵 위: 상태 · 확대/축소 · 안내 · 그리기 도구 ──
  function resolveUrl(u) {
    var ta = document.querySelector('textarea[data-chat-input]')
    var r = u
    try { r = (ta && ta.__tkExpr && ta.__tkExpr.resolve(u)) || u } catch (e) {}
    if (typeof r === 'string' && /^asset:[0-9a-f]{64}$/.test(r)) {
      var base = ''
      try { base = (window.__tkIdx && typeof window.__tkIdx.server === 'function' && window.__tkIdx.server()) || '' } catch (e) {}
      r = (base || location.origin).replace(/\/$/, '') + '/asset/' + r.slice(6)
    }
    return r
  }
  // 상태 칸 두상 — 그 표정의 두상 → 대표 두상 → 시트에서 정한 얼굴 위치(스탠딩을 잘라서) → 이름 첫 글자
  var aspectCache = {}
  function avatarOf(c) {
    var i = c.currentExpression || 0
    var hs = (c.headshots || [])[i] || c.headshot
    var st = (c.standings || [])[i]
    if (hs && hs !== st) return { url: resolveUrl(hs) }
    var a = (c.standingAdjust || [])[i]
    var f = a && Array.isArray(a.f) && a.f.length === 3 ? a.f : null
    if (st && f) return { url: resolveUrl(st), f: f }
    return null
  }
  function paintAvatar(el0, av) {
    var url = String(av.url)
    el0.style.backgroundImage = 'url("' + url.replace(/"/g, '%22') + '")'
    if (!av.f) return
    var apply = function (ratio) { // ratio = 높이/너비
      var D = el0.offsetWidth || 32
      var W = D / av.f[2], H = W * ratio
      el0.style.backgroundSize = W + 'px ' + H + 'px'
      el0.style.backgroundPosition = -(av.f[0] * W - D / 2) + 'px ' + -(av.f[1] * H - D / 2) + 'px'
    }
    if (aspectCache[url]) { apply(aspectCache[url]); return }
    var im = new Image()
    im.onload = function () { if (im.naturalWidth) { aspectCache[url] = im.naturalHeight / im.naturalWidth; apply(aspectCache[url]) } }
    im.src = url
  }
  /* 확대·축소 단추가 대사창(✕·크기 손잡이)을 덮지 않게 비켜 세운다 — 겹치면 대사창 위로, 위에 자리가 없으면 왼쪽으로, 그것도 안 되면 잠시 숨긴다.
     대사창은 옮기고 키울 수 있어 자리를 고정할 수 없으므로 크기·위치가 바뀔 때마다 다시 잰다. */
  var dodgeRaf = 0, dodgeRO = null, dodgeMO = null, dodgeBox = null, dodgeVn = null
  function dodge() {
    if (dodgeRaf) return
    dodgeRaf = requestAnimationFrame(function () { dodgeRaf = 0; try { dodgeNow() } catch (e) {} })
  }
  function dodgeNow() {
    var mw = document.querySelector('.mapwrap'), z = mw && mw.querySelector('.tk-zoom')
    if (!z) return
    var vn = mw.querySelector('.center-vn.overlay'), box = vn && vn.querySelector('.vn-box')
    if (!dodgeRO && window.ResizeObserver) { dodgeRO = new ResizeObserver(dodge); dodgeRO.observe(mw) }
    if (vn !== dodgeVn) { // 대사창은 나타났다 사라지고, 옮기면 style 만 바뀐다
      if (dodgeMO) dodgeMO.disconnect()
      dodgeVn = vn
      if (vn) { dodgeMO = new MutationObserver(dodge); dodgeMO.observe(vn, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] }) }
    }
    if (box !== dodgeBox) {
      if (dodgeRO && dodgeBox) dodgeRO.unobserve(dodgeBox)
      dodgeBox = box
      if (dodgeRO && box) dodgeRO.observe(box)
    }
    var right = 10, bottom = 10, hide = false
    if (box && z.offsetHeight) {
      var m = mw.getBoundingClientRect(), b = box.getBoundingClientRect(), k = m.width / (mw.offsetWidth || m.width) || 1
      var mwW = m.width / k, mwH = m.height / k, w = z.offsetWidth, h = z.offsetHeight, G = 10
      var bl = (b.left - m.left) / k, br = (b.right - m.left) / k, bt = (b.top - m.top) / k, bb = (b.bottom - m.top) / k
      var hit = br > mwW - 10 - w - 4 && bl < mwW - 6 && bb > mwH - 10 - h - 4 && bt < mwH - 6
      if (hit) {
        if (bt - G - h >= 50) bottom = mwH - bt + G // 위쪽 50px 은 안내·도구 자리
        else if (bl - G - w >= 10) right = mwW - bl + G
        else hide = true
      }
    }
    z.style.right = right + 'px'
    z.style.bottom = bottom + 'px'
    z.style.visibility = hide ? 'hidden' : ''
    // 왼쪽 아래 접속자 카드 — 직접 옮겨 두지 않았으면 대사창 위로(이름·대사를 가린다)
    var rc = document.querySelector('.roster-cards')
    if (rc && !rc.hasAttribute('data-user-pos') && !document.documentElement.hasAttribute('data-mobile')) {
      rc.style.bottom = ''
      if (box && rc.offsetHeight) {
        var mr = (rc.offsetParent || mw).getBoundingClientRect(), cr = rc.getBoundingClientRect(), xr = box.getBoundingClientRect(), kk = mr.width / ((rc.offsetParent || mw).offsetWidth || mr.width) || 1
        if (cr.left < xr.right && cr.right > xr.left && cr.top < xr.bottom && cr.bottom > xr.top && xr.top - cr.height - 10 > mr.top) rc.style.bottom = (mr.bottom - xr.top) / kk + 10 + 'px'
      }
    }
    // 오른쪽 위 안내도 대사창과 겹치면 잠시 숨긴다(✕ 를 가린다)
    var hint = mw.querySelector('.tk-hint')
    if (hint) {
      var r = hint.offsetWidth ? hint.getBoundingClientRect() : null, q = r && box ? box.getBoundingClientRect() : null
      hint.style.visibility = q && q.left < r.right && q.right > r.left && q.top < r.bottom && q.bottom > r.top ? 'hidden' : ''
    }
  }
  function ensureMap() {
    var mw = document.querySelector('.mapwrap')
    if (!mw) return
    if (!mw.querySelector('.tk-status')) {
      var st = el('section', 'tk-status')
      st.setAttribute('aria-label', '캐릭터 상태')
      mw.appendChild(st)
    }
    if (!mw.querySelector('.tk-zoom')) {
      var z = el('div', 'tk-zoom')
      var mk = function (txt, ic, lbl, fn) {
        var b = el('button', 'tk-zb')
        b.type = 'button'
        b.title = lbl
        b.setAttribute('aria-label', lbl)
        if (ic) b.appendChild(icon(ic)); else b.textContent = txt
        b.addEventListener('click', fn)
        z.appendChild(b)
      }
      mk('+', null, '확대', function () { wheel(-1) })
      mk('−', null, '축소', function () { wheel(1) })
      mk('', 'fit_screen', '전체 보기 (무대를 화면에 맞춤)', function () { press(byTitle('무대가 화면에')) })
      mw.appendChild(z)
    }
    if (!mw.querySelector('.tk-hint')) {
      var h = el('div', 'tk-hint')
      h.innerHTML = '<span>맵 빈 곳 <b>우클릭</b> = 이미지·마커·영상 추가 · 무대 · 레이어</span>'
      var x = el('button', null, '✕')
      x.type = 'button'
      x.title = '안내 닫기'
      x.setAttribute('aria-label', '안내 닫기')
      x.addEventListener('click', function () { try { localStorage.setItem('tk-hint-off', '1') } catch (e) {} document.body.classList.add('tk-hint-off') })
      h.appendChild(x)
      mw.appendChild(h)
    }
    if (!mw.querySelector('.tk-draw')) {
      var d = el('div', 'tk-draw')
      d.setAttribute('role', 'toolbar')
      d.setAttribute('aria-label', '그리기 도구')
      DRAW.forEach(function (it) {
        var b = el('button', 'tk-nb')
        b.type = 'button'
        b.title = it.label
        b.dataset.t = it.t || ''
        b.appendChild(icon(it.icon))
        b.appendChild(el('span', null, it.label))
        b.addEventListener('click', function () {
          if (it.close) { document.body.classList.remove('tk-draw-on'); syncNav(); return }
          var o = byTitle(it.t, rail())
          if (o && o.tagName === 'LABEL') { var inp = o.querySelector('input'); if (inp) inp.click(); else o.click() } else press(o)
          setTimeout(syncDraw, 60)
        })
        d.appendChild(b)
      })
      mw.appendChild(d)
    }
    try { if (localStorage.getItem('tk-hint-off') === '1') document.body.classList.add('tk-hint-off') } catch (e) {}
  }
  function syncDraw() {
    var d = document.querySelector('.tk-draw')
    if (!d) return
    var bs = d.querySelectorAll('.tk-nb')
    for (var i = 0; i < bs.length; i++) {
      var t = bs[i].dataset.t
      if (!t) continue
      var o = byTitle(t, rail())
      bs[i].style.display = o ? '' : 'none'
      bs[i].classList.toggle('on', !!(o && o.classList.contains('on')))
    }
    syncNav()
  }
  function wheel(dir) {
    var c = document.querySelector('.mapstage canvas')
    if (!c) return
    var r = c.getBoundingClientRect()
    var ev = { bubbles: true, cancelable: true, deltaY: dir * 120, deltaMode: 0, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 }
    c.dispatchEvent(new WheelEvent('wheel', ev))
  }

  var lastStatus = ''
  function syncStatus() {
    var st = document.querySelector('.tk-status')
    if (!st || !window.__tkIdx) return
    var s = window.__tkIdx.conn.getState()
    var roster = s.roster || {}
    var parts = s.participants || []
    var rows = []
    Object.keys(roster).forEach(function (pid) {
      var c = roster[pid]
      if (!c || c.visibility === 'hidden') return
      if (!parts.some(function (p) { return p.playerId === pid })) return
      rows.push(c)
    })
    var collapsed = false
    try { collapsed = localStorage.getItem('tk-status-fold') === '1' } catch (e) {}
    var sig = JSON.stringify([collapsed, rows.map(function (c) { var av = avatarOf(c); return [c.charId, c.name, c.color, av && av.url && String(av.url).slice(-64), av && av.f, c.stats] })])
    if (sig === lastStatus) return
    lastStatus = sig
    st.innerHTML = ''
    if (!rows.length) return
    var h = el('div', 'tk-st-h')
    h.appendChild(icon(collapsed ? 'expand_more' : 'expand_less'))
    h.appendChild(el('span', null, '캐릭터 상태 ' + rows.length))
    h.title = '접기/펴기'
    h.addEventListener('click', function () { try { localStorage.setItem('tk-status-fold', collapsed ? '0' : '1') } catch (e) {} lastStatus = ''; syncStatus() })
    st.appendChild(h)
    if (collapsed) return
    rows.forEach(function (c) {
      var r = el('div', 'tk-st')
      var a = el('span', 'tk-st-a')
      a.style.backgroundColor = c.color || '#555'
      var av = avatarOf(c)
      if (av) paintAvatar(a, av)
      else a.textContent = (c.name || '?').slice(0, 1)
      r.appendChild(a)
      var b = el('div', 'tk-st-b')
      b.appendChild(el('span', 'tk-st-n', c.name || ''))
      var S = c.stats
      if (S) {
        ;[['HP', S.hp, S.hpMax, '#e0605e'], ['MP', S.mp, S.mpMax, '#a77be0'], ['SAN', S.san, S.sanMax, '#5fa8e6']].forEach(function (x) {
          if (!x[2]) return
          var row = el('div', 'tk-st-r')
          row.appendChild(el('span', null, x[0]))
          var bar = el('i')
          var fill = el('b')
          fill.style.width = Math.max(0, Math.min(100, (x[1] / x[2]) * 100)) + '%'
          fill.style.background = x[3]
          bar.appendChild(fill)
          row.appendChild(bar)
          row.appendChild(el('em', null, x[1] + '/' + x[2]))
          b.appendChild(row)
        })
      }
      r.appendChild(b)
      st.appendChild(r)
    })
  }

  // ── 우클릭 메뉴 덧붙이기 ──
  function extendSceneMenu(menu) {
    if (menu.__tk) return
    menu.__tk = true
    var r = rail()
    var items = []
    var vt = r && r.querySelector('.vt-add')
    if (vt) items.push(['smart_display', '영상 (유튜브) 추가', function () { vt.click() }])
    var tx = byTitle('텍스트 (', r)
    if (tx) items.push(['text_fields', '텍스트 쓰기', function () { tx.click() }])
    var dr = byTitle('그리기 (', r)
    if (dr) items.push(['draw', '그리기 도구…', function () { document.body.classList.add('tk-draw-on'); syncDraw() }])
    var ms = byTitle('맵세트 목록 창', r)
    if (ms) items.push(['map', '장면(맵세트) 목록', function () { ms.click() }])
    var mt = byTitle('맵 도구 (')
    if (mt) items.push(['tune', '맵 도구 전체 (그리드·저장·전환·바탕)', function () { mt.click() }])
    if (!items.length) return
    var host = menu
    var sample = menu.querySelector('.scene-item')
    var sep = el('div', 'scene-sep')
    host.appendChild(sep)
    items.forEach(function (it) {
      var b = el('button', sample ? sample.className : 'tk-mi')
      b.type = 'button'
      b.appendChild(icon(it[0]))
      b.appendChild(document.createTextNode(' ' + it[1]))
      b.addEventListener('click', function (e) {
        e.stopPropagation()
        // 원래 메뉴 닫기: 바깥 클릭 흉내
        document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))
        document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
        if (menu.isConnected) menu.style.display = 'none'
        setTimeout(it[2], 30)
      })
      host.appendChild(b)
    })
  }

  // ── 채팅 입력 옆: 표정 · 꾸미기 · 북마크 · 선택지 (모든 화면 배치·모바일 공통) ──
  var CHAT_BTNS = [
    { k: 'expr', icon: 'mood', label: '표정', title: '표정 고르기 (입력창에 @ 를 쳐도 열려요)', run: function (ta) { if (ta && window.__tkExprOpen) window.__tkExprOpen(ta) } },
    { k: 'decor', icon: 'palette', label: '꾸미기', title: '채팅 꾸미기 (글자색·배경·크기·루비·스크립트)', t: '채팅 꾸미기' },
    { k: 'bm', icon: 'bookmarks', label: '북마크', title: '꾸미기 북마크 (저장한 효과·문구)', t: '꾸미기 북마크' },
    { k: 'quiz', icon: 'quiz', label: '선택지', title: '선택지 만들기 (결과는 GM만 봄)', t: '선택지 만들기' },
    { k: 'log', icon: 'history_edu', label: '기록', title: '내 기기 대화 기록 (내려받기·폴더 열기)', run: function () { if (window.__tkLocalLogOpen) window.__tkLocalLogOpen() } },
    { k: 'font', icon: 'font_download', label: '글꼴', title: '글꼴 (내 화면 글꼴 · 방 글꼴 등록은 GM)', run: function () { if (window.__tkFontsOpen) window.__tkFontsOpen() } }
  ]
  function ensureChat() {
    var opts = document.querySelectorAll('.cin-opts')
    for (var i = 0; i < opts.length; i++) {
      var o = opts[i]
      var first = o.firstChild
      CHAT_BTNS.forEach(function (d) {
        var b = o.querySelector('.tk-cb-' + d.k)
        var target = d.t ? byTitle(d.t) : true
        if (!target) { if (b) b.style.display = 'none'; return }
        if (!b) {
          b = el('button', 'q tk-chat-btn tk-cb-' + d.k)
          b.type = 'button'
          b.title = d.title
          b.appendChild(icon(d.icon))
          b.appendChild(document.createTextNode(' ' + d.label))
          b.addEventListener('mousedown', function (e) { e.preventDefault() })
          b.addEventListener('click', (function (opt) {
            return function () {
              if (d.run) {
                var root = opt.closest('.cin') || opt.parentElement
                d.run((root && root.querySelector('textarea[data-chat-input]')) || document.querySelector('textarea[data-chat-input]'))
              } else press(byTitle(d.t))
            }
          })(o))
          o.insertBefore(b, first)
        }
        b.style.display = ''
        if (d.t) b.classList.toggle('on', !!(target.classList && target.classList.contains('on')))
      })
    }
  }

  // ── 설정 › 테마: 화면 배치 ──
  function ensureSettings() {
    if (document.querySelector('.tk-set')) { syncSettings(); return }
    var heads = document.querySelectorAll('.sec-t')
    var ui = null
    for (var i = 0; i < heads.length; i++) if ((heads[i].textContent || '').trim().indexOf('UI 크기') === 0) { ui = heads[i]; break }
    if (!ui || !ui.parentElement) return
    // 다음 섹션 제목 앞에 끼운다(설정 화면은 제목·내용이 한 줄로 이어진 목록).
    var next = ui.nextElementSibling
    while (next && !next.classList.contains('sec-t')) next = next.nextElementSibling
    var t = ui.cloneNode(false)
    t.textContent = '화면 배치'
    var wrap = el('div', 'tk-set')
    ;[['coco', '코코포리아식 (위쪽 메뉴 줄 · 맵 우클릭)'], ['classic', '예전 화면 (왼쪽 도구 막대)']].forEach(function (x) {
      var l = el('label')
      var r = el('input')
      r.type = 'radio'
      r.name = 'tk-layout'
      r.value = x[0]
      r.addEventListener('change', function () { setClassic(x[0] === 'classic'); syncSettings() })
      l.appendChild(r)
      l.appendChild(el('span', null, x[1]))
      wrap.appendChild(l)
    })
    var note = el('div', 'tk-set-note', '내 기기에만 적용돼요. 방 화면 왼쪽 위 ☰ 메뉴에서도 바꿀 수 있어요.')
    note.style.cssText = 'font-size:12px;opacity:.7;margin:2px 0 8px'
    var par = ui.parentElement
    par.insertBefore(t, next)
    par.insertBefore(wrap, next)
    par.insertBefore(note, next)
    syncSettings()
  }
  function syncSettings() {
    var w = document.querySelector('.tk-set')
    if (!w) return
    var cl = isClassic()
    var ls = w.querySelectorAll('label')
    for (var i = 0; i < ls.length; i++) {
      var inp = ls[i].querySelector('input')
      inp.checked = (inp.value === 'classic') === cl
      ls[i].classList.toggle('on', inp.checked)
    }
  }

  function apply() {
    var on = !isClassic() && !document.documentElement.hasAttribute('data-mobile')
    document.body.classList.toggle('tk-coco', on)
    if (!on) { document.body.classList.remove('tk-draw-on'); closeMenus() }
    syncSettings()
  }

  var queued = false
  function tick() {
    queued = false
    apply()
    document.body.classList.toggle('tk-mt-open', !!byTitle('맵 도구 접기'))
    document.body.classList.toggle('tk-vn', !!document.querySelector('.center-vn:not(.overlay)'))
    ensureTop()
    ensureMap()
    dodge()
    ensureChat()
    ensureSettings()
    syncStatus()
    var menus = document.querySelectorAll('.vn-menu')
    for (var i = 0; i < menus.length; i++) if (menus[i].querySelector('.scene-menu-h')) extendSceneMenu(menus[i])
  }
  function schedule() {
    if (queued) return
    queued = true
    requestAnimationFrame(tick)
  }

  function start() {
    var s = document.createElement('style')
    s.id = 'tk-coco-style'
    s.textContent = css
    document.head.appendChild(s)
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] })
    document.addEventListener('click', function (e) { if (openMenu && !openMenu.contains(e.target)) closeMenus() }, true)
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMenus(); document.body.classList.remove('tk-draw-on'); syncNav() } })
    setInterval(function () { syncStatus(); syncNav() }, 1500)
    schedule()
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start)
  else start()
})()
