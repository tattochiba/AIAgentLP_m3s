// Scroll Reveal
var revealObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(function(el) {
  revealObserver.observe(el);
});

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(function(button) {
  button.addEventListener('click', function() {
    var isOpen = this.getAttribute('aria-expanded') === 'true';

    // Close all items
    document.querySelectorAll('.faq-question').forEach(function(btn) {
      btn.setAttribute('aria-expanded', 'false');
      btn.nextElementSibling.classList.remove('is-open');
    });

    // Open clicked item if it was closed
    if (!isOpen) {
      this.setAttribute('aria-expanded', 'true');
      this.nextElementSibling.classList.add('is-open');
    }
  });
});

// Hamburger menu
var hamburger = document.getElementById('hamburger');
var globalNav = document.getElementById('global-nav');

if (hamburger && globalNav) {
  hamburger.addEventListener('click', function() {
    var isOpen = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!isOpen));
    this.setAttribute('aria-label', isOpen ? 'メニューを開く' : 'メニューを閉じる');
    this.classList.toggle('is-open');
    globalNav.classList.toggle('is-open');
    document.body.style.overflow = isOpen ? '' : 'hidden';
  });

  // Close menu on nav link click
  globalNav.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'メニューを開く');
      hamburger.classList.remove('is-open');
      globalNav.classList.remove('is-open');
      document.body.style.overflow = '';
    });
  });
}


