# Design System V2: Midnight Navy & Platinum

Principle: colour carries information hierarchy, never decoration. Blue is the only accent.

## Colour tokens
| Token | Hex | Use |
|---|---|---|
| --bg | #F7F9FC | page background (primary) |
| --surface / --card | #FFFFFF | cards, white sections |
| --fg | #101827 | headings, primary text |
| --mut | #64748B | secondary text (large text, or on white) |
| --mut2 | #475569 | small secondary text on #F7F9FC (AA 7:1) |
| --line | #E2E8F0 | borders |
| --acc | #477FE5 | accent fills, graphics, large text on navy |
| --acc-ink | #2F5FC4 | accent TEXT on light (5.9:1 on white). #477FE5 is 3.9:1, so it is not used for small text on light |
| --ok | #23866B | success / data stores / measured outcomes |
| --navy | #101827 | dark sections (hero, lab, contact), primary buttons |
Dark theme (`.theme-dark`) re-maps the same tokens: surfaces #152036/#182540, text #F1F5F9, muted #94A3B8, accent text #8DB1F3, success #4FC3A1.

## Section rhythm
hero (navy) > impact (platinum, one navy highlight card) > about (white) > expertise (platinum) > work (white) > architecture lab (navy) > journey (platinum) > philosophy (white) > contact (navy).

## Diagram colour system
data flow = solid blue + moving dot. control flow = dashed slate, static. AI/compute nodes = blue tint. data stores = green tint. gateways/core services = pale blue. control/support = dashed outline. actors = white.

## Typography
- Interface/body: Geist (400/500/600). Mono labels: Geist Mono, uppercase, +0.18em tracking.
- Display: Instrument Serif (400, italic for emphasis) for section headlines and hero emphasis.
- Scale: hero clamp(2.6rem,7vw,5.5rem)/1.04; h2 clamp(2rem,4.5vw,3.5rem)/1.08; body 16-18px/1.65; small 14px; mono label 12px.
- Buttons: navy fill + white text on light; white fill + navy text on dark. 600 weight, 14px.

## Motion
Transform/opacity only. Reveal 0.6s ease-out-quint. Continuous animation (hero canvas, flow dots) pauses off-screen and is disabled for prefers-reduced-motion.
