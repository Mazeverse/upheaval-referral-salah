(function(){
  const code = 'SALAH';
  const link = 'https://upheaval.fi/portfolio?ref=SALAH';

  const copyBtn = document.getElementById('copy-code');
  const goBtn = document.getElementById('go-link');
  const codeEl = document.getElementById('ref-code');

  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code);
      copyBtn.textContent = 'Copied!';
      codeEl.classList.add('flash');
      setTimeout(() => { copyBtn.textContent = 'Copy'; codeEl.classList.remove('flash'); }, 1200);
    } catch (e) {
      alert('Copy failed. Please copy manually.');
      console.error(e);
    }
  });

  goBtn?.addEventListener('click', () => {
    window.open(link, '_blank', 'noopener');
  });
})();