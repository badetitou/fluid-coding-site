# model.badetitou.fr

An English-language showcase for the Model ecosystem. Static HTML/CSS/JavaScript
with [Web Awesome](https://webawesome.com/) components, no application framework,
remote fonts or tracking.

## Components

Action buttons, project cards, badges and disclosures use `wa-button`,
`wa-card`, `wa-badge` and `wa-details`, respectively.
`ui.js` enhances native HTML after the library loads: without JavaScript,
links, cards and the native FAQ remain available.

The components and their theme are bundled and hosted locally, without a CDN.
Only the components in use and their English translation are imported.
The theme selector and matrix keep their native controls.
CSS variables and the `wa-light` / `wa-dark` classes connect the library
to the themes inspired by badetitou.fr.

After changing `ui.js` or dependencies:

```sh
npm ci
npm run build
```

The esbuild build generates `assets/ui.js`, `assets/ui.css`, third-party
notices and the Web Awesome license. These generated files are versioned:
GitHub Pages can still serve the repository root without a remote build.

## Preview

From the repository root:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open http://127.0.0.1:8080. Relative asset paths also support previews under
the GitHub Pages project path.

## Validate

```sh
node --check site.js
node --check theme.js
npm run build
git diff --check
```

In the browser, test both matrix modes, keyboard selection (Tab, then Enter
or Space), deselection, cells without dependencies or callers, anchor links
and FAQ disclosures. Check for horizontal overflow at 320, 390, 768, 1024
and 1440 px. Also test System, Light and Dark themes, persistence after
reload and live system preference changes in System mode.
Check the English metadata, accessibility labels, interactive messages,
storage-error message and no-JavaScript content.
Check the headline through a complete typing/deleting cycle, pause/resume,
and live changes to the reduced-motion preference. The text below the headline
must not shift as phrases change.

## Headline and readability

The headline leads with "AI moves fast. Read before you trust." Its second
line cycles through three phrases with a typing/deleting effect in `site.js`.
A visible pause/resume control stops the animation; it also stops while the
page is hidden. Reduced-motion mode shows the complete, static first phrase (with a
"Play animation" button to opt in),
and the same headline is available without JavaScript. Screen readers receive
a stable heading rather than individual typed characters. Invisible full
phrases reserve the required space without fixing the heading height.

Main reading text is at least 16 px, with 12–14 px secondary labels rather
than miniature text. The matrix scrolls horizontally within its own labeled,
keyboard-focusable region on narrow screens instead of shrinking symbol names.

## Visual identity and themes

The palette draws from [badetitou.fr](https://badetitou.fr): neutral surfaces,
blue-gray dark backgrounds, rounded cards, and mint, blue and purple accents.
Typography uses a system font stack to avoid remote font requests.
The header, ecosystem map, footer and favicon use the
[official Model logo](https://github.com/badetitou/Model/blob/main/assets/logo.svg),
preserved unchanged in `assets/mark.svg`.

Component colors are CSS variables using `light-dark()`. Without JavaScript,
`color-scheme` follows the device preference. The selector offers System
(the default), Light and Dark. `theme.js` applies a saved preference before
styles load to avoid a flash of the wrong theme. Only this preference is
stored in `localStorage` (`model-theme`). If storage is blocked, the theme
still changes for the current page and a message explains that the choice
cannot be saved.

The social preview PNG is generated from its SVG source. To regenerate it
with librsvg installed:

```sh
rsvg-convert -o assets/social.png assets/social.svg
```

## Deploy

GitHub Pages serves the files at the repository root. `CNAME` declares
`model.badetitou.fr`; `.nojekyll` disables Jekyll processing.

The domain owner must:

1. Create a DNS CNAME record from `model` to `badetitou.github.io` (not to
   a repository path or an `https://` URL).
2. Publish the changes to the branch configured in Pages.
3. Verify the custom domain in Settings → Pages, then enable **Enforce HTTPS**
   once the certificate is available.

The `CNAME` file does not provision DNS or certificates. Local files alone
do not change DNS, remote configuration or deploy the site.

## Content and sources

The page distinguishes the engine from its client tools and explains
the limits of static analysis and syntactic analysis without SCIP.

- [Model: capabilities, languages and numbers](https://github.com/badetitou/Model)
- [Model: architecture and measurement methods](https://github.com/badetitou/Model/blob/main/docs/design.md)
- [Structure: matrix, impact, extension and limitations](https://github.com/badetitou/Structure)
- [fluid-coding: understanding and review workbench](https://github.com/badetitou/fluid-coding)
- [fluid: GraphQL exploration and browser-based analysis](https://github.com/badetitou/fluid)

When checked on December 2, 2026, the deep link
`https://fluid.badetitou.fr/analyse/google/gson` returned HTTP 404 but served
the application: the WASM analysis completed and opened the
`model-wasm://google/gson` source. The SPA fallback status is a fluid deployment
issue, not an issue in this showcase.

The displayed figures are Model's documented measurements on VS Code,
not benchmarks run by this site. The 1–8 ms timings refer to queries on
an already-built, in-memory model, not repository indexing.
Recheck these sources when projects change; do not present planned
features as available.

The matrix is an interactive illustration of a fictional graph defined in
`site.js`, not a Structure screenshot or a real analysis. It supports
keyboard interaction and announces results to screen readers.
Without JavaScript, the showcase content and links remain accessible.
