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
      show('“' + t.slice(0, 48) + (t.length > 48 ? '…' : '') + '” çok yakında burada. Hazırlıyoruz, takipte kalın.');
    }
  });
})();
