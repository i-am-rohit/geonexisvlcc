# Geonexis — Image Asset Requirements

The shipped presentation uses typographic/data-driven scenes only (no photography), so it
runs standalone with zero missing-asset errors. To reach the full cinematic brief, generate
and drop in the files below — the layout is already built to accept them as background/cover
media without further code changes.

| File | Scene | Subject | Resolution | Aspect | Prompt |
|---|---|---|---|---|---|
| `amit-portrait.webp` | Meet Amit | Professional Indian field sales executive, confident, approachable, business-casual attire, natural office/outdoor light | 1600×2000 | 4:5 | "Professional Indian field sales executive in his early 30s, business-casual attire, confident and approachable expression, natural lighting, realistic corporate photography, shallow depth of field, cinematic composition, no logos" |
| `amit-retailer-meeting.webp` | The Conversation | Field executive discussing stock with a retail store owner | 1920×1080 | 16:9 | "Professional Indian field sales executive having a business discussion with the owner of a premium cosmetics retail outlet in South Delhi, modern retail environment, natural lighting, realistic corporate photography, cinematic composition" |
| `retail-storefront-aura.webp` | Journey to Retailer / Retail Visit | Exterior of a modern cosmetics retail storefront | 1920×1080 | 16:9 | "Modern cosmetics retail storefront in an Indian business district, clean signage, daytime, realistic architectural photography, cinematic light" |
| `south-delhi-map-texture.webp` | Real-Time Location / Territory | Stylised dark map texture of South Delhi business districts | 2400×1350 | 16:9 | "Minimal dark-mode vector map illustration of a city business district, muted navy tones with cyan road highlights, top-down, no text labels, enterprise data-visualization style" |
| `field-team-grid.webp` (×20 headshots) | One Executive → The Whole Team | Diverse Indian field sales team headshots | 480×480 each | 1:1 | "Professional headshot of an Indian field sales executive, neutral studio background, business-casual, realistic corporate photography" |
| `asm-manager-portrait.webp` | Manager Visibility | Area Sales Manager reviewing a dashboard on a tablet | 1600×1200 | 4:3 | "Indian area sales manager reviewing a field-operations dashboard on a tablet in a modern office, natural light, realistic corporate photography" |
| `hero-atmosphere.webp` | Intro / Closing | Abstract dark navy atmosphere with cyan light trails | 2400×1350 | 16:9 | "Abstract dark navy technology background with subtle cyan and violet light trails, soft depth, enterprise product-launch aesthetic, no text" |

## Guidelines
- No repeated images across scenes.
- Favor natural light and realistic corporate photography over stock-photo staging.
- All portraits: real, candid-feeling expressions — avoid generic stock-model posing.
- Apply subtle Ken-Burns (slow zoom/pan) via CSS `background-size`/`transform` transitions when integrated; the scene containers already support a full-bleed background layer.
