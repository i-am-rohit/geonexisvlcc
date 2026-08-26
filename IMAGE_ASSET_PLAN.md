# Geonexis — Image Asset Plan

Central mapping lives in `public/js/assets.js` (`presentationAssets`).
Replace any file in `public/images/` without changing scene code.

Shipped WebP files are already wired. Generate the remaining items below
to deepen human coverage — do not use Unsplash in the final deck.

| filename | scene | purpose | aspect | dimensions | prompt |
|---|---|---|---|---|---|
| `amit-portrait.webp` | Meet Amit / Executive 360 | Hero portrait of Amit | 3:4 | 1200×1600 | Professional Indian male field sales executive in his early 30s, modern smart business-casual attire, confident approachable expression, cinematic soft daylight, shallow depth of field, premium enterprise advertising photography, no logos, no text. |
| `amit-field-phone.webp` | Login / Plan / Checkout | Executive in market checking the app | 16:9 | 1920×1080 | Professional Indian male field sales executive in his early 30s standing in a premium South Delhi retail district while checking a smartphone, natural confident expression, realistic commercial photography, cinematic daylight, shallow depth of field, no logos. |
| `retail-storefront-aura.webp` | Journey / Retail Visit | Aura Beauty Store exterior | 16:9 | 1920×1080 | Modern cosmetics and wellness retail storefront in an Indian business district, cinematic daylight, glass facade, no readable brand names, enterprise architectural photography. |
| `amit-retailer-meeting.webp` | Conversation / Transcript | In-store sales discussion | 16:9 | 1920×1080 | Professional Indian field sales executive having a business conversation with a retailer inside a modern premium beauty store in South Delhi, products on shelves, natural expressions, cinematic lighting, no logos. |
| `retail-products-shelf.webp` | Sales Intelligence | Product context | 16:9 | 1920×1080 | Close-up of premium beauty products on a modern retail shelf, cinematic lighting, no readable brand names. |
| `asm-manager-dashboard.webp` | ASM Dashboard | Manager reviewing field ops | 16:9 | 1920×1080 | Professional Indian sales manager viewing a dark workforce analytics dashboard on a large monitor in a premium corporate office, cinematic lighting, no readable UI text, no logos. |
| `hero-atmosphere.webp` | Intro / Final / Closing | Cinematic void | 16:9 | 2400×1350 | Abstract dark navy technology atmosphere with subtle cyan and violet light trails, enterprise product-launch aesthetic, no text, no logos. |
| `exec-neha.webp` | Leaderboard / Team | ASM / executive portrait | 1:1 | 800×800 | Professional headshot of an Indian woman sales leader in her early 30s, business-casual, dark studio, natural expression, no logos. |
| `exec-rahul.webp` | Leaderboard / Team | Executive portrait | 1:1 | 800×800 | Professional headshot of an Indian man field executive in his early 30s, business-casual, dark studio, no logos. |
| `exec-pooja.webp` | Leaderboard / Team | Executive portrait | 1:1 | 800×800 | Professional headshot of an Indian woman field executive in her late 20s, business-casual, dark studio, no logos. |
| `exec-vikram.webp` *(missing)* | Leaderboard | Rank 5 portrait | 1:1 | 800×800 | Professional headshot of an Indian man field executive in his mid-30s, beard, business-casual, dark studio, natural expression, no logos. |
| `amit-travelling.webp` *(missing)* | Journey | Transit between outlets | 16:9 | 1920×1080 | Indian field executive walking through a South Delhi commercial street in morning light, phone in hand, cinematic documentary photography, no logos. |
| `amit-entering-store.webp` *(missing)* | Retail Visit | Arrival beat | 16:9 | 1920×1080 | Field executive entering a premium beauty retail store in South Delhi, doorway depth, cinematic light, no logos. |
| `leadership-review.webp` *(missing)* | GT / Leadership | Leadership reviewing analytics | 16:9 | 1920×1080 | Small Indian leadership team reviewing a large field-operations wall display in a premium boardroom, cinematic lighting, no readable dashboards, no logos. |
| `south-delhi-map.webp` *(missing)* | Territory / Heatmap | Stylised territory texture | 16:9 | 2400×1350 | Minimal dark-mode vector map of a city business district, muted navy with cyan roads, no labels, enterprise data-visualization style. |
| `field-team-grid.webp` *(missing, ×12)* | Team mosaic | Additional headshots | 1:1 | 640×640 | Professional headshot of an Indian field sales executive, business-casual, dark studio, natural expression, no logos. Vary age, gender, and region. |

## Integration rules
- Paths only change in `presentationAssets`.
- Prefer WebP, max ~200 KB for 16:9 hero frames.
- Ken Burns is applied via `.ken-burns` on `.scene-bg`.
- If a file is absent, scenes still render (gradient / initials fallback).
