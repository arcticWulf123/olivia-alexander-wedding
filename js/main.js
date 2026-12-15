/* Olivia & Alexander — wedding site interactions
   - Highlights the nav link / mobile tab for the section currently in view.
   Smooth scrolling lives in css/styles.css so it can respect prefers-reduced-motion. */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     Active section highlighting
     ------------------------------------------------------------------ */
  var navLinks = document.querySelectorAll('.site-nav__link');
  var tabLinks = document.querySelectorAll('.tab-bar .tab');
  var sections = document.querySelectorAll('main section[id]');

  function setActive(id) {
    navLinks.forEach(function (link) {
      var active = link.getAttribute('href') === '#' + id;
      link.classList.toggle('site-nav__link--active', active);
      if (active) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    tabLinks.forEach(function (link) {
      var active = link.getAttribute('href') === '#' + id;
      link.classList.toggle('tab--active', active);
      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && sections.length > 0) {
    // A thin band across the middle of the viewport: whichever section is
    // crossing it is the one the visitor is currently reading.
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }
})();
