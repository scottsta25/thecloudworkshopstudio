// Elementor lazy loading: activates deferred background images as they enter view.
(() => {
  const lazyloadRunObserver = () => {
    const lazyloadBackgrounds = document.querySelectorAll(
      '.e-con.e-parent:not(.e-lazyloaded)'
    );
    const lazyloadBackgroundObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add('e-lazyloaded');
          lazyloadBackgroundObserver.unobserve(entry.target);
        });
      }, {
        rootMargin: '200px 0px 200px 0px'
      }
    );

    lazyloadBackgrounds.forEach((lazyloadBackground) => {
      lazyloadBackgroundObserver.observe(lazyloadBackground);
    });
  };

  ['DOMContentLoaded', 'elementor/lazyload/observe'].forEach((event) => {
    document.addEventListener(event, lazyloadRunObserver);
  });
})();

// Background music: synchronises playback with the header control and button label.
(() => {
  const audio = document.getElementById('page-background-music');
  const toggle = document.getElementById('music-toggle');
  if (!audio || !toggle) return;

  audio.volume = 0.4;

  function updateButton() {
    const playing = !audio.paused;
    toggle.textContent = playing ? '🔔 Pause music' : '🎄 Play music';
    toggle.setAttribute(
      'aria-label',
      playing ? 'Pause background music' : 'Play background music'
    );
    toggle.title = playing ?
      'Pause background music' :
      'Play background music';
  }

  async function startMusic() {
    try {
      await audio.play();
    } catch (error) {
      console.info(
        'Background music needs a user gesture before it can play.',
        error
      );
    }
    updateButton();
  }

  toggle.addEventListener('click', () => {
    if (audio.paused) {
      startMusic();
      return;
    }

    audio.pause();
    updateButton();
  });
  audio.addEventListener('play', updateButton);
  audio.addEventListener('pause', updateButton);

  startMusic();
})();

// Mobile navigation: manages menu state, outside clicks, Escape, and resize cleanup.
(() => {
  function init() {
    const header = document.getElementById('site-header');
    const button = document.getElementById('hamburger');
    const nav = document.getElementById('primary-nav');
    if (!header || !button || !nav) return;

    function close() {
      nav.classList.remove('cw-mobile-open');
      button.setAttribute('aria-expanded', 'false');
    }

    button.addEventListener(
      'click',
      (event) => {
        event.preventDefault();
        event.stopImmediatePropagation();
        const open = nav.classList.toggle('cw-mobile-open');
        button.setAttribute('aria-expanded', String(open));
      },
      true
    );

    document.addEventListener('click', (event) => {
      if (!header.contains(event.target)) close();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') close();
    });

    nav.addEventListener('click', (event) => {
      const link = event.target.closest('a');
      if (link?.getAttribute('href')?.startsWith('#')) close();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 760) close();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
