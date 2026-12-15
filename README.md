# Olivia & Alexander — Wedding Invitation

A single-page wedding invitation site with an RSVP form. Plain HTML, CSS and
JavaScript — no build step, no dependencies, no framework.

The names, dates and venue are **sample content** for a portfolio piece. Swap
them for real details anywhere you see them.

## What's in it

| Section | Anchor | Notes |
| --- | --- | --- |
| Header + nav | — | Inline nav from 768px up, mobile tab bar below that |
| Hero, date and venue | `#home` | Couple photo, seal monogram, date block |
| Quick actions | — | Four icon links to the sections below |
| Our Story | `#story` | Text column plus photo |
| Wedding Timeline | `#details` | Three cards, side by side from 768px |
| RSVP | `#rsvp` | Netlify Form, four fields |
| Gift Registry | `#registry` | Placeholder copy |
| Footer | — | Date and location line |

## File structure

```
index.html          The invitation
thank-you.html      Confirmation page for visitors without JavaScript
css/styles.css      Design tokens, layout, three responsive breakpoints
js/main.js          Nav highlighting and the inline RSVP thank-you
images/             Photos, icons and dividers
```

## Preview it locally

Open `index.html` in a browser — that's all it needs. To serve it over HTTP
instead (closer to the real thing):

```bash
npx serve .
```

Then visit the URL it prints, usually `http://localhost:3000`.

> **The RSVP form only works on a deployed Netlify site.** Netlify Forms is a
> server-side service that captures the POST. Locally, submitting the form
> shows the inline error message — that's expected, not a bug.

## Editing the content

- **Text** lives directly in `index.html`. Look for the section's comment or
  its `id`, then replace the words inside the tags.
- **Colours and fonts** are CSS variables at the top of `css/styles.css`:

  ```css
  :root {
    --color-primary: #30465e;
    --font-heading: "Cormorant Garamond", Georgia, serif;
    --font-body: "Montserrat", Arial, sans-serif;
  }
  ```

  Change a value once and it updates everywhere it's used.

- **Fonts** are loaded from Google Fonts in the `<head>` of both HTML files.
  If you change `--font-heading` or `--font-body`, update the `family=` part of
  that `<link>` too, or the browser won't have the font to use.

## Replacing the images

| File | Used for | Suggested size |
| --- | --- | --- |
| `hero-couple.jpg` | Hero photo | 1024 × 1024 or larger |
| `story.jpg` | Our Story photo | 1120 × 840 |
| `watercolor-floral.webp` | Desktop hero decoration | 700 × 525, light background — blended away in CSS with `mix-blend-mode` |
| `seal-monogram.svg` | Hero seal and favicon | vector |

Keep photos under about 200 KB. If you don't have image tools, [Squoosh](https://squoosh.app)
will resize and compress a photo in the browser for free.

Two more things when you swap a photo:

1. Update the `alt` text so it describes the new picture. Screen reader users
   hear it instead of seeing the image.
2. If the aspect ratio changed, update the `width` and `height` attributes on
   the `<img>`. They let the browser reserve space before the image loads, which
   stops the page jumping around.

## The RSVP form

The form is wired for [Netlify Forms](https://docs.netlify.com/forms/setup/),
which catches the submission on Netlify's servers. The pieces that make it work:

```html
<form name="rsvp" method="POST" action="thank-you.html"
      data-netlify="true" data-netlify-honeypot="bot-field">
  <input type="hidden" name="form-name" value="rsvp">
  ...
</form>
```

- `data-netlify="true"` tells Netlify to intercept the POST.
- `form-name` must match the form's `name`, or Netlify silently drops the submission.
- `bot-field` is a honeypot: a hidden input real people never fill in. If a bot
  fills it, Netlify discards the entry.

Submitting works two ways:

- **JavaScript on** — `js/main.js` sends the data with `fetch()` and shows a
  thank-you message without leaving the page.
- **JavaScript off** — the browser posts normally and lands on `thank-you.html`.

## Deploying

1. Push the repo to GitHub.
2. In Netlify, choose **Add new site → Import an existing project** and pick the repo.
3. Leave the build command empty and set the publish directory to `.`.
4. Deploy, then submit a test RSVP on the live URL.
5. Check it arrived under **Site → Forms → rsvp**.
6. Add an email notification under **Forms → Form notifications** so each RSVP
   reaches an inbox.

### After deploying

- **Add an `og:image` absolute URL.** `index.html` uses a relative path, which
  most link-preview scrapers ignore. Change it to the full URL once you have a
  domain:

  ```html
  <meta property="og:image" content="https://your-site.netlify.app/images/hero-couple.jpg">
  ```

## Accessibility notes

- Every image has `alt` text; decorative images use `alt=""`.
- There's a "Skip to content" link as the first focusable element.
- Focus outlines are kept visible (`:focus-visible`) rather than removed.
- The section in view is marked with `aria-current` for assistive tech.
- Smooth scrolling is skipped for visitors who have "reduce motion" enabled in
  their operating system.
- The form works without JavaScript.

## Browser support

Modern browsers (Chrome, Edge, Firefox, Safari). The layout is built mobile-first
with breakpoints at 768px and 1200px, matching the tablet and desktop designs.
