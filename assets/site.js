{
  const copy = async (btn, text) => {
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = 'Copied';
    } catch {
      btn.textContent = 'Select and copy';
    }
    setTimeout(() => (btn.textContent = 'Copy'), 2000);
  };

  for (const btn of document.querySelectorAll('[data-copy]')) {
    btn.addEventListener('click', () => copy(btn, document.getElementById(btn.dataset.copy).textContent));
  }

  // Docs: a copy button on every code block.
  for (const block of document.querySelectorAll('.doc .code')) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy';
    btn.textContent = 'Copy';
    btn.addEventListener('click', () => copy(btn, block.querySelector('code').textContent));
    block.append(btn);
  }

  // Docs: the page list folds behind a button on narrow screens.
  const side = document.querySelector('.side');
  const toggle = side?.querySelector('.side-toggle');
  toggle?.addEventListener('click', () => {
    const open = side.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  // Docs: mark the section being read in "On this page".
  const links = [...document.querySelectorAll('.toc a')];
  if (links.length && 'IntersectionObserver' in window) {
    const byId = new Map(links.map((a) => [a.hash.slice(1), a]));
    const tocObserver = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          for (const a of links) a.classList.toggle('on', a === byId.get(e.target.id));
        }
      },
      { rootMargin: '-80px 0px -70% 0px' },
    );
    for (const id of byId.keys()) tocObserver.observe(document.getElementById(id));
  }
}
