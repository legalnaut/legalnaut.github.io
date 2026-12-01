// Copy buttons: copy the text of the element named in data-copy, then say so quietly.
(function () {
  document.documentElement.classList.add('js');
  document.addEventListener('click', function (event) {
    var button = event.target.closest('button.copy');
    if (!button) return;
    var source = document.getElementById(button.getAttribute('data-copy'));
    if (!source || !navigator.clipboard) {
      button.setAttribute('data-state', 'error');
      return;
    }
    var label = button.getAttribute('data-label') || button.textContent;
    button.setAttribute('data-label', label);
    button.setAttribute('data-state', 'loading');
    navigator.clipboard.writeText(source.textContent.trim()).then(function () {
      button.setAttribute('data-state', 'success');
      button.textContent = 'Copied';
    }, function () {
      button.setAttribute('data-state', 'error');
      button.textContent = 'Select & copy';
    }).then(function () {
      setTimeout(function () {
        button.removeAttribute('data-state');
        button.textContent = label;
      }, 1800);
    });
  });
})();
