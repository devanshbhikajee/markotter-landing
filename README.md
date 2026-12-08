# Markotter landing page

The website for [Markotter](https://github.com/devanshbhikajee/markotter), a Chrome extension of handy tools for marketers. It's live at [markotter.app](https://markotter.app).

![The Markotter landing page](public/assets/og.png)

Instead of listing features, the page runs the tools on itself. Click or tap the otter and the color picker reads the otter's fur, the font finder names the headline's font, the SEO check reads the page's own title and tags, the UTM builder tags the button's link, and the QR code maker turns that link into a code you can scan.

<img src="docs/phone.jpg" alt="The page on a phone after the tools have run" width="320">

A few things worth knowing:

- The install button links to the [Chrome Web Store listing](https://chromewebstore.google.com/detail/markotter/iiejicfpeclpeclagjnnkfhhmblolfmp).
- Chrome extensions can't be installed on a phone, so there the button says "Send to my computer" and opens the share sheet.
- The site has no analytics, cookies or third-party requests. The extension's privacy policy is at [markotter.app/privacy](https://markotter.app/privacy/).
- It's a static [Astro](https://astro.build) site hosted on [Vercel](https://vercel.com), built with [Claude Code](https://claude.com/claude-code). The brand rules are in [`brand/GUIDE.md`](brand/GUIDE.md).

## Run it locally

You'll need Node 22.

```sh
npm install
npm run dev     # http://localhost:4321, with the brand sheet at /brand/
npm run build   # builds dist/ and checks the CSP
```

## Licence

The code (Astro pages, styles, scripts and configuration) is available under the [MIT licence](LICENSE). The Markotter name, the otter illustrations, the icons, the share image and the page copy are © Markotter and are not covered by that licence. The fonts are under the SIL Open Font License; their licence texts are in [`public/assets/fonts`](public/assets/fonts).
