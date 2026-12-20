/* Olivia & Alexander — wedding site interactions
   - Highlights the nav link / mobile tab for the section currently in view.
   - Submits the RSVP form in the background and swaps in a thank-you message.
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

  /* ------------------------------------------------------------------
     RSVP form: submit with fetch and show an inline thank-you
     ------------------------------------------------------------------ */
  var form = document.querySelector('.rsvp__form');
  var thanks = document.querySelector('.rsvp__thanks');
  var error = document.querySelector('.rsvp__error');

  if (form && thanks && error) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var button = form.querySelector('[type="submit"]');
      error.hidden = true;
      button.disabled = true;

      var body = new URLSearchParams(new FormData(form)).toString();

      // Post to the page that holds the form (the site root): Netlify Forms
      // intercepts the POST there and matches it by the hidden form-name field.
      // form.action ("/thank-you") is only the redirect target for the
      // no-JavaScript fallback, not the submission endpoint.
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error('RSVP submit failed with status ' + response.status);
          }
          form.hidden = true;
          thanks.hidden = false;
          thanks.focus();
        })
        .catch(function () {
          error.hidden = false;
          button.disabled = false;
        });
    });
  }
})();
