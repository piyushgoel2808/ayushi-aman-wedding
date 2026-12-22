# Ayushi & Aman — Digital Wedding Invitation

A luxury, mobile-first digital wedding invitation crafted for **Ayushi & Aman** (Wednesday, 27th January 2027 · Seven Seas Hotel, Rohini, New Delhi).

Built as a lightweight, zero-framework static site (plain HTML, CSS, and vanilla JS) with an interactive `AA` wax-seal opening, parting velvet curtains, pointer-driven swipe-to-reveal date strip, live IST countdown, Google Calendar / `.ics` export, scroll-drawn wedding programme timeline, Google Maps embed & directions, WhatsApp wishes form, and a floating glass navigation dock.

## Project Structure

```text
ayushi-aman-wedding/
├── index.html                  # Semantic markup, inline SVG motifs, OG/Twitter meta tags
├── styles.css                  # Design tokens (Wine default + Emerald switch), glassmorphism, motion
├── script.js                   # Wax seal, curtain reveal, music, swipe date, countdown, dock, wishes
├── config.js                   # Single place to edit names, dates, venue, contacts, theme & music
├── og-card.html                # Source HTML template for the 1200×630 WhatsApp/OG preview image
├── assets/
│   ├── favicon.svg             # Thin-line AA monogram favicon
│   ├── og-image.jpg            # 1200×630 social preview image (WhatsApp / Twitter / Open Graph)
│   ├── og-image.png            # 1200×630 lossless master preview image
│   ├── ayushi-aman-wedding.ics # Standalone RFC 5545 calendar invite
│   └── music.mp3               # (Optional — add your licensed soft shehnai/instrumental track here)
└── .nojekyll                   # Ensures clean static serving on GitHub Pages
```

## How to Customize

Most updates live in **`config.js`** and **`index.html`**:

1. **Names & Family Details**
   - Update display names and metadata in `index.html` (Hero, Families, `<title>`, and OG/Twitter tags).
   - Update `coupleShort`, `brideFirst`, `groomFirst`, and calendar text in `config.js`.
2. **Date, Countdown & Calendar**
   - Update `eventStartISO` (`2027-01-27T20:00:00+05:30`) and `eventEndISO` (`2027-01-28T05:30:00+05:30`) in `config.js`.
   - Keep the explicit `+05:30` IST offset so guests in any timezone see the exact countdown.
   - If you change the date/time, also update `assets/ayushi-aman-wedding.ics`.
3. **Venue & Google Maps**
   - Update `venue.name`, `venue.addressLine`, `venue.fullText`, `directionsUrl`, and `embedUrl` in `config.js` and the matching text/iframe in `index.html`.
   - Before sharing widely, open the **Get Directions** link on a phone to confirm the pin drops at the exact hotel/banquet entrance.
4. **Phone Numbers (R.S.V.P. / Contact)**
   - Update `contacts` in `config.js` and the matching `tel:` / `wa.me/` links in the `#contact` section of `index.html`.
5. **Colour Theme (One-Line Switch)**
   - Default is deep wine/maroon (`"wine"`, `#3b0a1d` family).
   - To switch to the sage/emerald engagement look by default, change `theme: "wine"` to `theme: "emerald"` in `config.js` (or change `data-theme="wine"` to `data-theme="emerald"` on `<html>` in `index.html`).
   - Guests can also preview both looks from the discreet toggle in the footer.
6. **Background Music**
   - By default (`music.src: ""` in `config.js`), a gentle, zero-license Web Audio ambient tanpura & harmonic chime plays after a guest taps the wax seal (no 404 requests, zero copyright risk).
   - To use your own licensed track, drop it at **`assets/music.mp3`** and set `src: "assets/music.mp3"` in `config.js`. It starts automatically only after a guest taps the wax seal (so mobile browser autoplay rules are respected).
   - Set `useAmbientFallback: false` in `config.js` to stay silent until you upload an MP3.
   - Music preference is remembered in the guest's browser via `localStorage`.
7. **Adding Couple Photos (Optional)**
   - Export photos as WebP/AVIF (target width `<= 1200px`, `< 250 KB` each), place them in `assets/`, and add `<img loading="lazy" decoding="async" alt="…" />` inside the Hero or Families section.
8. **Regenerating the WhatsApp Preview Image (`1200×630`)**
   - Edit `og-card.html`, then run:
     ```bash
     "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
       --headless --disable-gpu --window-size=1200,630 \
       --screenshot=assets/og-image.png file://$(pwd)/og-card.html
     magick assets/og-image.png -quality 86 assets/og-image.jpg
     ```

## Wishes & Blessings Options

- **Default (`mode: "whatsapp"`)**: Opens a prefilled WhatsApp message to Amit Garg (`9899196991`). Zero backend, zero API keys, zero monthly limits.
- **Optional Email Delivery (`mode: "web3forms"`)**: Sign up for a free [Web3Forms](https://web3forms.com/) access key (250 submissions/month), set `mode: "web3forms"`, and paste your key in `config.js`.

## Privacy

This website has **no backend database, no analytics trackers, and no cookies**. Guest wishes are not stored on the site; by default they are handed off directly to WhatsApp on the guest's device (or forwarded via Web3Forms email if you enable that mode). Only the guest's local music mute/unmute and theme preview preference are saved in `localStorage`.

## Deployment (GitHub Pages)

1. Push commits to the `main` branch of `https://github.com/piyushgoel2808/ayushi-aman-wedding`.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Your live invitation will be available at:
   `https://piyushgoel2808.github.io/ayushi-aman-wedding/`

### Connecting a Custom Domain

1. In **Settings → Pages → Custom domain**, enter your domain (e.g. `ayushiandaman.com`) and save (GitHub automatically commits a `CNAME` file).
2. At your DNS registrar, add these records:
   - **Apex domain (`@`)** — four `A` records pointing to GitHub Pages:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **`www` subdomain** — `CNAME` pointing to `piyushgoel2808.github.io.`
3. Once DNS propagates, enable **Enforce HTTPS** in GitHub Pages settings, and update `og:url`, `og:image`, and `twitter:image` in `index.html` to match your custom domain.

## Notes to Verify Before Sharing

- **Vidaai timing**: `5:00 AM (Taron Ki Chaav Mein)` is listed verbatim under Wednesday, 27th January 2027, though technically 5:00 AM falls on the morning of **28 January 2027**. The `.ics` / Google Calendar end time already extends to `28 Jan 2027, 5:30 AM IST`.
- **Hotel map pin**: Address `12, Mangalam Place, Sector 3, Rohini, New Delhi – 110085` is verified against `sevenseashotel.com` (`~28.70037° N, 77.11491° E`). Please tap **Get Directions** on a mobile phone once to confirm the exact entrance gate.
- **Music licence**: No copyrighted audio file is bundled. If you add `assets/music.mp3`, ensure you hold a licence or use royalty-free audio (see Pixabay Music or CC0 Wikimedia Commons).
