(function () {

  var toast = document.createElement('div');
  toast.className = 'deneme-toast';
  toast.setAttribute('role', 'status');
  document.body.appendChild(toast);
  var timer;
  function show(msg) {
    toast.textContent = msg;
    toast.classList.add('acik');
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove('acik'); }, 2600);
  }
  window.denemeToast = show;

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    if (a.getAttribute('href') === '#') {
      e.preventDefault();
      var t = (a.textContent || '').replace(/\s+/g, ' ').trim();
      show('“' + t.slice(0, 48) + (t.length > 48 ? '…' : '') + '” yakında burada. Hazırlıyoruz, takipte kalın.');
    }
  });
})();

/* Telefon menüsü: solda hamburger, ortada logo, sağda test düğmesi; soldan açılan çekmece */
(function () {
  var ana = document.querySelector('.ana') || (document.body.hasAttribute('data-mmenu') ? document.body : null);
  if (!ana) return;
  var canli = !!document.querySelector('a[href^="merkez-testi.html"], a[href^="iletisim.html"]') || document.body.hasAttribute('data-mmenu');
  var test = canli ? 'merkez-testi.html' : 'test.html';
  var sayfa = function (h) { return canli ? h : '#'; };
  var ogeler = [
    ['Enneagram nedir?', sayfa('enneagram.html')], ['Tipler', sayfa('tipler.html')], ['Bölümler', sayfa('bolumler.html')],
    ['Bireysel koçluk', sayfa('bireysel-kocluk.html')], ['Koçlarımız', sayfa('koclarimiz.html')]
  ];
  ogeler = ogeler.map(function (o) { return (o[1].charAt(0) === '#' && o[1].length > 1 && !document.querySelector(o[1])) ? [o[0], (canli ? 'index.html' : 'index.html') + o[1]] : o; });
  if (!canli && document.querySelector('a[href="merkez-testi.html"]')) { canli = true; }
  function dilLink() {
    var cevrili = ['index.html', 'tipler.html', 'enneagram-tip-1.html', 'enneagram-tip-2.html', 'enneagram-tip-3.html', 'enneagram-tip-4.html', 'enneagram-tip-5.html', 'enneagram-tip-6.html', 'enneagram-tip-7.html', 'enneagram-tip-8.html', 'enneagram-tip-9.html', 'enneagram.html', 'bolumler.html', 'koclarimiz.html', 'bireysel-kocluk.html', 'tipini-kesfet.html', 'iletisim.html', 'kvkk.html', 'cerez-politikasi.html', 'merkez-testi.html', '404.html'];
    var en = document.documentElement.lang === 'en';
    var dosya = location.pathname.split('/').pop() || 'index.html';
    if (cevrili.indexOf(dosya) < 0) return '';
    var hedef = dosya === 'index.html' ? '' : dosya;
    var href = en ? '../' + hedef : 'en/' + hedef;
    return '<a href="' + href + '" class="m-dil" hreflang="' + (en ? 'tr' : 'en') + '" lang="' + (en ? 'tr' : 'en') + '" aria-label="' + (en ? 'Türkçe' : 'English') + '">' + (en ? 'TR' : 'EN') + '</a>';
  }
  var logo = (document.querySelector('.ana header img') || {}).src || 'assets/yeni/img/logo-ikon-k.png';
  var bar = document.createElement('div');
  bar.className = 'm-cubuk';
  bar.innerHTML =
    '<button type="button" class="m-ac" aria-label="Menüyü aç" aria-expanded="false" aria-controls="m-cekmece"><span></span><span></span><span></span></button>' +
    '<a href="#" class="m-logo" aria-label="Tipik Meseleler ana sayfa"><img src="' + logo + '" alt=""><b><i>TİPİK</i> MESELELER</b></a>' +
    dilLink() +
    '<a href="' + (test.indexOf('/') > -1 ? test.replace(/[^\/]*$/, '') : '') + 'iletisim.html" class="m-cta">Bize ulaşın</a>';
  var cek = document.createElement('div');
  cek.className = 'm-perde';
  cek.innerHTML =
    '<nav id="m-cekmece" class="m-cekmece" aria-label="Site menüsü">' +
    '<button type="button" class="m-kapat" aria-label="Menüyü kapat">×</button>' +
    '<a href="' + test + '" class="m-buyuk">Merkezinizi 2 dakikada bulun</a>' +
    ogeler.map(function (o) { return '<a href="' + o[1] + '" class="m-oge">' + o[0] + '</a>'; }).join('') +
    '<div class="m-sosyal"><a href="https://www.instagram.com/tipikmeseleler/" target="_blank" rel="noopener">Instagram</a><a href="https://www.youtube.com/@TipikMeseleler" target="_blank" rel="noopener">YouTube</a><a href="https://www.tiktok.com/@tipikmeseleler" target="_blank" rel="noopener">TikTok</a><a href="https://x.com/tipikmeseleler" target="_blank" rel="noopener">X</a></div>' +
    '</nav>';
  document.body.appendChild(bar);
  document.body.appendChild(cek);
  var ac = bar.querySelector('.m-ac');
  function kapat() { cek.classList.remove('acik'); ac.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; ac.focus(); }
  function aç() { cek.classList.add('acik'); ac.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; cek.querySelector('.m-buyuk').focus(); }
  ac.addEventListener('click', aç);
  cek.querySelector('.m-kapat').addEventListener('click', kapat);
  cek.addEventListener('click', function (e) { if (e.target === cek || e.target.closest('.m-oge,.m-buyuk')) kapat(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && cek.classList.contains('acik')) kapat(); });
  bar.querySelector('.m-logo').addEventListener('click', function (e) { if (!document.getElementById('merkez-serit')) { this.href = 'index.html'; return; } e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  var son = window.scrollY;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    bar.classList.toggle('gizli', y > son && y > 120);
    bar.classList.toggle('dolu', y > 40);
    son = y;
  }, { passive: true });
})();

/* Koç tanıtım videoları: portre fotoğrafı kapak, video yüklenene kadar "çok yakında" */
(function () {
  var bolum = document.getElementById('koclar');
  if (!bolum) return;
  var canli = !!document.querySelector('a[href^="merkez-testi.html"], a[href^="iletisim.html"]');
  var klasor = canli ? 'assets/yeni/video/' : 'video/';
  var KOC = [
    { ad: 'nilay', dosya: 'nilay-mesaj.mp4', baslik: "Nilay'dan size bir mesaj var", etiket: "Nilay'dan size bir mesaj · 40 sn", yakinda: "Nilay'ın size kısa bir mesajı var; yayına hazırlanıyor." },
    { ad: 'yigit', dosya: 'yigit-mesaj.mp4', baslik: "Yiğit'ten size bir mesaj var", etiket: "Yiğit'ten size bir mesaj · 40 sn", yakinda: "Yiğit'in size kısa bir mesajı var; yayına hazırlanıyor." }
  ];
  KOC.forEach(function (k) {
    var img = bolum.querySelector('img[src*="' + k.ad + '"]');
    if (!img) return;
    var kutu = img.parentNode;
    var rozet = document.createElement('button');
    rozet.type = 'button';
    rozet.className = 'koc-rozet';
    rozet.disabled = true;
    rozet.innerHTML = '<span class="ik saat" aria-hidden="true"></span><span class="ym"></span>';
    rozet.querySelector('.ym').textContent = k.yakinda;
    kutu.appendChild(rozet);
    fetch(klasor + k.dosya, { method: 'HEAD' }).then(function (r) {
      if (!r.ok) return;
      rozet.disabled = false;
      rozet.classList.add('hazir');
      rozet.querySelector('.ik').className = 'ik oynat';
      rozet.querySelector('.ym').textContent = k.etiket;
      rozet.setAttribute('aria-label', k.baslik + ', videoyu oynat');
      rozet.addEventListener('click', function () {
        var v = document.createElement('video');
        v.src = klasor + k.dosya; v.controls = true; v.playsInline = true; v.poster = img.src;
        v.className = img.className; v.setAttribute('style', img.getAttribute('style'));
        v.style.background = '#000';
        img.replaceWith(v); rozet.remove(); v.play();
      });
    }).catch(function () {});
  });
})();

/* Sosyal medya: "Bizi takip edin" etiketi ve erişilebilir adlar */
(function () {
  var ADLAR = { 'instagram.com': 'Instagram', 'youtube.com': 'YouTube', 'tiktok.com': 'TikTok', 'x.com': 'X' };
  var secici = 'a[href*="instagram.com/tipikmeseleler"],a[href*="youtube.com/@TipikMeseleler"],a[href*="tiktok.com/@tipikmeseleler"],a[href*="x.com/tipikmeseleler"]';
  var gruplar = [];
  document.querySelectorAll(secici).forEach(function (a) {
    a.target = '_blank'; a.rel = 'noopener';
    if (!a.getAttribute('aria-label')) {
      for (var k in ADLAR) if (a.href.indexOf(k) > -1) { a.setAttribute('aria-label', ADLAR[k] + "'da Tipik Meseleler (yeni sekmede açılır)"); break; }
    }
    var p = a.parentNode;
    if (!p.closest('.takip-kart,.takip-yok,.si-dug') && p.querySelectorAll(secici).length >= 3 && gruplar.indexOf(p) < 0) gruplar.push(p);
  });
  gruplar.forEach(function (p) {
    if (p.querySelector('.takip-et')) return;
    var e = document.createElement('span');
    e.className = 'takip-et';
    e.textContent = 'Bizi takip edin';
    p.insertBefore(e, p.firstChild);
  });
})();
