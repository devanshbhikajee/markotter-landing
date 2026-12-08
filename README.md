# Markotter: landing page

**The website for Markotter, a Chrome extension of handy tools for marketers. Instead of describing the tools, the page runs them on itself.**

🦦 [markotter.app](https://markotter.app) · A project by [Devansh Bhikajee](https://www.linkedin.com/in/devanshbhikajee/) · 2026

![The Markotter landing page](public/assets/og.png)

> This repository is the landing page only. The extension's code is in [markotter](https://github.com/devanshbhikajee/markotter), and its privacy policy is published at [markotter.app/privacy](https://markotter.app/privacy/). The Chrome Web Store listing is in review, so the install button reads "Coming soon to Chrome" until it's approved.

## The idea

Marketing tools are usually sold with a feature list and a few screenshots. This page does a live demo instead.

Click (or tap) the otter, and Markotter's tools run on the page you're looking at:

| Tool | What it does on this page |
| --- | --- |
| Color picker | Reads real pixels from the otter's fur and the button |
| Font finder | Names the headline's actual font, weight and size |
| SEO check | Checks the page's own title, description, H1 and alt text |
| UTM builder | Adds campaign tags to the button's link |
| QR code maker | Turns that tagged link into a QR code you can scan |

Every result comes from the page itself, so the demo is a real one.

<img src="docs/phone.jpg" alt="The page on a phone after the tools have run" width="320">

## Marketing decisions

- **One screen, on every device.** The whole pitch fits without scrolling, from a large desktop down to a small phone.
- **Show, don't tell.** The demo does the job of a feature list, a product video and a screenshot gallery.
- **A button that fits the device.** Chrome extensions can't be installed on phones or tablets, so those visitors get "Send to my computer", which opens the share sheet, instead of an install button that leads nowhere.
- **Plain copy.** The headline says what the product is in seven words: handy marketing tools in one Chrome extension. It names no count, so new tools never make it wrong.
- **Ready to be shared.** A share image, Open Graph and Twitter card tags, and structured data give shared links a proper preview.
- **No tracking.** The site has no analytics, cookies or third-party requests.

## How it's built

- A static site built with [Astro](https://astro.build) and hosted on [Vercel](https://vercel.com), with a strict Content-Security-Policy and security headers in [`vercel.json`](vercel.json).
- The brand system (color, type, the otter and the voice) is in [`brand/`](brand), with the rules in [`GUIDE.md`](brand/GUIDE.md).
- The only dependency is Astro. The QR encoder ([`src/lib/qr.js`](src/lib/qr.js)) was written for this page.
- The whole page is about 390 KB, fonts and images included.
- Designed and built with AI: I set the concept, copy and design direction, and built it with [Claude Code](https://claude.com/claude-code).

## Run it locally

Requires Node 22.

```sh
npm install
npm run dev     # http://localhost:4321, with the brand sheet at /brand/
npm run build   # builds dist/ and checks the CSP
```

## Licence

The code (Astro pages, styles, scripts and configuration) is available under the [MIT licence](LICENSE). The Markotter name, the otter illustrations, the icons, the share image and the page copy are © Markotter and are not covered by that licence. The fonts are under the SIL Open Font License; their licence texts are in [`public/assets/fonts`](public/assets/fonts).
