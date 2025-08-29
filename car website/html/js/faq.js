// Single-open accordion behavior + ARIA sync
    const items = Array.from(document.querySelectorAll('.faq-item'));

    function closeOthers(current){
      items.forEach(it => {
        if(it !== current && it.open) it.open = false;
        const sum = it.querySelector('.faq-trigger');
        sum?.setAttribute('aria-expanded', it.open ? 'true' : 'false');
      });
    }

    items.forEach(it => {
      const sum = it.querySelector('.faq-trigger');

      // When user toggles an item, close others & sync aria
      it.addEventListener('toggle', () => {
        if(it.open) closeOthers(it);
        sum.setAttribute('aria-expanded', it.open ? 'true' : 'false');
      });

      // Make entire summary clickable (including icon) – default behavior kept.
      // Prevent page jump on Enter/Space in some browsers
      sum.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') e.preventDefault();
      });
    });