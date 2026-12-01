/* ==========================================================================
   MAIN APPLICATION SCRIPT
   Project rendering, navigation, scroll reveals, portrait fallback, resume check
   ========================================================================== */

(function () {
  document.documentElement.classList.add('js-reveal-ready');

  /* ------------------------------------------------------------------------
     1. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Profile Portrait Graceful Fallback
     ------------------------------------------------------------------------ */
  const profileImg = document.getElementById('profile-photo');
  const portraitFallback = document.getElementById('portrait-fallback');

  if (profileImg && portraitFallback) {
    profileImg.addEventListener('error', function () {
      profileImg.hidden = true;
      portraitFallback.hidden = false;
    });

    if (profileImg.complete && profileImg.naturalWidth === 0) {
      profileImg.hidden = true;
      portraitFallback.hidden = false;
    }
  }

  /* ------------------------------------------------------------------------
     3. Toast Notification Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.hidden = true;
    }, 4500);
  }

  /* ------------------------------------------------------------------------
     4. Resume Download Verification (when served over HTTP/HTTPS)
     ------------------------------------------------------------------------ */
  const resumeButtons = document.querySelectorAll('.js-resume-download');
  resumeButtons.forEach(function (btn) {
    btn.addEventListener('click', function (event) {
      if (window.location.protocol === 'file:') {
        return; // Allow native download attribute on local file protocol
      }

      const href = btn.getAttribute('href');
      if (!href) return;

      event.preventDefault();
      fetch(href, { method: 'HEAD' })
        .then(function (res) {
          if (res.ok) {
            const tempLink = document.createElement('a');
            tempLink.href = href;
            tempLink.download = btn.getAttribute('download') || 'Rakesh_Barik_Resume.pdf';
            document.body.appendChild(tempLink);
            tempLink.click();
            tempLink.remove();
          } else {
            showToast(
              'Resume PDF not found yet. Add your file at assets/documents/resume.pdf.'
            );
          }
        })
        .catch(function () {
          showToast(
            'Unable to locate assets/documents/resume.pdf. Ensure the PDF is placed there.'
          );
        });
    });
  });

  /* ------------------------------------------------------------------------
     5. Render Featured Projects from PROJECTS_DATA
     ------------------------------------------------------------------------ */
  function buildProjectMockup(type) {
    if (type === 'smartcalc') {
      return `
        <div class="project-mockup mockup-smartcalc" aria-hidden="true">
          <div class="mockup-topbar">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <span>SmartCalc Pro</span>
          </div>
          <div class="mockup-calc-box">
            <div class="mockup-calc-screen">2,027.00</div>
            <div class="mockup-calc-keys">
              <span>AC</span><span>( )</span><span>%</span><span class="key-accent">/</span>
              <span>7</span><span>8</span><span>9</span><span class="key-accent">*</span>
              <span>4</span><span>5</span><span>6</span><span class="key-accent">-</span>
              <span>1</span><span>2</span><span>3</span><span class="key-accent">+</span>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="project-mockup mockup-alltools" aria-hidden="true">
        <div class="mockup-topbar">
          <div class="mockup-dots"><span></span><span></span><span></span></div>
          <span>AllTools Suite</span>
        </div>
        <div class="mockup-alltools-grid">
          <div class="mockup-tool-tile">Text Tools</div>
          <div class="mockup-tool-tile">Converters</div>
          <div class="mockup-tool-tile">Calculators</div>
          <div class="mockup-tool-tile">Generators</div>
          <div class="mockup-tool-tile">Formatters</div>
          <div class="mockup-tool-tile">Utilities</div>
        </div>
      </div>
    `;
  }

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid || typeof PROJECTS_DATA === 'undefined') return;

    grid.innerHTML = '';

    PROJECTS_DATA.forEach(function (project) {
      const card = document.createElement('article');
      card.className = 'project-card reveal-item';

      const media = document.createElement('div');
      media.className = 'project-media';

      if (project.image) {
        const img = document.createElement('img');
        img.src = project.image;
        img.alt = project.imageAlt || project.title;
        img.className = 'project-screenshot';
        img.loading = 'lazy';
        img.decoding = 'async';
        img.addEventListener('error', function () {
          media.innerHTML = buildProjectMockup(project.mockupType);
        });
        media.appendChild(img);
      } else {
        media.innerHTML = buildProjectMockup(project.mockupType);
      }

      const body = document.createElement('div');
      body.className = 'project-body';

      const metaRow = document.createElement('div');
      metaRow.className = 'project-meta-row';

      const category = document.createElement('span');
      category.className = 'project-category';
      category.textContent = project.category;
      metaRow.appendChild(category);

      if (project.status) {
        const statusBadge = document.createElement('span');
        statusBadge.className = 'project-status';
        statusBadge.textContent = project.status;
        metaRow.appendChild(statusBadge);
      }

      const title = document.createElement('h3');
      title.className = 'project-title';
      title.textContent = project.title;

      const desc = document.createElement('p');
      desc.className = 'project-desc';
      desc.textContent = project.description;

      const techList = document.createElement('ul');
      techList.className = 'project-tech-list';
      techList.setAttribute('aria-label', 'Technologies used');

      project.technologies.forEach(function (tech) {
        const li = document.createElement('li');
        li.className = 'project-tech-tag';
        li.textContent = tech;
        techList.appendChild(li);
      });

      const actions = document.createElement('div');
      actions.className = 'project-actions';

      if (project.liveUrl) {
        const liveBtn = document.createElement('a');
        liveBtn.href = project.liveUrl;
        liveBtn.target = '_blank';
        liveBtn.rel = 'noopener noreferrer';
        liveBtn.className = 'btn btn-primary';
        liveBtn.innerHTML =
          `<span>${project.liveLabel || 'Live Preview'}</span>` +
          '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>' +
          '<polyline points="15 3 21 3 21 9"></polyline>' +
          '<line x1="10" y1="14" x2="21" y2="3"></line>' +
          '</svg>';
        actions.appendChild(liveBtn);
      }

      if (project.repoUrl) {
        const repoBtn = document.createElement('a');
        repoBtn.href = project.repoUrl;
        repoBtn.target = '_blank';
        repoBtn.rel = 'noopener noreferrer';
        repoBtn.className = 'btn btn-secondary';
        repoBtn.textContent = 'GitHub Repository';
        actions.appendChild(repoBtn);
      }

      body.appendChild(metaRow);
      body.appendChild(title);
      body.appendChild(desc);
      body.appendChild(techList);
      body.appendChild(actions);

      card.appendChild(media);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  renderProjects();

  /* ------------------------------------------------------------------------
     6. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function setDrawerOpen(open) {
    if (!menuBtn || !mobileDrawer) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.classList.toggle('open', open);
  }

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', function () {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });

    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
        setDrawerOpen(false);
        menuBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Header Scroll State, Reading Progress, Hero Parallax & Back-to-Top
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const backToTopBtn = document.getElementById('back-to-top');
  const scrollProgress = document.getElementById('scroll-progress');
  const orb1 = document.querySelector('.orb-1');
  const orb2 = document.querySelector('.orb-2');
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let scrollTicking = false;

  function updateScrollEffects() {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle('scrolled', scrollY > 16);
    }

    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      scrollProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (!prefersReducedMotion && scrollY < window.innerHeight * 1.2) {
      if (orb1) {
        orb1.style.transform = `translate3d(0, ${(scrollY * 0.14).toFixed(1)}px, 0)`;
      }
      if (orb2) {
        orb2.style.transform = `translate3d(0, ${(-scrollY * 0.1).toFixed(1)}px, 0)`;
      }
    }

    scrollTicking = false;
  }

  window.addEventListener(
    'scroll',
    function () {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateScrollEffects);
      }
    },
    { passive: true }
  );
  updateScrollEffects();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     8. Hero Typing Animation & Word-by-Word Heading Reveals
     ------------------------------------------------------------------------ */
  function initHeroTyping() {
    const typingEl = document.getElementById('hero-typing-text');
    if (!typingEl || prefersReducedMotion) return;

    const phrases = [
      'Student & Aspiring Software Engineer',
      'Curious Mind & Creative Builder',
      'Web Developer & Problem Solver',
      'Exploring Modern Software Engineering'
    ];

    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = true;

    function tick() {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        charIndex--;
        typingEl.textContent = currentPhrase.slice(0, charIndex);

        if (charIndex <= 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          window.setTimeout(tick, 380);
          return;
        }
        window.setTimeout(tick, 34);
      } else {
        charIndex++;
        typingEl.textContent = currentPhrase.slice(0, charIndex);

        if (charIndex >= currentPhrase.length) {
          isDeleting = true;
          window.setTimeout(tick, 2200);
          return;
        }
        window.setTimeout(tick, 58 + Math.random() * 28);
      }
    }

    window.setTimeout(tick, 2000);
  }

  function initWordRevealHeadings() {
    if (prefersReducedMotion) return;
    const headings = document.querySelectorAll('.section-title');
    headings.forEach(function (heading) {
      if (heading.dataset.wordsReady === 'true') return;
      const text = heading.textContent.trim();
      if (!text) return;

      const words = text.split(/\s+/);
      heading.textContent = '';
      words.forEach(function (word, idx) {
        const span = document.createElement('span');
        span.className = 'word-reveal-word';
        span.textContent = word;
        span.style.setProperty('--word-delay', Math.min(idx * 55, 385) + 'ms');
        heading.appendChild(span);
        if (idx < words.length - 1) {
          heading.appendChild(document.createTextNode(' '));
        }
      });
      heading.dataset.wordsReady = 'true';
    });
  }

  initHeroTyping();
  initWordRevealHeadings();

  /* ------------------------------------------------------------------------
     8B. Interactive Card 3D Tilt, Border Spotlight & Light Sweep
     ------------------------------------------------------------------------ */
  function initInteractiveCards() {
    const isTouch =
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
      'ontouchstart' in window;

    const tiltProfiles = [
      { selector: '.fact-card, .skill-card, .interest-card', maxTilt: 4.5 },
      { selector: '.project-card, .timeline-content, .contact-method-card', maxTilt: 2.8 },
      { selector: '.about-narrative-card, .skill-group, .languages-bar, .contact-cta-box', maxTilt: 0.9 }
    ];

    tiltProfiles.forEach(function (profile) {
      document.querySelectorAll(profile.selector).forEach(function (card) {
        card.classList.add('interactive-card');

        if (prefersReducedMotion || isTouch) return;

        let rafId = null;
        let lastEvent = null;

        function updateTilt() {
          rafId = null;
          if (!lastEvent) return;

          const rect = card.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return;

          const x = lastEvent.clientX - rect.left;
          const y = lastEvent.clientY - rect.top;

          card.style.setProperty('--mx', x.toFixed(1) + 'px');
          card.style.setProperty('--my', y.toFixed(1) + 'px');

          const nx = (x / rect.width - 0.5) * 2;
          const ny = (y / rect.height - 0.5) * 2;
          const rx = (-ny * profile.maxTilt).toFixed(2);
          const ry = (nx * profile.maxTilt).toFixed(2);

          card.style.setProperty('--rx', rx + 'deg');
          card.style.setProperty('--ry', ry + 'deg');
        }

        card.addEventListener('pointerenter', function (e) {
          if (e.pointerType === 'touch') return;
          card.classList.add('is-tilting');
        });

        card.addEventListener(
          'pointermove',
          function (e) {
            if (e.pointerType === 'touch') return;
            lastEvent = e;
            if (!rafId) {
              rafId = window.requestAnimationFrame(updateTilt);
            }
          },
          { passive: true }
        );

        card.addEventListener('pointerleave', function () {
          lastEvent = null;
          if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
          }
          card.classList.remove('is-tilting');
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
        });
      });
    });
  }

  initInteractiveCards();

  /* ------------------------------------------------------------------------
     9. Bidirectional Staggered Scroll Reveals & Active Navigation Indicator
     ------------------------------------------------------------------------ */
  // Include skill cards in staggered entrance animations
  document.querySelectorAll('.skill-card').forEach(function (card) {
    card.classList.add('reveal-item');
  });

  // Assign subtle stagger delays within grid/timeline containers
  const staggerGroups = document.querySelectorAll(
    '.projects-grid, .skill-cards-grid, .interests-grid, .about-facts-grid, .timeline, .contact-methods-grid'
  );
  staggerGroups.forEach(function (group) {
    const items = group.querySelectorAll('.reveal-item');
    items.forEach(function (item, idx) {
      const delay = Math.min(idx * 65, 325);
      item.style.setProperty('--stagger-delay', delay + 'ms');
    });
  });

  const revealItems = document.querySelectorAll('.reveal-item');

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
            // Replay naturally when element leaves viewport without flickering
            const rect = entry.boundingClientRect;
            if (rect.top > window.innerHeight || rect.bottom < 0) {
              entry.target.classList.remove('is-visible');
            }
          }
        });
      },
      { threshold: 0.08, rootMargin: '20px 0px -20px 0px' }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add('is-visible');
    });
  }

  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const activeId = entry.target.getAttribute('id');
            navLinks.forEach(function (link) {
              const isMatch = link.getAttribute('data-section') === activeId;
              link.classList.toggle('active', isMatch);
              if (isMatch) {
                link.setAttribute('aria-current', 'page');
              } else {
                link.removeAttribute('aria-current');
              }
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach(function (sec) {
      sectionObserver.observe(sec);
    });
  }
})();
