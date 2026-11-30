// Renders "Selected work" from works.json. Each entry:
// { "file": "works/brand-acme.jpg", "title": "Acme brand identity", "category": "Branding", "year": 2024,
//   "description": "Logo, colors and print for a coffee roaster.", "alt": "Acme logo on a coffee bag" }
const res = await fetch('works.json').catch(() => null);
const works = res?.ok ? await res.json() : [];

if (works.length) {
  document.querySelector('#work').hidden = false;
  document.querySelector('#nav-work').hidden = false;
  document.querySelector('#cta-work').href = '#work';

  const list = document.querySelector('#works');
  const filters = document.querySelector('#filters');
  const viewer = document.querySelector('#viewer');
  const categories = ['All', ...new Set(works.map((w) => w.category).filter(Boolean))];

  function render(category) {
    list.textContent = '';
    for (const w of works.filter((x) => category === 'All' || x.category === category)) {
      const li = document.createElement('li');
      li.className = 'work';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'work-open';
      btn.setAttribute('aria-label', `Open ${w.title}`);
      const img = document.createElement('img');
      img.src = w.file;
      img.alt = w.alt || '';
      img.loading = 'lazy';
      btn.append(img);
      btn.addEventListener('click', () => {
        document.querySelector('#viewer-title').textContent = w.title;
        const big = document.querySelector('#viewer-img');
        big.src = w.file;
        big.alt = w.alt || w.title;
        document.querySelector('#viewer-text').textContent = [w.description, [w.category, w.year].filter(Boolean).join(' · ')].filter(Boolean).join(' ');
        viewer.showModal();
      });
      const meta = document.createElement('p');
      meta.className = 'work-meta';
      meta.innerHTML = `<strong></strong><span></span>`;
      meta.querySelector('strong').textContent = w.title;
      meta.querySelector('span').textContent = [w.category, w.year].filter(Boolean).join(' · ');
      li.append(btn, meta);
      list.append(li);
    }
  }

  for (const c of categories) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip-btn';
    b.textContent = c;
    b.setAttribute('aria-pressed', String(c === 'All'));
    b.addEventListener('click', () => {
      for (const other of filters.children) other.setAttribute('aria-pressed', String(other === b));
      render(c);
    });
    filters.append(b);
  }
  if (categories.length <= 2) filters.hidden = true;
  render('All');

  document.querySelector('#viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (e) => {
    if (e.target === viewer) viewer.close();
  });
}
