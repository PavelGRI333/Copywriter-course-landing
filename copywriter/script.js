(function () {
  'use strict';

  // ===== Scroll reveal =====
  var els = document.querySelectorAll(
    '.card, .section__title, .section__subtitle, .hero__stats, .cta__form'
  );
  els.forEach(function (el) {
    el.classList.add('fade-up');
  });

  function checkVisible() {
    var trigger = window.innerHeight * 0.88;
    document.querySelectorAll('.fade-up:not(.visible)').forEach(function (el) {
      if (el.getBoundingClientRect().top < trigger) {
        el.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', checkVisible, { passive: true });
  window.addEventListener('resize', checkVisible, { passive: true });
  // initial check after slight delay so elements are positioned
  setTimeout(checkVisible, 100);

  // ===== Header background on scroll =====
  var header = document.getElementById('header');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 40) {
      header.style.background = 'rgba(13,14,20,.96)';
    } else {
      header.style.background = 'rgba(13,14,20,.85)';
    }
  }, { passive: true });

  // ===== Smooth scroll for anchor links =====
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===== Form handling =====
  var form = document.getElementById('cta-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('input[name="name"]');
      var email = form.querySelector('input[name="email"]');

      if (!name.value.trim() || !email.value.trim()) return;

      // Simple visual feedback
      var btn = form.querySelector('button');
      btn.textContent = 'Заявка отправлена!';
      btn.style.background = '#7B61FF';
      btn.style.color = '#fff';
      btn.disabled = true;
      name.disabled = true;
      email.disabled = true;

      // Reset after 3s for demo purposes
      setTimeout(function () {
        btn.textContent = 'Записаться на курс';
        btn.style.background = '';
        btn.style.color = '';
        btn.disabled = false;
        name.disabled = false;
        email.disabled = false;
        name.value = '';
        email.value = '';
      }, 3000);
    });
  }

  // ===== Counter animation for hero stats =====
  function animateCounters() {
    var nums = document.querySelectorAll('.hero__stat-num');
    nums.forEach(function (el) {
      var text = el.textContent;
      var match = text.match(/(\d+)/);
      if (!match) return;
      var target = parseInt(match[0], 10);
      var suffix = text.replace(match[0], '');
      var duration = 1500;
      var start = 0;
      var startTime = null;

      function step(ts) {
        if (!startTime) startTime = ts;
        var progress = Math.min((ts - startTime) / duration, 1);
        var ease = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(ease * target) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
    });
  }

  // Run counter when hero is visible
  var heroObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCounters();
        heroObs.disconnect();
      }
    });
  }, { threshold: 0.3 });

  var heroSection = document.getElementById('hero');
  if (heroSection) heroObs.observe(heroSection);

})();
