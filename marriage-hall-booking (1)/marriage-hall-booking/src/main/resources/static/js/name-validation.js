/* Customer name: ONLY small and capital letters.
   Wrong characters are blocked while typing, so they never appear in the box. */
(function () {
  console.log('name-validation.js loaded');

  const isNameBox = el => el && el.id === 'customerName';
  const onlyLetters = v => v.replace(/[^A-Za-z]/g, '');

  // 1. Keyboard: the key is cancelled, so the character never appears
  document.addEventListener('keypress', function (e) {
    if (!isNameBox(e.target)) return;
    if (e.ctrlKey || e.metaKey || e.key.length > 1) return;   // allow shortcuts and Enter
    if (!/^[A-Za-z]$/.test(e.key)) e.preventDefault();
  }, true);

  // 2. Any insertion (mobile keyboards, drag and drop)
  document.addEventListener('beforeinput', function (e) {
    if (!isNameBox(e.target)) return;
    if (e.data && /[^A-Za-z]/.test(e.data)) e.preventDefault();
  }, true);

  // 3. Paste: only the letters of the pasted text are inserted
  document.addEventListener('paste', function (e) {
    if (!isNameBox(e.target)) return;
    e.preventDefault();
    const box = e.target;
    const text = onlyLetters((e.clipboardData || window.clipboardData).getData('text'));
    box.setRangeText(text, box.selectionStart, box.selectionEnd, 'end');
  }, true);

  // 4. Safety net for anything that slips through
  document.addEventListener('input', function (e) {
    if (!isNameBox(e.target)) return;
    const cleaned = onlyLetters(e.target.value);
    if (cleaned !== e.target.value) e.target.value = cleaned;
  }, true);
})();
