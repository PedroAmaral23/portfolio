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
  function renderSkills() {
    const grid = document.getElementById('skills-grid');
    grid.innerHTML = skillsData.map((s) => `
      <div class="skill card reveal visible">
        <span class="skill__badge${s.dark ? ' skill__badge--dark' : ''}" style="--c:${s.color}">${s.badge.replace('<', '&lt;').replace('>', '&gt;')}</span>
        <div class="skill__info">
          <div class="skill__top"><h3>${pick(s.name)}</h3><span>${s.level}%</span></div>
          <div class="skill__bar"><span style="--w:${s.level}%"></span></div>
        </div>
      </div>`).join('');

    const extras = extraSkills[currentLang].map((t) => `<span>${t}</span>`).join('');
    grid.insertAdjacentHTML('beforeend', `<div class="skills__extra tags">${extras}</div>`);

    document.getElementById('soft-skills').innerHTML =
      softSkills[currentLang].map((t) => `<span>${t}</span>`).join('');

    observeBars();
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

  function observeBars() {
    const grid = document.getElementById('skills-grid');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { grid.classList.add('animate'); io.disconnect(); }
      });
    }, { threshold: 0.2 });
    io.observe(grid);
  }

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
