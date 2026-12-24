# Royal Indian Digital Wedding Invitation

A mobile-first, animated digital wedding invitation website built with **HTML, CSS, and Vanilla JavaScript** — inspired by the royal Indian wedding scroll design.

## Features Included

1. **Interactive Scroll-Unroll Cover Screen** with Ganesha wax seal (starts background music on tap)
2. **Hero Palace Scene** with hanging marigold toran, bells, couple names, and floating petals
3. **Blessings & Family Section** with Lord Ganesha emblem, Sanskrit shloka, parents, and elders framed by peacocks
4. **Live Wedding Countdown** (Days, Hours, Minutes, Seconds)
5. **Good to Know Cards** (When + Add to Calendar `.ics`, Where + Google Maps, Dress code)
6. **Carved Temple Door Reveal** opening smoothly to reveal *Our Story*
7. **Wedding Celebrations** (Mehndi, Sangeet, The Wedding with Baraat/Varmala/Pheras/Vidaai timeline, Reception)
8. **Photo Gallery Carousel + Lightbox** with swipe support
9. **RSVP Form** (attendance selector, song requests, message; saves to `localStorage` and supports optional online endpoint)
10. **Wedding Hashtag Card** with one-click copy
11. **Thank You & Share Footer** (Copy link, WhatsApp, Email, SMS, Native Share, QR Code modal)
12. **Background Music Toggle** (plays `assets/music/wedding-music.mp3`, or falls back to a gentle built-in Indian ambient drone & chimes)

## How to Customize with Your Real Details

Open **[`js/config.js`](js/config.js)** — every single detail is in one place:

- Bride & groom names and parents' names
- Sacred invocation & shloka
- Wedding date (`weddingDateISO`) for the live countdown
- Elders / grandparents names
- Love story paragraphs
- Events (Mehndi, Sangeet, Wedding, Reception) dates, times, venues, and Google Maps links
- Gallery photos (`assets/images/gallery/...`)
- Wedding hashtag & RSVP deadline
- Optional `rsvpEndpoint` (e.g. a Formspree or Google Apps Script URL to collect RSVPs online)

## Adding Music & Photos

- **Music:** Drop an MP3 file at `assets/music/wedding-music.mp3` and set `musicSrc: "assets/music/wedding-music.mp3"` in `js/config.js`. (By default it plays a gentle built-in Web Audio ambient melody with zero 404 errors.)
- **Photos:** Put your photos inside `assets/images/gallery/` and set each item's `image` path inside `js/config.js`.
- **Hero / Event Art:** Set custom image paths inside `assets` or each event object in `js/config.js`.

## Running Locally

Open `index.html` directly in your browser, or right-click `index.html` in VS Code and choose **Open with Live Server**.

## Free Hosting (WhatsApp-Ready Link)

- **Netlify Drop:** Drag and drop the `card` folder onto [app.netlify.com/drop](https://app.netlify.com/drop) to get a live link in seconds.
- **GitHub Pages:** Push this folder to a GitHub repo and enable **Settings → Pages**.
- **Vercel:** Import the folder/repo for instant HTTPS hosting.

## Personalized Guest Links (WhatsApp Tip)

Send every family a personalized greeting automatically by adding `?to=Name`:

```text
https://your-site.netlify.app/?to=Sharma+Family
```

## Collecting Real RSVPs in Google Sheets (Free!)

1. Create a new Google Sheet and add headers in Row 1:
   `Timestamp | Name | Attendance | Guests | Diet | Events | Phone | Email | Song | Message`
2. Open **Extensions → Apps Script**, paste:
   ```javascript
   function doPost(e) {
     const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
     const data = JSON.parse(e.postData.contents);
     sheet.appendRow([
       new Date(), data.name, data.attendance, data.guests,
       data.diet, data.eventsAttending, data.phone, data.email,
       data.song, data.message
     ]);
     return ContentService.createTextOutput("OK");
   }
   ```
3. Click **Deploy → New Deployment → Web App** (Access: *Anyone*), copy the Web App URL, and paste it into `rsvpEndpoint` inside `js/config.js`.

## Phase B: Adding True Looping Video Animations (Optional!)

The invitation already includes a **smart mobile-first video engine** (instant `.webp` poster fallback, auto-pause when offscreen, Data-Saver & reduced-motion guard, smooth fade-in on `canplay`, zero error if missing).

To turn any still illustration into a living video loop:

1. Upload your existing `.webp` artwork from `assets/images/` to **Veo / Kling / Runway / Pika** and generate a **3–5 second seamless muted loop** using these prompts:
   - **`hero-palace.webp` → `assets/videos/hero-loop.mp4`**
     > *"Subtle breeze gently swaying the bride's crimson dupatta and hanging flower garlands, soft golden sunlight rays and drifting rose petals, locked camera, seamless loop, Rajasthani watercolor style."*
   - **`event-mehndi.webp` → `assets/videos/event-mehndi.mp4`**
     > *"Warm afternoon golden breeze softly swaying marigold garlands and pink silk drapes, gentle rose petals falling, couple smiling subtly, locked camera, seamless loop."*
   - **`event-sangeet.webp` → `assets/videos/event-sangeet.mp4`**
     > *"Hanging warm amber lanterns gently swaying and twinkling, subtle golden bokeh sparks floating under starry twilight sky, locked camera, seamless loop."*
   - **`event-wedding.webp` → `assets/videos/event-wedding.mp4`**
     > *"Sacred havan agni fire flickering gently with tiny warm embers, marigold petals drifting softly across the mandap, calm sunset glow, locked camera, seamless loop."*
   - **`event-reception.webp` → `assets/videos/event-reception.mp4`**
     > *"Delicate golden fireworks blooming softly in the night sky, subtle fairy-light twinkle around the floral arch, shimmering reflections on the palace pool, locked camera, seamless loop."*

2. Compress each clip to **< 1.5 MB** for fast WhatsApp mobile loading:
   ```bash
   ffmpeg -i input.mp4 -an -vcodec libx264 -crf 27 -vf "scale=720:-2" -movflags +faststart output.mp4
   ```

3. Drop the `.mp4` files inside `assets/videos/` and set their paths in **`js/config.js`** (`heroVideo` or each event's `video` field).
