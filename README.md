# Ayushi & Aman — Wedding Invitation

A print-inspired digital wedding invitation for **Ayushi & Aman** (Wednesday, 27th January 2027 · Seven Seas Hotel, Rohini, New Delhi), built with plain HTML, CSS, and vanilla JavaScript for GitHub Pages (zero build step).

## Real Features

- **Carved Door & Wax-Seal Cover:** Traditional carved door (`assets/doors_rani.webp`) with a flex-column arched name card, deep maroon wax seal with the `AA` emblem, and tap-to-open trigger that keeps content behind the cover `inert` until opened.
- **Personalized Reveal Video:** Doors open directly to `assets/couple-reveal.mp4`, which plays once, holds on the last frame, includes a mute/unmute button, and automatically pauses when scrolled out of view or when the tab is hidden.
- **Blessing, Families & Single-Line Countdown:** Displays the Ganesha emblem, one complete invitation sentence ending with the couple's names, a single arched families layout giving equal dignity to grandparents and parents, one date plaque (`Wednesday, 27 January 2027`), a quiet single-line IST countdown, and **Add to Google Calendar** / **Add to phone calendar** (`.ics`) buttons.
- **Programme, Venue & Contact:** Gold line ornaments for the wedding programme (`Reception of Barat`, `Dinner`, `Vidaai — Taron Ki Chaav Mein`), an ornamental arch placeholder for Seven Seas Hotel with a warm-toned Google Map, **Get Directions**, **Copy Address**, and call-only host contact numbers formatted as `+91 98991 96991` / `+91 98111 90119` with optional relation slots.
- **Compact Section Navigation:** Hidden on the cover and video screen; includes `Blessing · Families · Date · Programme · Venue · Contact`.
- **Accessibility & Motion:** Respects `prefers-reduced-motion: reduce`, enforces `>= 13px` minimum type (`>= 16px` body) with `lining-nums tabular-nums`, and passes WCAG AA/AAA contrast across the 5-colour design system (`#3B0A1D`, `#5A1230`, `#FFF7EA`, `#7A5718`, `#E8CD85`).

## Project Structure

```text
ayushi-aman-wedding/
├── index.html                  # Semantic HTML & SVG symbols
├── styles.css                  # 5-colour design system & responsive layouts
├── script.js                   # config.js hydration, video pause/hold, countdown, .ics
├── config.js                   # Single source of truth for names, date, venue, contacts
├── og-card.html                # Source template for the 1200×630 share image
├── assets/
│   ├── doors_rani.webp         # Cover carved door artwork
│   ├── couple-reveal.mp4       # Uploaded wedding reveal video
│   ├── couple-poster.jpg       # Opening poster frame
│   ├── ganesh.webp             # Golden Ganesha emblem
│   ├── embossed-floral.webp    # Subtle cotton stationery texture
│   ├── favicon.svg             # AA monogram favicon
│   ├── og-image.jpg            # 1200×630 social preview image
│   └── ayushi-aman-wedding.ics # Standalone calendar file
└── .nojekyll                   # Clean static serving on GitHub Pages
```

## Customization

Edit **`config.js`** to change names, family lines, dates/times, programme entries, venue address, contact numbers/relations, or media file paths. `script.js` hydrates the page automatically from `config.js`.

To regenerate `assets/og-image.jpg` after editing `og-card.html`:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --window-size=1200,630 \
  --screenshot=assets/og-image.png "file://$(pwd)/og-card.html"
magick assets/og-image.png -strip -quality 86 assets/og-image.jpg
rm -f assets/og-image.png
```

## Deployment

Push approved changes to `main`; GitHub Pages serves the root directory via `.nojekyll`.
