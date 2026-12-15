# The Potholder Cafe, Downtown Long Beach: demo site

A static demo site, no build step:

- `index.html`: the home page (hero, story, menu, gallery, visit).
- `menu.html`: the full menu on its own page, one long scroll with category tabs (a sticky sidebar on desktop). Also served at `/menu`.
- The home page shows category buttons instead of the full menu (phones and desktop). Each opens a pop-up of that category, with previous/next arrows (or swipe, or the ←/→ keys) to move through the list.
- `css/site.css` and `js/site.js`: styles and script shared by both pages.
- `menu.json`: the menu data both pages read.

## Run it locally

The page loads `menu.json` with `fetch`, so open it through a local server rather than by double-clicking:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

The demo is live on **GitHub Pages** at https://jrliii24.github.io/The-Potholder/ and redeploys on every push to `main` (usually within a minute; browsers may cache files for up to 10 minutes). No build step.

`netlify.toml` is kept in case the site moves to Netlify: import the repo there and it needs no other settings.

The demo is set to **noindex** with a `<meta name="robots">` tag in `index.html` and `menu.html` (plus an `X-Robots-Tag` header in `netlify.toml` when hosted on Netlify), so search engines won't list it as the restaurant's site. Remove these when it goes live as the official site.

## Photos

The page uses web-sized copies in `images/`. Originals stay in `images/images/`. That folder is git-ignored because it's large and some iPhone photos contain GPS data.

| File | Where it appears |
|---|---|
| `logo-downtown.png` | Main logo, header and footer. Made from `images/images/logo-downtown-original.jpg` with the white removed and cropped. |
| `logo.png` | Older round "Eat at the Potholder" badge, not used on the page right now |
| `story-storefront.jpg` | Hero, first (large) photo: black-and-white storefront |
| `hero-racing.jpg` | Hero, second photo, overlapping the first: woman in a race car by the Queen Mary |
| `menu-cover-illustration.jpg` | Our Story: Gemini redraw of the menu cover illustration |
| (source) | Clean redraw of the menu cover illustration (Gemini-generated, from `images/images/Gemini_Generated_Image_…jpeg`). `menu-cover.jpg` is the original phone photo and isn't used. |
| `food-spread.jpg`, `pinup-illustration.jpg`, `food-french-toast.jpg`, `food-avocado-toast.jpg`, `food-granola.jpg` | Gallery, in that order. `pinup-illustration.jpg` is a Gemini redraw of the framed pin-up poster. `neon-sign.jpg` and `pinup-poster.jpg` are no longer used. |

The four `food-*` photos are Unsplash stock (photographers credited in code comments; Unsplash does not require visible credit). Swap in real Potholder dishes when you have them.

To change gallery photos, edit the `GALLERY` list near the top of `js/site.js`. `size` picks the tile shape and `pos` picks which part of the photo stays in view.

When converting iPhone photos, strip their metadata first: it can include the GPS location where the photo was taken.

## Placeholder copy

Anything that still needs real content shows a red dashed underline. To find it all, search `index.html` for `class="ph"`, and `js/site.js` for `[` inside the `LOCATION` and `GALLERY` objects:

- Hero: welcome line, photo captions ("Since 1973" is from public reporting; owners to confirm)
- Our Story: two paragraphs, pull quote, the owners' heritage passage
- Visit: all filled in (the `LOCATION` object in the script)
- Gallery: captions

## Menu

Rendered straight from `menu.json`: sections become the sticky tab bar, `note` shows under the section title, `options` list under each item, and `group` (e.g. Coffee & Tea) adds a subheading. `price` is hidden while it's `null` and appears automatically once set. `needsReview` is never shown to visitors.

## Reservations

Bookings go through OpenTable or Yelp. Paste the booking link into `RESERVATIONS.url` near the top of `js/site.js` and set `provider`. Every Reserve button then opens that link in a new tab.

Until a link is set, the buttons open a demo form that sends nothing.

## Colors

Defined at the top of the `<style>` block:

- `--bg` `#8CA192` sage, the main background (also the reservation dialog). `--bg-2` `#A2B4A7` lighter sage for Story and the footer. `--shadow` `#6B7E71` for rules and borders.
- `--cream` `#F4EDE1`, the accent: big italic headline words, the drop cap, racing stripes, the active menu tab, button hovers, the heritage card and dividers.
- Small labels and body text stay dark ink. Cream on sage is about 2.4:1 contrast, fine for big display type but too faint for small text.
