/*
 * 모바일 화면 다듬기 (mobileFix) — html[data-mobile] 에서만.
 * - 위쪽 줄: 방 이름·맵·일반/VN 만 남기고 나머지 버튼은 '⋯' 메뉴로(화면 밖으로 잘리던 문제).
 * - 비주얼 노벨 탭: 아래 그리기 도구 줄·접속자 카드 숨김(대사창을 가림), 대사창·글자 크기 줄임.
 * - 무대/채팅 전환 줄 얇게.
 * - 채팅 입력: 꾸미기 줄이 가로로 넘치면 옆으로 밀어 보기.
 * (대사창 위 이미지는 vnFrame 이 모바일에서 두상 액자로 바꾼다.)
 */
;(function () {
  if (window.__tkMobileFix) return
  window.__tkMobileFix = true
  var M = 'html[data-mobile] '
  var css = [
    M + '.topbar>:not(.rn):not(.sel-wrap):not(.viewseg):not(.tk-mmore){display:none!important}',
    M + '.topbar{overflow:hidden!important;gap:6px!important}',
    M + '.topbar>.rn{min-width:0;flex:0 1 auto;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}',
    M + '.topbar>.rn .material-symbols-outlined{display:none}',
    M + '.topbar .viewseg .vbtn{padding:0 9px!important;font-size:12px!important}',
    '.tk-mmore{display:none}',
    M + '.tk-mmore{display:inline-grid;place-items:center;margin-left:auto;flex:none;width:40px;height:36px;border:1px solid var(--line2,#2e2e36);border-radius:9px;background:var(--bg3,#1b1b21);color:var(--tx,#e8e8ee);font-size:20px;line-height:1}',
    '.tk-msheet-bg{position:fixed;inset:0;z-index:9700;background:rgba(0,0,0,.45);display:flex;align-items:flex-end}',
    '.tk-msheet{width:100%;max-height:75vh;overflow:auto;border-radius:16px 16px 0 0;background:var(--bg2,#17181f);border-top:1px solid var(--line2,#343645);padding:8px 8px calc(10px + env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(3,1fr);gap:6px;color:var(--tx,#e8e8ee)}',
    '.tk-msheet button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:64px;padding:6px 4px;border:1px solid var(--line,#2a2a32);border-radius:12px;background:var(--bg3,#1d1d24);color:inherit;font:inherit;font-size:12px;text-align:center;line-height:1.25}',
    '.tk-msheet button.on{border-color:var(--accent,#8ea2ff);color:var(--accent,#8ea2ff)}',
    '.tk-msheet .material-symbols-outlined{font-size:22px!important}',
    // VN 탭
    M + 'body.tk-vn .app>.rail{display:none!important}',
    M + 'body.tk-vn .roster-cards{display:none!important}',
    M + 'body.tk-vn .center-vn .vn-box{bottom:10px!important}',
    M + '.center-vn .vn-box{padding:10px 12px 12px!important;max-height:36%!important;overflow:auto!important;border-radius:14px!important}',
    M + '.center-vn .vn-text{font-size:15px!important;line-height:1.55!important;min-height:0!important}',
    M + '.center-vn .vn-name{font-size:13px!important;padding:3px 10px!important;margin-bottom:5px!important}',
    M + '.center-vn .vn-close{width:26px!important;height:26px!important;top:6px!important;right:8px!important;line-height:24px!important}',
    M + '.center-vn .vn-font-ctl,' + M + '.center-vn .vn-box-resize{display:none!important}',
    M + '.center-vn .vn-overlay-ctl{display:none!important}',
    // 아래 전환 줄·도구 줄
    M + '.mroom-nav{height:42px!important;min-height:0!important}',
    M + '.mroom-nav .mnav-btn{font-size:13px!important;padding:0!important;height:42px!important}',
    M + '.app>.rail{overflow-x:auto!important;scrollbar-width:none}',
    M + '.app>.rail::-webkit-scrollbar{display:none}',
    // 채팅 입력
    M + '.cin-opts{flex-wrap:nowrap!important;overflow-x:auto!important;scrollbar-width:none;gap:6px!important}',
    M + '.cin-opts::-webkit-scrollbar{display:none}',
    M + '.cin-opts>*{flex:none!important}',
    M + '.cin-opts>.tk-chat-btn{order:10}',
    // 채팅 꾸미기 창(모바일): 줄 바꿈 허용, 줄 이름은 한 줄 통째로
    M + '.decor-win .mk-tools{flex-wrap:wrap!important;overflow:visible!important;align-items:center!important;row-gap:8px!important;column-gap:6px!important}',
    M + '.decor-win .mk-row-lbl{flex:0 0 100%!important;max-width:none!important;white-space:nowrap}',
    M + '.decor-win .mk-group{flex:none!important;flex-wrap:wrap!important;max-width:100%}',
    M + '.decor-win .mk-t{flex:none!important;white-space:nowrap!important}',
    M + '.decor-win .mk-trail{margin-left:auto}',
    M + '.decor-win .colorfield-hex{width:76px!important;font-size:13px!important}',
    // ── 모든 화면: 입력칸·선택칸 글꼴을 앱 글꼴로(브라우저 기본 Arial 로 튀던 곳). 색 코드 칸은 일부러 고정폭 유지 ──
    'select,textarea,button,input:not([type=color]):not([type=range]):not([type=checkbox]):not([type=radio]):not(.colorfield-hex){font-family:inherit}',
    '.mk-tools select,.mk-tools .mk-size,.mk-savedpal-target{font-size:12px!important;height:26px;padding:0 6px;border-radius:7px;vertical-align:middle}',
    '.mk-tools{align-items:center}',
    '.mk-savedpal-target{background:var(--bg3,#1b1b21)!important;color:var(--tx,#e8e8ee)!important;border:1px solid var(--line2,#3a3a44)!important}',
    '.mk-savedpal{display:inline-flex;align-items:center;gap:4px;vertical-align:middle}',
    '.mk-color{display:inline-flex;align-items:center;gap:4px;vertical-align:middle}',
    // ── 모든 화면: 캐릭터 시트 긴 글·긴 주소가 칸 밖으로 넘치지 않게 줄바꿈 ──
    '.sheet .mbody,.sheet .hs-id{overflow-wrap:anywhere}',
    '.sheet .info>*,.sheet .mbody [class*=grid]>*{min-width:0}',
    '.sheet .info .v,.sheet .info label{overflow-wrap:anywhere;min-width:0}',
    '.sheet .oskill{min-width:0;max-width:100%}',
    '.sheet *:has(>.oskill){min-width:0}',
    '.sheet .oskill .nm{min-width:0;white-space:normal;overflow-wrap:anywhere;line-height:1.3}',
    // ── 모바일 시트 탭: 옆으로 잘리던 줄 대신 같은 너비 칸으로 정렬(3개 이하 한 줄, 4개 2칸, 5~6개 3칸, 7개 이상 4칸) ──
    M + '.sheet-tabs{display:grid!important;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:4px;overflow:visible!important;padding:8px 10px!important}',
    M + '.sheet-tabs:has(>.stab:nth-child(4)){grid-auto-flow:row;grid-template-columns:repeat(2,minmax(0,1fr))}',
    M + '.sheet-tabs:has(>.stab:nth-child(5)){grid-template-columns:repeat(3,minmax(0,1fr))}',
    M + '.sheet-tabs:has(>.stab:nth-child(7)){grid-template-columns:repeat(4,minmax(0,1fr))}',
    M + '.sheet-tabs>.stab{display:flex;align-items:center;justify-content:center;text-align:center;min-width:0;padding:8px 4px!important;border-radius:9px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:16px;height:34px;box-sizing:border-box}',
    // 기본 글꼴(맑은 고딕)이 없는 폰에서는 한글과 '·' 가 서로 다른 시스템 글꼴로 그려져 '·' 가 든 탭만 1~2px 내려앉는다.
    // 그런 폰에선 탭 글꼴을 앱에 들어 있는 Pretendard 하나로 통일해 모든 탭 높이를 같게 한다(글꼴을 직접 고른 경우는 그대로).
    'html.tk-sysfont[data-mobile] .sheet-tabs>.stab{font-family:"Pretendard Variable",Pretendard,sans-serif}'
  ].join('\n')

  function el(tag, cls, text) {
    var e = document.createElement(tag)
    if (cls) e.className = cls
    if (text != null) e.textContent = text
    return e
  }
  function mobile() { return document.documentElement.hasAttribute('data-mobile') }

  var NICE = [['화면 배치를 처음', '창 배치 초기화', 'settings_backup_restore'], ['접속자 두상 카드', '두상 카드 보이기/숨기기', null], ['참가자 관리', '참가자 관리', 'group'], ['클릭하면 초대 코드', '초대 코드 복사', null], ['준비 중으로 잠급', '방 잠그기', null], ['BGM 관리', 'BGM', null], ['내 프로필', '내 프로필', null]]
  function nice(b) {
    var t = b.getAttribute('title') || ''
    for (var i = 0; i < NICE.length; i++) if (t.indexOf(NICE[i][0]) === 0) return NICE[i]
    return null
  }
  function labelOf(b) {
    var n = nice(b)
    if (n) return n[1]
    var t = (b.getAttribute('title') || b.getAttribute('aria-label') || '').split(/[(（·—]/)[0].trim()
    var txt = ''
    for (var i = 0; i < b.childNodes.length; i++) {
      var n = b.childNodes[i]
      if (n.nodeType === 3) txt += n.textContent
      else if (n.nodeType === 1 && !/material-symbols/.test(n.className)) txt += ' ' + n.textContent
    }
    txt = txt.replace(/\s+/g, ' ').trim()
    return (txt.length >= 2 && txt.length <= 16 ? txt : t || txt).slice(0, 22) || '메뉴'
  }
  function iconOf(b) {
    var n = nice(b)
    if (n && n[2]) return n[2]
    var s = b.querySelector('.material-symbols-outlined')
    return s ? s.textContent : 'more_horiz'
  }

  function openSheet() {
    var tb = document.querySelector('.topbar')
    if (!tb) return
    var items = []
    var kids = tb.children
    for (var i = 0; i < kids.length; i++) {
      var k = kids[i]
      if (k.classList.contains('rn') || k.classList.contains('sel-wrap') || k.classList.contains('viewseg') || k.classList.contains('tk-mmore') || k.classList.contains('tk-nav') || k.classList.contains('tk-burger')) continue
      var bs = k.matches('button') ? [k] : k.querySelectorAll('button, .chip')
      for (var j = 0; j < bs.length; j++) if (items.indexOf(bs[j]) < 0) items.push(bs[j])
    }
    var bg = el('div', 'tk-msheet-bg')
    var sh = el('div', 'tk-msheet')
    sh.setAttribute('role', 'menu')
    items.forEach(function (b) {
      var it = el('button')
      it.type = 'button'
      if (b.classList.contains('on')) it.classList.add('on')
      var ic = el('span', 'material-symbols-outlined', iconOf(b))
      ic.setAttribute('aria-hidden', 'true')
      it.appendChild(ic)
      it.appendChild(el('span', null, labelOf(b)))
      it.addEventListener('click', function () { bg.remove(); b.click() })
      sh.appendChild(it)
    })
    bg.appendChild(sh)
    bg.addEventListener('click', function (e) { if (e.target === bg) bg.remove() })
    document.body.appendChild(bg)
  }

  function ensure() {
    if (!mobile()) return
    document.body.classList.toggle('tk-vn', !!document.querySelector('.center-vn:not(.overlay)'))
    var tb = document.querySelector('.topbar')
    if (tb && !tb.querySelector('.tk-mmore')) {
      var b = el('button', 'tk-mmore', '⋯')
      b.type = 'button'
      b.title = '메뉴'
      b.setAttribute('aria-label', '메뉴 (VN 오버레이·참가자·BGM·캐릭터·설정 등)')
      b.addEventListener('click', openSheet)
      tb.appendChild(b)
    }
  }
  var q = false
  function schedule() { if (!q) { q = true; requestAnimationFrame(function () { q = false; ensure() }) } }
  function fontCheck() {
    try {
      var f = (getComputedStyle(document.documentElement).getPropertyValue('--font-ui') || '').trim()
      var sys = !f || /^['"]?Malgun Gothic/.test(f)
      document.documentElement.classList.toggle('tk-sysfont', sys && !/Windows/.test(navigator.userAgent))
    } catch (e) {}
  }
  function start() {
    var s = el('style')
    s.id = 'tk-mobile-style'
    s.textContent = css
    document.head.appendChild(s)
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true })
    schedule()
    fontCheck()
    setInterval(fontCheck, 3000)
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start)
  else start()
})()
