(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  const navLinks = [...document.querySelectorAll('.nav-link')];
  const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);

  document.querySelector('#copyright-year').textContent = new Date().getFullYear();

  const profilePhoto = document.querySelector('.profile-photo');
  const heroVisual = profilePhoto?.closest('.hero-visual');
  const showProfilePhoto = () => {
    if (profilePhoto.naturalWidth > 0) {
      profilePhoto.hidden = false;
      heroVisual.classList.add('has-profile-photo');
    }
  };
  profilePhoto?.addEventListener('load', showProfilePhoto);
  if (profilePhoto?.complete) showProfilePhoto();

  const pipelineBadge = document.querySelector('.pipeline-badge');
  const pipelineFallback = document.querySelector('.pipeline-fallback');
  const showPipelineFallback = () => {
    pipelineBadge.hidden = true;
    pipelineFallback.hidden = false;
  };
  pipelineBadge?.addEventListener('error', showPipelineFallback);
  if (pipelineBadge?.complete && pipelineBadge.naturalWidth === 0) showPipelineFallback();

  const contactConfig = window.SITE_CONFIG || {};
  document.querySelectorAll('.contact-config').forEach(link => {
    const value = link.dataset.contact === 'linkedin' ? contactConfig.linkedinUrl : contactConfig.emailAddress;
    if (value) {
      link.href = link.dataset.contact === 'email' ? `mailto:${value}` : value;
      if (link.dataset.contact === 'linkedin') {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
    } else {
      link.setAttribute('aria-disabled', 'true');
      link.title = `Add a verified ${link.dataset.contact} value in js/site-config.js`;
      link.addEventListener('click', event => event.preventDefault());
    }
  });

  const credentialTitle = document.querySelector('.recognition-card .detail-label')
    ?.closest('.recognition-card')?.querySelector('h3');
  if (credentialTitle && contactConfig.awsCredentialUrl) {
    const credentialLink = document.createElement('a');
    credentialLink.className = 'credential-title-link';
    credentialLink.href = contactConfig.awsCredentialUrl;
    credentialLink.target = '_blank';
    credentialLink.rel = 'noopener noreferrer';
    credentialLink.textContent = credentialTitle.textContent;
    const indicator = document.createElement('span');
    indicator.className = 'credential-external-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    indicator.textContent = ' ↗';
    credentialLink.append(indicator);
    credentialTitle.replaceChildren(credentialLink);
  }

  const closeMenu = () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('open', !isOpen);
  });

  document.addEventListener('click', event => {
    if (toggle.getAttribute('aria-expanded') === 'true' && !nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 740) closeMenu();
  });

  navLinks.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });

  const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 10);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    document.querySelectorAll('.reveal').forEach((element, index) => {
      element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
      revealObserver.observe(element);
    });

    const activeObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-25% 0px -60% 0px', threshold: 0 });
    sections.forEach(section => activeObserver.observe(section));
  } else {
    document.querySelectorAll('.reveal').forEach(element => element.classList.add('is-visible'));
  }
})();
