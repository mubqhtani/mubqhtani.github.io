{
  const header = document.querySelector('body > header');
  const solid = ['border-line', 'is-solid'];
  let was;
  const onScroll = () => {
    const down = scrollY > 8;
    if (down === was) return;
    was = down;
    solid.forEach((c) => header.classList.toggle(c, down));
    header.classList.toggle('border-transparent', !down);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Highlight the section being read
  const links = [...header.querySelectorAll('nav a')];
  const reading = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      const link = links.find((a) => a.hash === `#${target.id}`);
      if (!link) return;
      link.classList.toggle('text-accent', isIntersecting);
      link.classList.toggle('text-muted', !isIntersecting);
      link.classList.toggle('hover:text-fg', !isIntersecting);
      if (isIntersecting) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-40% 0px -59% 0px' });
  document.querySelectorAll('[data-nav]').forEach((s) => reading.observe(s));

  // Phone menu
  const toggle = header.querySelector('button');
  const icon = toggle.querySelector('svg');
  const bars = icon.innerHTML;
  const menu = document.createElement('div');
  menu.id = 'mobile-menu';
  menu.hidden = true;
  menu.className = 'fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-bg md:hidden';
  menu.innerHTML = '<nav aria-label="Primary" class="container-x py-4"><ul class="divide-y divide-line"></ul></nav>';
  links.forEach((a) => {
    const item = document.createElement('li');
    const copy = document.createElement('a');
    copy.href = a.getAttribute('href');
    copy.textContent = a.textContent;
    copy.className = 'block py-4 font-display text-3xl';
    item.append(copy);
    menu.querySelector('ul').append(item);
  });
  header.after(menu);
  menu.style.zIndex = 39;
  const setMenu = (open) => {
    menu.hidden = !open;
    header.classList.toggle('bg-bg', open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    icon.innerHTML = open ? '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>' : bars;
  };
  toggle.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); }
  });
  matchMedia('(min-width: 48rem)').addEventListener('change', () => setMenu(false));

  // Full-size photos
  const box = document.querySelector('dialog.lightbox');
  if (box) {
    const image = box.querySelector('img');
    let wanted;
    document.querySelectorAll('button.cursor-zoom-in').forEach((b) => b.addEventListener('click', () => {
      const source = b.querySelector('img');
      const full = new Image();
      wanted = full;
      full.onload = () => { if (wanted === full) image.src = full.src; };
      image.src = source.currentSrc || source.src;
      full.src = source.dataset.full;
      image.alt = source.alt;
      box.showModal();
    }));
    box.addEventListener('click', (e) => { if (e.target !== image) box.close(); });
  }

  // Copy the email address
  const copy = document.querySelector('[data-copy]');
  if (copy) copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copy.dataset.copy);
      copy.setAttribute('aria-label', 'Email address copied');
      copy.style.color = 'var(--color-accent)';
    } catch { location.href = `mailto:${copy.dataset.copy}`; }
  });

  // How far along the certificate strip you are
  const strip = document.querySelector('.certs');
  if (strip) {
    const bar = document.querySelector('.strip-bar i');
    const measure = () => {
      const share = strip.clientWidth / strip.scrollWidth;
      bar.style.transform = `translateX(${(strip.scrollLeft / strip.scrollWidth) * 100}%) scaleX(${share})`;
    };
    strip.addEventListener('scroll', measure, { passive: true });
    addEventListener('resize', measure);
    measure();
  }
}
