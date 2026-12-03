(() => {
  const root = document.documentElement;
  const LANG_KEY = 'portfolio-lang';
  const THEME_KEY = 'portfolio-theme';

  let currentLang = localStorage.getItem(LANG_KEY) || 'pt';
  if (!translations[currentLang]) currentLang = 'pt';

  const pick = (value) => (typeof value === 'string' ? value : value[currentLang]);

  /* ---------------- Mockups dos projetos ---------------- */
  const mockups = {
    dashboard: `
      <div class="mock mock--dashboard">
        <div class="mock__bar"><i></i><i></i><i></i></div>
        <div class="mock__body">
          <div class="mock__side"><b></b><b></b><b></b><b></b></div>
          <div class="mock__main">
            <div class="mock__row"><span></span><span></span><span></span></div>
            <div class="mock__chart"><em style="height:40%"></em><em style="height:70%"></em><em style="height:55%"></em><em style="height:90%"></em><em style="height:65%"></em><em style="height:80%"></em></div>
          </div>
        </div>
      </div>`,
    api: `
      <div class="mock mock--code">
        <div class="mock__bar"><i></i><i></i><i></i></div>
        <pre><span class="k">[HttpGet]</span>
<span class="k">public async</span> Task&lt;<span class="t">IActionResult</span>&gt;
  <span class="f">GetAll</span>() {
  <span class="k">var</span> data = <span class="k">await</span> _repo
    .<span class="f">ListAsync</span>();
  <span class="k">return</span> <span class="f">Ok</span>(data);
}</pre>
      </div>`,
    automation: `
      <div class="mock mock--flow">
        <span class="node n1">⚡</span><span class="node n2">🤖</span><span class="node n3">🗂️</span><span class="node n4">✉️</span>
        <svg viewBox="0 0 200 110" preserveAspectRatio="none"><path d="M38 30 C70 30 70 55 100 55 M100 55 C130 55 130 30 162 30 M100 55 C130 55 130 85 162 85"/></svg>
      </div>`,
    cloud: `
      <div class="mock mock--cloud">
        <svg viewBox="0 0 64 40"><path d="M18 34a10 10 0 0 1-1.2-19.9A14 14 0 0 1 44 12a10 10 0 0 1 2 22z"/></svg>
        <div class="mock__servers"><b></b><b></b><b></b></div>
      </div>`,
  };

  /* ---------------- Render de listas ---------------- */
  const skillIcons = {
    frontend: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8h18m-11 3-3 3 3 3m4-6 3 3-3 3"/>',
    backend: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    devops: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M6 7v10m12-10a7 7 0 0 1-7 7H6"/>',
    quality: '<path d="M12 22s7-3 7-9V5l-7-3-7 3v8c0 6 7 9 7 9Z"/><path d="m9 12 2 2 4-4"/>',
    cloud: '<path d="M7 18a4 4 0 1 1 .7-7.9 5 5 0 0 1 9.6 1.2A3.4 3.4 0 1 1 18 18Z"/>',
  };

  function renderSkills() {
    const dict = translations[currentLang];
    const grid = document.getElementById('skills-grid');
    grid.innerHTML = skillCategories.map(({ id, groups }) => `
      <div class="skill-category card">
        <h3 class="skill-category__title">
          <svg viewBox="0 0 24 24" aria-hidden="true">${skillIcons[id]}</svg>
          ${dict['skills.' + id]}
        </h3>
        <div class="skill-category__groups">
          ${groups.map(({ contexts, technologies }) => `
            <div class="skill-group">
              <h4 class="skill-group__contexts">
                ${contexts.map((context) => `<span class="skill-context skill-context--${context}">${dict['skills.context.' + context]}</span>`).join(' ')}
              </h4>
              <ul class="skill-group__technologies" role="list">
                ${technologies.map((technology) => `<li>${pick(technology)}</li>`).join('')}
              </ul>
            </div>`).join('')}
        </div>
      </div>`).join('');

    document.getElementById('soft-skills').innerHTML =
      softSkills[currentLang].map((skill) => `<li><span>${skill}</span></li>`).join('');
  }

  function renderProjects() {
    const dict = translations[currentLang];
    document.getElementById('personal-projects-grid').innerHTML = personalProjects.map((project) => {
      const { title, image, tags, plannedStack, repository, demo } = project;
      const imageTag = (src, theme = '') => `<img ${theme ? `class="project__image--${theme}"` : ''} src="${src}" alt="${pick(image.alt)}" loading="lazy" decoding="async">`;

      return `
        <article class="project project--personal card">
          ${image ? `
            <div class="project__media project__media--screenshot">
              ${imageTag(image.src, image.darkSrc ? 'light' : '')}
              ${image.darkSrc ? imageTag(image.darkSrc, 'dark') : ''}
            </div>` : ''}
          <div class="project__body">
            <h3>${title}</h3>
            <p class="project__sub">${pick(project.subtitle)}</p>
            <p class="project__desc">${pick(project.desc)}</p>
            ${plannedStack ? `<p class="project__stack-label">${dict['projects.currentStack']}</p>` : ''}
            <div class="tags tags--sm">${tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
            ${plannedStack ? `
              <p class="project__stack-label">${dict['projects.plannedStack']}</p>
              <p class="project__stack">${plannedStack.join(', ')}</p>` : ''}
            <div class="project__links">
              <a class="btn btn--ghost btn--sm" href="${repository}" aria-label="${dict['projects.repository']} · ${title}">${dict['projects.repository']}</a>
              ${demo ? `<a class="project__demo" href="${demo}" aria-label="${dict['projects.demo']} · ${title}">${dict['projects.demo']}</a>` : ''}
            </div>
          </div>
        </article>`;
    }).join('');

    document.getElementById('projects-track').innerHTML = experienceProjects.map((p) => `
      <article class="project card">
        <div class="project__media project__media--${p.theme}" aria-hidden="true">${mockups[p.theme]}</div>
        <div class="project__body">
          <h3>${pick(p.title)}</h3>
          <p class="project__sub">${pick(p.subtitle)}</p>
          <p class="project__desc">${pick(p.desc)}</p>
          <div class="tags tags--sm">${p.tags.map((t) => `<span>${t}</span>`).join('')}</div>
        </div>
      </article>`).join('');
  }

  /* ---------------- Idioma ---------------- */
  function applyLanguage(lang) {
    currentLang = lang;
    const dict = translations[lang];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const value = dict[el.dataset.i18n];
      if (value !== undefined) el.textContent = value;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const value = dict[el.dataset.i18nAria];
      if (value !== undefined) el.setAttribute('aria-label', value);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const value = dict[el.dataset.i18nAlt];
      if (value !== undefined) el.setAttribute('alt', value);
    });

    root.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = dict['meta.title'];

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    renderSkills();
    renderProjects();
    localStorage.setItem(LANG_KEY, lang);
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.lang !== currentLang) applyLanguage(btn.dataset.lang);
    });
  });

  /* ---------------- Tema ---------------- */
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme) root.dataset.theme = savedTheme;

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem(THEME_KEY, next);
  });

  /* ---------------- Menu mobile ---------------- */
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  const closeMenu = () => {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  navToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    navToggle.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));

  /* ---------------- Header + link ativo ---------------- */
  const header = document.getElementById('header');
  const links = [...document.querySelectorAll('.nav__link')];
  const sections = links.map((l) => document.querySelector(l.getAttribute('href')));

  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 20);
    const y = window.scrollY + window.innerHeight * 0.35;
    let idx = 0;
    sections.forEach((s, i) => { if (s && s.offsetTop <= y) idx = i; });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) idx = sections.length - 1;
    links.forEach((l, i) => l.classList.toggle('active', i === idx));
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------------- Animações de entrada ---------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  /* ---------------- Contadores ---------------- */
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = Number(el.dataset.target);
      const start = performance.now();
      const duration = 1400;
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('.counter').forEach((el) => counterObserver.observe(el));

  /* ---------------- Categorias e carrossel de projetos ---------------- */
  const tabs = [...document.querySelectorAll('.projects__tab')];
  const track = document.getElementById('projects-track');
  const previousProject = document.getElementById('prev-project');
  const nextProject = document.getElementById('next-project');
  const controls = previousProject.parentElement;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function updateCarouselControls() {
    const overflow = track.scrollWidth - track.clientWidth;
    controls.hidden = overflow <= 1;
    previousProject.setAttribute('aria-disabled', String(track.scrollLeft <= 1));
    nextProject.setAttribute('aria-disabled', String(overflow - track.scrollLeft <= 1));
  }

  function selectProjectTab(selectedTab) {
    tabs.forEach((tab) => {
      const selected = tab === selectedTab;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
    });
    selectedTab.focus();
    updateCarouselControls();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectProjectTab(tab));
    tab.addEventListener('keydown', (event) => {
      const targetIndex = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (targetIndex === undefined) return;
      event.preventDefault();
      selectProjectTab(tabs[targetIndex]);
    });
  });

  const scrollProjects = (button, direction) => {
    if (button.getAttribute('aria-disabled') === 'true') return;
    const card = track.firstElementChild;
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
    track.scrollBy({ left: direction * step, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  };
  previousProject.addEventListener('click', () => scrollProjects(previousProject, -1));
  nextProject.addEventListener('click', () => scrollProjects(nextProject, 1));
  track.addEventListener('scroll', updateCarouselControls, { passive: true });
  new ResizeObserver(updateCarouselControls).observe(track);

  /* ---------------- Init ---------------- */
  document.getElementById('year').textContent = new Date().getFullYear();
  applyLanguage(currentLang);
  onScroll();
})();
