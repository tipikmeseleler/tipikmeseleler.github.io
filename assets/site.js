{
  // mobile menu
  const btn = document.querySelector('.menu'), nav = document.querySelector('.nav');
  if (btn && nav) btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });

  // forms: submission service is connected later (tipikmeseleler@gmail.com).
  // Until then the form validates and shows a notice instead of sending.
  for (const f of document.querySelectorAll('form[data-demo]')) {
    f.addEventListener('submit', e => {
      e.preventDefault();
      if (!f.reportValidity()) return;
      const m = f.querySelector('.msg');
      if (m) m.classList.add('show');
    });
  }


  // live forms: sent to tipikmeseleler@gmail.com through FormSubmit.
  // Fast path = background request; if it fails or hangs, the form is posted normally
  // and FormSubmit sends the visitor back here with ?gonderildi=1.
  for (const f of document.querySelectorAll('form[data-mail]')) {
    const m = f.querySelector('.msg'), b = f.querySelector('button[type=submit]');
    const show = (t, ok) => { m.textContent = t; m.classList.toggle('err', !ok); m.classList.add('show'); };
    const OK = 'Teşekkürler, mesajınız bize ulaştı. En kısa sürede e-postayla dönüş yapacağız.';
    if (new URLSearchParams(location.search).has('gonderildi')) show(OK, true);
    const back = location.origin + location.pathname + '?gonderildi=1';
    const hidden = (n, v) => { let i = f.querySelector(`input[name="${n}"]`); if (!i) { i = document.createElement('input'); i.type = 'hidden'; i.name = n; f.appendChild(i); } i.value = v; };
    let native = false;
    f.addEventListener('submit', async e => {
      if (native) return;
      e.preventDefault();
      if (!f.reportValidity()) return;
      const raw = Object.fromEntries(new FormData(f));
      if (raw._honey) return;
      const subject = 'Tipik Meseleler sitesi: ' + (raw.konu || 'yeni mesaj');
      const d = { _subject: subject, _template: 'table', _replyto: raw.eposta || '' };
      const names = { ad: 'Ad soyad', eposta: 'E-posta', konu: 'Konu', mesaj: 'Mesaj' };
      for (const k in names) if (k in raw) d[names[k]] = raw[k];
      b.disabled = true; b.textContent = 'Gönderiliyor…';
      const ac = new AbortController(), t = setTimeout(() => ac.abort(), 12000);
      try {
        const r = await fetch('https://formsubmit.co/ajax/tipikmeseleler@gmail.com', {
          method: 'POST', signal: ac.signal,
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(d) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || String(j.success) === 'false') throw new Error(j.message || r.status);
        clearTimeout(t); f.reset(); b.disabled = false; b.textContent = 'Gönder';
        show(OK, true);
      } catch (err) {
        clearTimeout(t);
        hidden('_subject', subject); hidden('_template', 'table'); hidden('_next', back); hidden('_captcha', 'false');
        if (raw.eposta) hidden('_replyto', raw.eposta);
        native = true; f.submit();
      }
    });
  }

  // test page: enable "pay" only when all consents are ticked (payment provider added later)
  const pay = document.querySelector('#pay');
  if (pay) {
    const boxes = [...document.querySelectorAll('.consent')];
    const sync = () => { pay.dataset.ready = boxes.every(b => b.checked) ? '1' : ''; };
    boxes.forEach(b => b.addEventListener('change', sync));
    pay.addEventListener('click', () => {
      const m = document.querySelector('#paymsg');
      m.textContent = pay.dataset.ready
        ? 'Ödeme altyapısı kurulum aşamasında. Çok yakında buradan güvenli ödeme yapabileceksiniz.'
        : 'Devam etmek için lütfen üç onay kutusunu da işaretleyin.';
      m.classList.add('show');
    });
  }

  // cookie notice: the site uses only strictly necessary storage for now
  const c = document.querySelector('.cookie');
  let seen = null;
  try { seen = localStorage.getItem('tm-cookie'); } catch (e) {}
  if (c && !seen) {
    c.classList.add('show');
    c.querySelector('button').addEventListener('click', () => {
      c.classList.remove('show');
      try { localStorage.setItem('tm-cookie', '1'); } catch (e) {}
    });
  }
}
{
  // home film strip: advances one frame every 4 s, pauses while hovered/focused/touched
  const reel = document.getElementById('reel');
  if (reel) {
    const cards = [...reel.children], dots = [...document.querySelectorAll('.dots i')];
    const step = () => cards[0].getBoundingClientRect().width + 16;
    const idx = () => Math.round(reel.scrollLeft / step());
    const go = i => {
      const max = reel.scrollWidth - reel.clientWidth;
      if (i < 0) i = cards.length - 1;
      let x = i * step();
      if (x > max + 4) { x = 0; }
      reel.scrollTo({ left: Math.min(x, max), behavior: 'smooth' });
    };
    const mark = () => {
      const max = reel.scrollWidth - reel.clientWidth;
      let i = reel.scrollLeft >= max - 4 ? cards.length - 1 : idx();
      dots.forEach((d, k) => d.classList.toggle('on', k === i));
    };
    reel.addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true });
    mark();
    const next = () => {
      const max = reel.scrollWidth - reel.clientWidth;
      if (reel.scrollLeft >= max - 4) reel.scrollTo({ left: 0, behavior: 'smooth' });
      else go(idx() + 1);
    };
    document.getElementById('next').addEventListener('click', next);
    document.getElementById('prev').addEventListener('click', () => go(idx() - 1));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let paused = false, timer = null;
    const pause = v => () => { paused = v; };
    ['mouseenter', 'focusin', 'touchstart'].forEach(e => reel.addEventListener(e, pause(true), { passive: true }));
    ['mouseleave', 'focusout', 'touchend'].forEach(e => reel.addEventListener(e, pause(false), { passive: true }));
    if (!reduce) timer = setInterval(() => { if (!paused && !document.hidden) next(); }, 4000);
  }
}
