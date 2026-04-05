/* ============================================
   RS GRAND EVENTS AND DECORATIONS - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- Sticky Header ---- */
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 30);
    });
  }

  /* ---- Hamburger / Mobile Nav ---- */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav a');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- Active Nav Link ---- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ---- Fade-in on Scroll ---- */
  const fadeEls = document.querySelectorAll('.fade-in');
  if (fadeEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    fadeEls.forEach(el => observer.observe(el));
  }

  /* ---- WhatsApp Contact Form ---- */
  const waForm = document.getElementById('whatsapp-form');
  if (waForm) {
    waForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name    = document.getElementById('wf-name').value.trim();
      const phone   = document.getElementById('wf-phone').value.trim();
      const service = document.getElementById('wf-service').value;
      const date    = document.getElementById('wf-date').value;
      const message = document.getElementById('wf-message').value.trim();

      if (!name || !phone || !service || !date) {
        alert('Please fill in all required fields.');
        return;
      }

      const dateFormatted = date ? new Date(date).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }) : date;

      const text = `Hello RS Grand Events And Decorations,\nMy name is ${name}.\nI need ${service} on ${dateFormatted}.\nMy phone number is ${phone}.\nMessage: ${message || 'No additional message.'}`;

      const waNumber = '917240985579';
      const waURL = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
      window.open(waURL, '_blank');
    });
  }

  /* ---- Smooth scroll for anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ---- Counter animation ---- */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-count'));
          const suffix = el.getAttribute('data-suffix') || '';
          let current = 0;
          const step = Math.ceil(target / 60);
          const timer = setInterval(() => {
            current = Math.min(current + step, target);
            el.textContent = current + suffix;
            if (current >= target) clearInterval(timer);
          }, 25);
          countObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => countObserver.observe(c));
  }

  /* ---- Reel / Vertical Video Play Toggle ---- */
  function initReelVideos() {
    // Works for both homepage (.reel-wrap-home) and projects page (.reel-wrap)
    const allWraps = document.querySelectorAll('.reel-wrap-home, .reel-wrap');
    allWraps.forEach(wrap => {
      wrap.addEventListener('click', function () {
        const video = this.querySelector('video');
        if (!video) return;
        if (video.paused) {
          // Pause all other reels first
          document.querySelectorAll('.reel-wrap-home video, .reel-wrap video').forEach(v => {
            if (v !== video) {
              v.pause();
              v.closest('.reel-wrap-home, .reel-wrap').classList.remove('playing');
            }
          });
          video.play();
          this.classList.add('playing');
        } else {
          video.pause();
          this.classList.remove('playing');
        }
      });
    });
  }
  initReelVideos();

  /* ---- Projects Filter Tabs ---- */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const projectItems = document.querySelectorAll('.project-item');
  const visibleCount = document.getElementById('visible-count');

  if (filterTabs.length) {
    function updateCount() {
      const visible = document.querySelectorAll('.project-item:not(.hidden)').length;
      if (visibleCount) visibleCount.textContent = visible;
    }

    filterTabs.forEach(tab => {
      tab.addEventListener('click', function () {
        filterTabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        const filter = this.getAttribute('data-filter');

        projectItems.forEach(item => {
          if (filter === 'all' || item.getAttribute('data-category') === filter) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
        updateCount();
      });
    });
    updateCount();
  }

  /* ---- Lightbox ---- */
  const lightbox      = document.getElementById('lightbox');
  const lightboxImg   = document.getElementById('lightbox-img');
  const lightboxCap   = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev  = document.getElementById('lightbox-prev');
  const lightboxNext  = document.getElementById('lightbox-next');

  if (lightbox) {
    const allLightboxBtns = () => Array.from(document.querySelectorAll('.lightbox-btn'));
    let currentIndex = 0;

    function openLightbox(src, index) {
      currentIndex = index;
      lightboxImg.src = src;
      lightboxImg.alt = 'Event decoration photo ' + (index + 1);
      if (lightboxCap) lightboxCap.textContent = 'Photo ' + (index + 1) + ' of ' + allLightboxBtns().length;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
      lightboxImg.src = '';
    }

    function showNext() {
      const btns = allLightboxBtns();
      currentIndex = (currentIndex + 1) % btns.length;
      lightboxImg.src = btns[currentIndex].getAttribute('data-src');
      if (lightboxCap) lightboxCap.textContent = 'Photo ' + (currentIndex + 1) + ' of ' + btns.length;
    }

    function showPrev() {
      const btns = allLightboxBtns();
      currentIndex = (currentIndex - 1 + btns.length) % btns.length;
      lightboxImg.src = btns[currentIndex].getAttribute('data-src');
      if (lightboxCap) lightboxCap.textContent = 'Photo ' + (currentIndex + 1) + ' of ' + btns.length;
    }

    // Delegate click on lightbox buttons (handles dynamically added ones)
    document.addEventListener('click', function (e) {
      const btn = e.target.closest('.lightbox-btn');
      if (btn) {
        const src = btn.getAttribute('data-src');
        const btns = allLightboxBtns();
        const index = btns.indexOf(btn);
        openLightbox(src, index !== -1 ? index : 0);
      }
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxNext)  lightboxNext.addEventListener('click', showNext);
    if (lightboxPrev)  lightboxPrev.addEventListener('click', showPrev);

    // Close on backdrop click
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    // Keyboard navigation
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    });
  }

});
