# Markotter brand guide

The brand comes from the landing page (`src/pages/index.astro`). This guide is the short written version. The full reference, with live specimens, is the brand sheet at http://localhost:4321/brand/ (`src/dev/brand.astro`). It only exists under `npm run dev` and is never deployed.

## Files

| File | What it is |
| --- | --- |
| `tokens.css` | The single source of truth: color, type, space, radii, shadows, motion, grid, layers. Change a value here and every page that uses it follows. |
| `base.css` | Font files, reset, body, paper grain, focus ring, text selection, icon sizing. |
| `components.css` | Felt button, tags, pins, outline, magnifier, search-result card, QR tile, click cue. Visible at rest; entrances only run inside a `.reports` scope. |
| `sprite.svg` | Five tool glyphs and the control icons. Glyph colors read `--glyph-*` tokens. |
| `../public/assets/icon/` | The extension's toolbar icon at 16, 32, 48 and 128px (copied from the extension's `public/icon`). |
| `../src/dev/brand.astro` | The brand sheet (dev only). |

Pages import them in this order: `tokens.css`, `base.css`, `components.css`, then the page's own `<style is:global>`. Page rules of equal specificity win. The sprite is imported with `?url`, so its address is hashed.

## Tokens come in three layers

1. **Primitives** describe a material: water (`--water-*`), fur (`--fur-*`), paper (`--paper-*`) and signals (`--signal-*`).
2. **Roles** say what a color is for: `--bg`, `--text`, `--text-soft`, `--accent`, `--accent-text`, `--focus`, `--surface-tag` and the rest.
3. **Component values** belong to one part: `--felt-*`, `--loupe-*`, `--glyph-*`.

Write pages against roles. Reach for a primitive only when a new role is needed, and add that role to `tokens.css`.

## Color

- The page is water (`--water-tide`) with deep ink text (`--water-ink`). Readouts sit on foam. Search results and the QR tile sit on white paper.
- Orange belongs to the fur and the button. The felt button is the only orange control and there is one per screen.
- Orange is never text on water (4.18:1). The part of a UTM link Markotter wrote (the values) is `--accent-text` (rust) on foam, 5.34:1. Picked hex values stay in ink.
- Pass and fail are shown by a tick or a cross as well as color.
- Every pair the brand uses is in the contrast table on the sheet, computed live from the tokens. All 18 pass, and the two "never" pairs are listed so nobody reaches for them.

## Type

- **Fraunces** speaks: the headline, the lead, the cue, the brand name and the button.
- **Bricolage Grotesque** reports: tags, cards, labels and numbers. It loads after the page is idle, so the first screen needs only Fraunces.
- Hex values and UTM strings use the system monospace (`--font-value`).
- These are the only two font families. Sizes come from the `--type-*` scale. The display size scales with both width and height, so the headline fits one screen.
- Sentence case everywhere. US spelling.

## Space, corners, depth

- Spacing steps are 4, 8, 12, 16, 24, 32, 48 and 64px (`--space-1` to `--space-8`). The page gutter is `--gutter`.
- There are three corner radii plus round: 6px for outlines, 10px for tags and tiles, and 16px for cards and the button.
- There are three shadows: `--shadow-tag`, `--shadow-card` and `--shadow-lift`, used for the magnifier and the button.
- The 32px measuring grid (`--grid-measure`) appears only while the tools run.

## Motion

- Things settle with a slight spring (`--ease-spring`). Readouts glide in (`--ease-glide`), and the magnifier travels on `--ease-travel`.
- The whole run takes about 8 seconds. Each tool finishes before the next starts, and every readout stays until the visitor turns the tools off.
- With reduced motion, everything appears in its final state at once. The magnifier does not travel and the cue does not nudge.

## Layout

- Everything fits one screen, with no scrolling, on every device.
- Desktop: the pitch is on the left and the otter on the right.
- Tablets get the same page and the same tool order, using Tap instead of Click.
- Phones stack the pitch above the otter. Each readout shrinks to a glyph and its value.
- The button follows the device, not the width:
  - phones and tablets get "Send to my computer", which opens the share sheet
  - desktops and Chromebooks get "Add to Chrome"

## Components

- **Felt button:** a real link to the Chrome Web Store. It reads "Add to Chrome" on desktops and Chromebooks, and "Send to my computer" on phones and tablets. Until the listing is live, the desktop button reads "Coming soon to Chrome" and isn't a link; it is never "coming soon" after launch.
- **Tag:** shows what a tool reports, in this order: the glyph, the tool name, then the value.
- **Pin:** a picked color, with its hex. The dot sits exactly on the pixel it was read from.
- **Outline:** a 1.5px dashed box around the element a tool read.
- **Magnifier:** the real 9×9 pixels from under its center.
- **Search-result card:** the page as a search engine would list it, followed by four checks.
- **QR tile:** a real, scannable code for the tagged link.
- **Click cue:** one handwritten note with a drawn arrow pointing at the otter. It never appears more than once on a screen.

Each component does its tool's real job on the real page. None is decoration.

## The otter

There are three images, `otter-wave`, `otter-peek` and `otter-peek-small`. Ask before making or commissioning new otter art.

- **Wave** is the hero. It rises from the bottom edge of the screen and is the control that runs the tools. Show it 150–340px wide. The screen edge may crop up to 20% of its height, but the head, both paws and the belly always stay in view.
- **Peek** shows the head and paws over a ledge, such as a card, a frame or an image edge. Show it 96–320px wide. The paws always rest on something.
- **Peek, small** is the brand mark. It always appears with the wordmark. Show it 28–80px wide. Keep clear space equal to the ears' height on every side. Below 28px, use the toolbar icon instead.
- **Never:**
  - a floating head
  - recoloring, rotating, mirroring or stretching it
  - placing it on orange
  - speech bubbles, or a "he" who narrates
  - outlines, except the focus ring that traces its silhouette

## Icons

- **Tool glyphs** are filled shapes on a 40-unit canvas, in the fur tones and cream.
  - Sizes: 20px in tags, 36px in the extension launcher, and 48px or more in marketing images. Never below 20px.
  - They are the same drawings the extension uses.
- **Control icons** are 1.5px line icons on a 20-unit canvas, in the text color. An icon-only button always has an accessible name.
- **The toolbar icon** is Peek on a flat `--fur-tile` square. Glyphs identify tools; the toolbar icon identifies Markotter. Never put a glyph inside the icon.

## Voice

Say what it does, in the words a marketer uses, and stop. Be specific: "55 characters", not "optimized". No jokes or clever taglines in headlines or body copy. No exclamation marks.

| Before | After |
| --- | --- |
| Close five tabs. | Handy marketing tools in one Chrome extension. |
| He sits in your Chrome toolbar and never asks for your email. | No account. No tracking. |
| Chrome extension, arriving soon. | Add to Chrome |
| Everything in this window works. Go on, poke it. | Click the otter to run its tools on this page |
| Identify colours | Pick a color |

Tool names: **Color picker, Font finder, SEO check, UTM builder, QR code maker.** The product is always **Markotter**.

## The extension

The extension sits on other people's pages, so its own interface uses a paper background instead of water. It shares the fur colors, the tool glyphs, the otter and the voice.
