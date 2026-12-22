# Vedika — Wedding Stories

[Live website](https://vedika-stories-vg24.spiritedfoxglove16.chatgpt.site) · [Wedding Stories](https://vedika-stories-vg24.spiritedfoxglove16.chatgpt.site/#stories) · [Studio enquiries](https://vedika-stories-vg24.spiritedfoxglove16.chatgpt.site/#studio)

A wedding photography portfolio for a Hyderabad studio. Visitors can browse seven styles of photography, compare coverage options and prepare an enquiry for WhatsApp.

![Vedika homepage with a couple silhouetted beneath sunset arches](docs/screenshots/vedika-home.jpg)

## Explore the site

- **Opening scene** — Scroll through a WebGL reflection and a circular portrait reveal. Ambient sound starts only when enabled.
- **Wedding Stories** — Drag, swipe or use the arrow keys while the gallery has focus. Pause the carousel or open a card to compare two photographs.
- **Rituals** — Browse the haldi, henna and mandap scenes. The montage plays a sequence of still photographs.
- **Enquiries** — Enter names, location, date and coverage, then review the draft. WhatsApp opens the studio chat for the visitor to send the message. The site has no booking database.

![Wedding Stories showing three framed photographs and slideshow controls](docs/screenshots/vedika-stories.jpg)

## Run locally

Clone the repository and serve the static files over HTTP so the WebGL texture loads from the same origin.

```sh
git clone https://github.com/Vamshi-2404/vedika-wedding-stories.git
cd vedika-wedding-stories
python -m http.server 8000 --directory dist
```

Open [localhost:8000](http://localhost:8000). On Windows, use `py` if the Python launcher is installed. No npm dependencies or API keys are required.

## Project files

| Path | Purpose |
| --- | --- |
| [dist/index.html](dist/index.html) | Page sections, navigation and contact links |
| [dist/style.css](dist/style.css) | Responsive layouts, typography, motion and reduced-motion rules |
| [dist/app.js](dist/app.js) | Gallery, photo viewer, slideshow, Web Audio and enquiry form |
| [dist/water.js](dist/water.js) | WebGL shaders and scroll progress |
| [dist/](dist/) | Photos and locally hosted Cormorant fonts |
| [docs/screenshots](docs/screenshots/) | Desktop captures used in this README |
| [vercel.json](vercel.json) | Static deployment configuration |

## Customise and deploy

Edit the `shoots` array in `dist/app.js` to change the story sequence. Each entry references two positions in the `images` array. Keep the matching `desc` text in sync. Update the phone and WhatsApp links in both `index.html` and `app.js` before using the site for another studio.

Import the repository into Vercel using the repository root and the Other framework preset. The project serves `dist` directly. Check the story controls, reduced-motion preference and WhatsApp draft after publishing.

## Credits

Developed by [Gundagoni Vamshi](https://github.com/Vamshi-2404). The gallery uses sample photography. See [photo sources](PHOTO-SOURCES.md) and the [SIL Open Font License](dist/OFL.txt) for the bundled fonts.
