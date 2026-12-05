# Date Creator — ornate graphics library

Design assets only. Nothing here is wired into the app (`index.html` at the repo root is unchanged), and the approved raster crest in `brand-crest.svg` is untouched. These vectors are meant to sit next to that crest, not replace it.

Open `index.html` in this folder for the specimen sheet: every asset on burgundy, ivory and charcoal, plus an "in context" mock. Rendered previews are in `previews/`. Start with `previews/overview.png`.

## Palette

| Token | Hex | Use |
| --- | --- | --- |
| Burgundy | `#6B0D24` | primary surface, flat ornaments on ivory, icon ink |
| Champagne gold | `#D8B781` | gold-flat ornaments, icons on burgundy |
| Ivory | `#F8F3E8` | light surface, flat ornaments on burgundy |
| Soft blush | `#E7C2C7` | secondary light surface (the duo monogram works here) |
| Rich charcoal | `#2B2B2B` | dark surface, body text |

Metallic gold is a multi-stop `linearGradient` (`#7A5824 → #8A6428 → #C9A15C → #D8B781 → #F1DCAA → #D8B781 → #B8893F → #946B2E → #6E4E1E`). It sits under a dark bevel edge (`#5C3F16`) and an SVG lighting filter (diffuse shading, specular sheen and a soft drop shadow), so the gold reads as embossed leaf on both burgundy and ivory.

## Variants

Most ornaments come in four files, `<name>-<variant>.svg`:

| Variant | Looks like | Use on | When |
| --- | --- | --- | --- |
| `gold` | embossed metallic gold, ruby jewels | burgundy, ivory, charcoal | hero, headers, cards, about 48 px and up |
| `gold-flat` | single `#D8B781` | burgundy, charcoal | small sizes, dense UI, low-power contexts |
| `burgundy` | single `#6B0D24` | ivory, blush | print-like accents on light surfaces |
| `ivory` | single `#F8F3E8` | burgundy, charcoal | knock-out accents on dark surfaces |

In the flat variants, jewels are cut out with a thin engraved outline (an SVG mask), so they still read in one colour.

## Assets

| Folder | Files | Notes |
| --- | --- | --- |
| `dividers/` | `divider-heart` (600×60), `divider-dot-heart` (600×48), `divider-crown` (600×64), `divider-filigree` (600×80, ruby centre) | Set the width in CSS and let the height follow. Heart and dot-heart are fine down to about 240 px wide. Use filigree and crown at 320 px and up. |
| `corners/` | `corner-filigree` (160×160, top-left), `frame-card` (360×520 card frame, crown and heart cartouche at top, ruby at bottom), `frame-9slice` (240×240) | See "Frames" below. |
| `crest-parts/` | `crown` (120×82), `heart-frame` (400×380, open centre), `crowned-heart` (400×400, crown seated in the notch), `jewel-lozenge`, `jewel-round`, `flourish-left` / `flourish-right` (240×72, to flank a wordmark) | The heart frame's centre is transparent, so a photo or colour can sit behind it. Clip that content with the same heart shape, or let the rim cover the edge. |
| `monogram/` | `monogram-dc` (300×300; gold and three flats), `monogram-dc-duo-gold` (burgundy script, gold crown and laurel; ivory or blush only), `wax-seal-burgundy`, `wax-seal-gold` (260×260) | The letters are hand-drawn vector paths, not a font. |
| `laurel/` | `laurel-wreath` (320×206, open at top), `laurel-branches` (400×140) | |
| `icons/24/`, `icons/48/` | 24 icons per size, plus `sprite-24.svg` and `sprite-48.svg` | See "Icons" below. |
| `patterns/` | `damask-gold-on-burgundy.svg` (120×160 half-drop tile, gold at 9%), `damask-solid.svg` (same tile, opaque), `linen-ivory.svg` (96×96 paper or linen) | All tiles are seamless. |
| `badges/` | `badge-<label>-burgundy` (for ivory surfaces), `badge-<label>-ivory` (for burgundy surfaces) | See "Badges" below. |
| `app-icons/` | `app-icon-crowned-heart` (burgundy), `app-icon-monogram` (ivory), each as a rounded preview and a `-square` full-bleed master, 1024×1024 | Submit the `-square` files to the stores; iOS and Android apply their own masks. The crowned heart is a simplified vector composition. It deliberately leaves out the couple and landscape scene in the approved crest. |

### Frames

The corner piece is the top-left corner. Mirror it for the other three:

```css
.corner { position:absolute; width:64px; height:64px; background:url(corners/corner-filigree-gold.svg) 0 0/contain no-repeat; }
.corner.tr { right:0; transform:scaleX(-1); }
.corner.bl { bottom:0; transform:scaleY(-1); }
.corner.br { right:0; bottom:0; transform:scale(-1); }
```

`frame-card-*.svg` is drawn for a 360:520 card. Use it as `background: url(...) center/100% 100%` on a card with that aspect ratio. At other ratios the corners distort, so use the 9-slice frame instead.

`frame-9slice-*.svg` works with `border-image` at any size. Each corner fills an 80-unit slice, and the edges are plain straight lines, so they stretch cleanly:

```css
.panel { border: 48px solid transparent;
         border-image: url(corners/frame-9slice-gold.svg) 80 / 48px stretch;
         background: #F8F3E8 border-box; }
```

`border-image` does not repeat the crown cartouche. If you want it, position `crest-parts/crown-*.svg` absolutely at the top centre.

### Icons

- They are drawn on a 24 grid with a 1.75 stroke, round caps and joins, and no fill. The 48 versions are the same geometry ×2 with a 2.5 stroke, a deliberately lighter display weight for category tiles that matches the board's thin line style.
- Stroke is `currentColor`, so CSS sets the colour: `.icon { color: #6B0D24 }`, or `#D8B781` on burgundy.
- Inline them, or reference the sprite: `<svg class="icon" aria-hidden="true"><use href="icons/sprite-24.svg#dc-icon-map-pin"/></svg>`. Each standalone file has a `<title>`. When an icon sits next to a visible text label, add `aria-hidden="true"` instead.
- Brand set: `love-connection`, `adventure`, `food-drink`, `plan-together`, `create-memories`.
- UI set: `home`, `explore`, `search`, `saved`, `build`, `dates`, `profile`, `map-pin`, `clock`, `parking`, `lock`, `shuffle`, `share`, `filter`, `star`, `calendar`, `weather`, `close`, `chevron`. For left or down, rotate `chevron` with CSS.

### Badges

- Labels: `your-date-idea` (the primary recommendation label), `date-idea`, `curated`, `checked`, `new`, plus time-aware variants `this-morning`, `this-afternoon`, `tonight` and `this-weekend`. Recommendations are not evening-only, so don't default to "Tonight".
- `checked` is a visual label only. Show it only for venues that have recorded verification evidence. Never use it to imply verification that hasn't happened.
- Badge text is SVG `<text>` with a `'Cormorant Garamond', Georgia, serif` stack and `textLength` fitting, so it renders in any serif without overflowing. For localisation or user-sized text, put real HTML text over a frame instead.

### Patterns

```css
.surface-burgundy { background:#6B0D24 url(patterns/damask-gold-on-burgundy.svg) 0 0/120px 160px; }
.surface-ivory    { background:#F8F3E8 url(patterns/linen-ivory.svg); }
```

If you want a different strength, use `damask-solid.svg` on a pseudo-element with CSS `opacity`. The linen tile includes a stitched `feTurbulence` grain. It is rasterised once per tile and cheap to draw, but on very low-end devices a flat ivory fill is an acceptable fallback.

## Technical notes

- Each file has a clean `viewBox`, a `<title>`, no external references and no embedded rasters. Every `id` is prefixed `dco-` (sprite symbols use `dc-icon-`) and includes the asset and variant, so several assets can be inlined on one page without collisions.
- Symmetric ornaments are drawn once and mirrored with `<use>` transforms, so both halves match exactly.
- Files are generated. Edit the generator, not the SVG output:
  - `tools/lib.mjs`: geometry. Bezier and curvature-driven spiral centrelines are offset by a width profile into filled thick–thin outlines.
  - `tools/motifs.mjs`: motif generators (scrolls, acanthus tufts, leaves).
  - `tools/parts.mjs`: crown, heart, laurel and the pointed-pen DC letters.
  - `tools/paint.mjs`: the gold gradient, emboss filter, ruby jewels and variant writer.
  - `tools/icons.mjs`: icon paths.
  - `tools/build.mjs`: the assets themselves.
- Rebuild: `node tools/build.mjs && node tools/specimen.mjs && node tools/render.mjs`. Rendering uses Playwright and Chromium at deviceScaleFactor 2. After rendering, `tools/compress_previews.py` palette-compresses the PNGs if Python with Pillow is available. `tools/peek.mjs` renders single files for quick checks.
- Sizes: dividers, corners and badges are 1–40 KB each. The monogram, crowned heart and app icons are 50–80 KB because they hold many small filled shapes. Use the flat variants where bytes matter.

## Known limitations

- The vector gold is a lighting-filter approximation. It does not match the photoreal 3D raster crest in `brand-crest.svg`. Next to that crest, prefer the flat or small ornaments over large metallic vector ones.
- Filter-based emboss depends on the renderer. Chromium, Safari and Firefox all support it, but the exact sheen differs slightly between them. At very small sizes the bevel can look muddy, so use the `gold-flat` files there.
- The acanthus is stylised: tapered lobes that roll into scrolls. It is lighter and less sculpted than the board's carved acanthus.
- The DC monogram is an original interpretation of the board's alternate icon, not a trace of it. Its hairlines are thin below about 48 px, so use the monogram at 64 px and up, and the app icon for anything smaller.
- Badge text depends on the serif fonts installed on the device. The `textLength` attribute keeps the width stable, but the glyph shapes vary.
- None of this has been checked on a real device yet. The previews are headless Chromium renders.

## Licence

Original artwork created for the Date Creator project by its design contributors. All shapes are newly authored and generated by the scripts in `tools/`. No third-party artwork, fonts or tracing of the reference board is embedded. The specimen page loads fonts from `design/mockups/fonts` (SIL OFL) only for display. If those fonts are missing, it falls back to system fonts.
