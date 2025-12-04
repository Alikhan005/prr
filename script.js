document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  const submenuToggle = document.querySelector('.submenu-toggle');
  const submenuParent = document.querySelector('.has-submenu');

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  if (submenuToggle && submenuParent) {
    submenuToggle.addEventListener('click', () => {
      const isOpen = submenuParent.classList.toggle('open');
      submenuToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  // Close mobile menu after navigating
  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (nav.classList.contains('open')) {
        nav.classList.remove('open');
        navToggle?.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Scroll progress bar
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  document.body.appendChild(progressBar);

  const setProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
  };

  setProgress();
  window.addEventListener('scroll', setProgress, { passive: true });
  window.addEventListener('resize', setProgress);

  // Smooth reveal animations on scroll
  const animated = document.querySelectorAll(
    '.hero, .section, .card, .video-block, .member-card, .profile-layout, .profile-photo img'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -10% 0px',
      }
    );

    animated.forEach((el, idx) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(idx % 6) * 60}ms`;
      observer.observe(el);
    });
  } else {
    animated.forEach((el) => {
      el.classList.add('reveal', 'visible');
    });
  }
});
