/* "Nilay ve Yiğit'le tanışın" videosu: açılır pencere */
(function () {
  var css = '' +
    '.tn-lb{position:fixed;inset:0;z-index:10000;background:rgba(14,20,32,.88);display:none;align-items:center;justify-content:center;padding:20px;box-sizing:border-box}' +
    '.tn-lb.acik{display:flex}' +
    '.tn-ic{position:relative;width:min(1100px,100%);}' +
    '.tn-ic.d{width:auto;height:min(88vh,100%);aspect-ratio:9/16;max-width:100%}' +
    '.tn-ic video{width:100%;height:100%;display:block;border-radius:14px;background:#000}' +
    '.tn-x{position:absolute;right:0;top:-52px;width:44px;height:44px;border-radius:50%;border:0;background:#F7F0E6;color:#22304A;font:700 22px/44px Manrope,sans-serif;cursor:pointer}' +
    '.tn-son{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px;background:rgba(27,37,56,.86);border-radius:14px;color:#fff;font:600 18px/1.4 Manrope,sans-serif;text-align:center}' +
    '.tn-son.g{display:flex}' +
    '.tn-son .tn-d{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}' +
    '.tn-son a{text-decoration:none;color:#fff;padding:14px 24px;border-radius:999px;font:700 16px/1.2 Manrope,sans-serif;border:1.5px solid rgba(255,255,255,.8)}' +
    '.tn-son a.or{background:#B4532F;border-color:#B4532F}' +
    '.tn-son button{background:none;border:0;color:#cfd6e0;font:600 14px Manrope,sans-serif;text-decoration:underline;cursor:pointer}' +
    '@media (max-width:720px){.tn-lb{padding:0}.tn-ic.d{height:100%;width:100%;aspect-ratio:auto}.tn-ic video{border-radius:0;object-fit:contain}.tn-son{border-radius:0}.tn-x{top:14px;right:14px;z-index:2}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var lb = document.createElement('div');
  lb.className = 'tn-lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Nilay ve Yiğit’le tanışın, 1 dakikalık video');
  lb.innerHTML = '<div class="tn-ic"><button type="button" class="tn-x" aria-label="Videoyu kapat">✕</button><video controls playsinline preload="none"></video><div class="tn-son"></div></div>';
  document.body.appendChild(lb);
  var ic = lb.querySelector('.tn-ic'), v = lb.querySelector('video'), son = lb.querySelector('.tn-son'), x = lb.querySelector('.tn-x'), donus = null;
  var SON = {
    ana: '<div>Teşekkürler! Sırada ne var?</div><div class="tn-d"><a class="or" href="merkez-testi.html">Merkezinizi bulun (2 dk) →</a><a href="koclarimiz.html">Koçlarımızı tanıyın →</a><a href="https://www.youtube.com/@TipikMeseleler?sub_confirmation=1" target="_blank" rel="noopener">YouTube’da abone olun</a></div><button type="button" class="tn-tekrar">Yeniden izle</button>',
    koc: '<div>Teşekkürler! Sırada ne var?</div><div class="tn-d"><a class="or" href="merkez-testi.html">Merkezinizi bulun (2 dk) →</a><a href="https://www.youtube.com/@TipikMeseleler?sub_confirmation=1" target="_blank" rel="noopener">YouTube’da abone olun</a></div><button type="button" class="tn-tekrar">Yeniden izle</button>'
  };
  function ac(e) {
    e.preventDefault();
    donus = e.currentTarget;
    var dik = window.matchMedia('(max-width:720px)').matches;
    ic.classList.toggle('d', dik);
    v.poster = 'assets/yeni/img/tanis-' + (dik ? 'dikey' : 'yatay') + '.jpg?v=2';
    v.src = 'assets/video/koc-tanitim-' + (dik ? 'dikey' : 'yatay') + '.mp4?v=2';
    son.innerHTML = SON[donus.getAttribute('data-tanis')] || SON.ana;
    son.classList.remove('g');
    lb.classList.add('acik'); document.body.style.overflow = 'hidden';
    x.focus();
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  function kapat() {
    v.pause(); v.removeAttribute('src'); v.load();
    lb.classList.remove('acik'); document.body.style.overflow = '';
    if (donus) donus.focus();
  }
  v.addEventListener('ended', function () { son.classList.add('g'); var t = son.querySelector('.tn-tekrar'); if (t) t.onclick = function () { son.classList.remove('g'); v.currentTime = 0; v.play(); }; });
  x.addEventListener('click', kapat);
  lb.addEventListener('click', function (e) { if (e.target === lb) kapat(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('acik')) return;
    if (e.key === 'Escape') kapat();
    if (e.key === 'Tab') { var f = [].slice.call(lb.querySelectorAll('button,a,video')).filter(function (n) { return n.offsetParent !== null; }); if (!f.length) return; var i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
  });
  [].slice.call(document.querySelectorAll('[data-tanis]')).forEach(function (a) { a.addEventListener('click', ac); });
})();
