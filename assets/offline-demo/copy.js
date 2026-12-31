(() => {
  const btn = document.getElementById('copy');
  const prompt = document.getElementById('question');
  if (!btn || !prompt || !navigator.clipboard?.writeText) return;
  const label = btn.textContent;
  let timer;
  btn.hidden = false;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(prompt.textContent);
      btn.textContent = btn.dataset.done;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(prompt);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      btn.textContent = btn.dataset.fail;
    }
    clearTimeout(timer);
    timer = setTimeout(() => { btn.textContent = label; }, 2200);
  });
})();
