# Kollegio Assistant — Counsellor screens: Paper extraction notes

Source: Paper file "Scratchpad" (https://app.paper.design/file/01M0SFD7F75QE5DEAG6GYQX3ZT/1-0), page "Page 1".
All 4 artboards are 1280×768 desktop web screens.

## Global design tokens observed across all 4 screens

Colors (hex, sampled from computed styles across all screens — treat as the shared palette):
- `#132619` — near-black green. Primary text, dark nav/header background, primary button background, dark outlines.
- `#F2EFE5` — warm off-white. Text/icon color on dark backgrounds (nav bar, dark buttons).
- `#F9F7F2` — page background (cream/off-white), also the "content" background behind cards.
- `#FFFFFF` — card/panel backgrounds.
- `#77CC5B` — brand green (logo flower mark accent, "Kollegio template" card tint `#77CC5B1A` @ 10% alpha, selected question chevron/divider dot).
- `#4588E5` — blue accent (avatar circle bg, "Your template" card tint `#4588E51A` @ 10% alpha, numbered chevron icon between Q number and title, "In Progress" status pill bg).
- `#227322` — mid green (used for "Select answer type" placeholder text, filled/selected pill outline+text, numbered circle bg for section "1" in sidebar, active dropzone checkmark).
- `#E54D00` — orange/red (notification badge bg on counsellor 1, "avoid phrases" "!" glyph, bottom marker line on counsellor 3 at 30% alpha).
- `#F23D97` — pink/magenta (star/assistant icon accents, "Merge" and "Improve writing" icon color, "Re-write with context" button bg).
- `#D0D4D1` — light gray border/divider color (card outlines, header bottom border, dashed dividers at 30% alpha of `#132619` i.e. `rgb(19 38 25 / 30%)`).
- `#1326194D` (`rgba(19,38,25,0.30)`) and `#132619A6` (`rgba(19,38,25,0.65)`) and `#132619A3`/`#1326194D` — recurring alpha variants of the ink color for secondary text / faint borders.

Typography:
- Font family used everywhere: `system-ui, sans-serif` (Paper family name "System Sans-Serif"). Available weights: 100–900 (named Ultralight…Black), all non-italic/italic. Every text node observed uses **weight 700 (Bold)** — no other weight appears in these 4 screens.
- A second family "Montserrat" (variable, wght 100–900) is registered in the file's font list but was not found applied to any live text node in these 4 artboards — it appears to be the source font that the "Kollegio"/"assistant" wordmark logos were converted to outlined vector paths from (the logo lockups render as `<path>` SVG shapes, not text elements).
- Common type sizes seen: 32px (page H1), 24px (card/section H2, question number), 20px (document titles, question full-name/email labels), 16px (question body text, nav "Workspace" label, card body), 14px (buttons, small labels, body copy in letter), 12px (micro labels, suggestion card body), 10px (badge digit).
- Letter-spacing: `-0.02em` used on large headings (32px H1, 24px "Writing for {First Name}", 16px "Your Writing Style", 12px suggestion-card copy). Most other text has no explicit letter-spacing (default).
- Line-heights: headings mostly `100%`; body/paragraph text `120%`–`150%`; buttons `140%`.

Recurring container patterns:
- Card border radius: `8px` (choice cards, dropzone card), `12px` (bragsheet editor panels, editor letter panel top corners), `4px` (buttons, badges).
- Card border: `1px solid #1326194D` (i.e. `rgba(19,38,25,0.30)`) is the standard hairline border/outline on white cards; sometimes rendered as `outline: 1px solid` with `outline-offset: -1px` instead of `border` (Paper's way of doing inset strokes).
- Primary button: bg `#132619`, text `#F2EFE5`, `border-radius: 4px` (or `8px` on some), padding `8px 12px`, font 14px/700/140%.
- Secondary/outline button: transparent bg, `outline: 1px solid #132619`, text `#132619`.
- Dashed dividers between question rows: `stroke-dasharray="4 4"`, color `rgba(19,38,25,0.30)`.

---

## counsellor 1 — "How would you like to begin?" (nodeId 1KB-0)

Artboard: 1280×768, background `#F9F7F2`.

### Top nav — "Main navigation - desktop" (1KC-0)
Position: x0 y0, 1280×64. `display:flex; justify-content:space-between; padding: 12px 24px; background:#132619`.

**Logo lockup** ("Assistant - lockup", 1KD-0), 255×24, flex gap 4px:
- Flower/pinwheel mark SVG, viewBox `0 0 24 22.67`, 6 petal paths, fill `#77CC5B` (this exact mark repeats on every screen as the Kollegio symbol). Petal path data (each ~`M23.789 9.085C…Z` etc.) — see full path `d` values captured verbatim in the raw get_jsx dumps; geometrically it's a 6-petal flower built from 6 near-identical curved triangle paths rotated around a center.
- "Kollegio" wordmark, SVG viewBox `0 0 122 23`, fill `#F2EFE5`, rendered as outlined letterform paths (not live text) — 9 path glyphs spelling "Kollegio".
  (Note: counsellor 1's lockup uses "Kollegio" wordmark; there is also a separate `assistant` SVG element referenced in the tree summary at the same position — in practice the visible wordmark text is "Kollegio" per the JSX; treat the lockup as the single green flower mark + "Kollegio" wordmark, both `#F2EFE5`/`#77CC5B` on the dark nav.)

**Profile & notifications** (1L0-0), 108×40, flex gap 16px, centered:
- Notification bell icon button (1L1-0): 32×32, padding 4px. Bell icon SVG viewBox `0 0 17.48 20`, stroke `#F2EFE5`, strokeWidth 2, round caps/joins. Path: `M14.739 6.000C14.739 4.409 14.107 2.883 12.982 1.757C11.856 0.632 10.330 0.000 8.739 0.000C7.148 0.000 5.622 0.632 4.496 1.757C3.371 2.883 2.739 4.409 2.739 6.000C2.739 9.090 1.960 11.206 1.089 12.605C0.354 13.786 -0.013 14.376 0.000 14.541C0.015 14.723 0.054 14.793 0.201 14.902C0.333 15.000 0.932 15.000 2.128 15.000L15.350 15.000C16.546 15.000 17.145 15.000 17.277 14.902C17.424 14.793 17.463 14.723 17.478 14.541C17.491 14.376 17.124 13.786 16.389 12.605C15.519 11.206 14.739 9.090 14.739 6.000ZM11.385 19.000C10.680 19.622 9.753 20.000 8.739 20.000C7.725 20.000 6.798 19.622 6.093 19.000`.
  - Badge (1L5-0): 12×12 circle, positioned `left:20px; top:0px` (absolute, overlapping bell top-right), `background:#E54D00`, `border-radius:32px`, padding 2px, centered. Text "2" — 10px/700, `letter-spacing:0.05em`, `text-transform:uppercase`, color `#F2EFE5`.
- Avatar (1L7-0 → 1L8-0 "Generic Avatars"): 40×40 outer padded to 32×32 inner circle, `background:#4588E5`, `border-radius:40px`. Content is a single-letter monogram text **"M"**, 14px/700/140%, color `#F2EFE5` (NOT an image — plain colored circle + letter, safe to hand-build as CSS).

### Headline (1LA-0)
Text: **"How would you like to begin?"**
Position: centered (`left: calc(50% + 0.5px); translate:-50%`), `top:144px`. Size 413×32.
Style: `font-size:32px; line-height:100%; letter-spacing:-0.02em; font-weight:700; color:#132619; white-space:pre`.

### Card — "Kollegio template" (1LB-0)
Frame "11": position x336 y212, 296×341. `border-radius:8px; overflow:clip; background:#77CC5B1A (10% alpha green tint); border:1px solid #1326194D`.
Children (top→bottom):
1. **Illustration** (1LC-0), SVG "web development…", 250×250 at local (77,122) i.e. inset within the card. 36 vector `<path>` fills, multi-color flat illustration (person at a laptop/browser mockup style). **Exported as vector asset** — see Exported assets below (`illustration-kollegio-template-web-dev.svg`).
2. **Section** (1MD-0) — Title row (1ME-0): text **"Kollegio template"**, 24px/700/100%, color `#132619`; plus an info-circle icon (16×16, viewBox `0 0 13.33 13.33`, stroke `rgba(19,38,25,0.30)`, no fill, path: `M13.333 6.667C13.333 10.349 10.349 13.333 6.667 13.333C2.985 13.333 0.000 10.349 0.000 6.667C0.000 2.985 2.985 0.000 6.667 0.000C10.349 0.000 13.333 2.985 13.333 6.667ZM6.667 9.333L6.667 6.667M6.667 4.000L6.673 4.000`, strokeLinecap/Linejoin round).
   Body text (1MJ-0): **"Use our ready-made brag sheet.\nYou can review, add, or edit any questions or sections."** (line break after "brag sheet."), 16px/700/120%, color `#132619A6` (65% alpha), width 264px.
3. **Button** "Start with template" (1MK-0): `background:#132619; border-radius:4px; height:36px; padding:8px 12px`; label 14px/700/140%, color `#F2EFE5`.

### Card — "Your template" (1MM-0)
Frame "12": position x648 y212, 296×341. `border-radius:8px; overflow:clip; background:#4588E51A (10% alpha blue tint); border:1px solid #1326194D`.
Children (top→bottom — note order differs from card 1: text comes before illustration here):
1. **Section** (1MN-0) — Title (1MO-0): text **"Your template"**, 24px/700/100%, color `#132619` (no info icon on this card).
   Body (1MQ-0): **"Upload the brag sheet format you already use. Kollegio will extract the questions for you."**, 16px/700/120%, color `#132619A6`, width 268px.
2. **Illustration** (1MR-0), SVG "data management…", 250×250 at local (77,122). 85 vector `<path>` fills, multi-color flat illustration (cloud/upload/archive/people theme). **Exported as vector asset** — see below (`illustration-your-template-data-upload.svg`).
3. **Button** "Upload your template" (1P5-0): identical style to card 1's button (`#132619` bg, `#F2EFE5` text, 4px radius, 36px height, 8px/12px padding).

### Divider (1PB-0)
Horizontal rule, SVG, width 1022.5×1, positioned x129 y589.5 (i.e. roughly centered under the two cards, above the upload section). Stroke `#D0D4D1`, `stroke-linecap:round`, no dash (solid line), path `M0,0 L1022.5,0`.

### Section — "Upload a already filled brag sheet" (1P7-0)
Position: centered (`left:calc(50%+0.5px); translate:-50%`), `top:626px`, 740×46, `flex-direction:column; gap:2px; align-items:center`.
- Title (1P9-0): **"Upload a already filled brag sheet"** [sic — "a already" is verbatim in the source], 24px/700/100%, color `#132619`.
- Body (1PA-0): **"Upload a document with your student's information or achievements to begin writing rightaway."** [sic — "rightaway" one word], 16px/700/120%, color `#132619A6`.

---

## counsellor 2 — Bragsheet Template Editor (nodeId 1PD-0)

Artboard: 1280×768, background `#F9F7F2`. **This screen has its own header, not the standard app nav** (no logo/bell/avatar) — confirmed via JSX, matches the task brief.

### Header (1PE-0)
Position: x24 y24 (absolute within artboard, `padding-bottom:16px`, `border-bottom:1px solid #D0D4D1`), width 1232px, `display:flex; justify-content:space-between; align-items:center`.

Left side, gap 16px:
- **Back/home button** ("Frame 1618871963", 1PG-0), 57×29, gap 4px:
  - Symbol icon (1PH-0): same 6-petal Kollegio flower mark, but here rendered `fill:#132619` (dark, not green) — viewBox `0 0 24 22.67`.
  - Home/back icon (1PP-0): 28.8×28.8 box, chevron-left style arrow, viewBox `0 0 14 14`, stroke `#132619`, strokeWidth 1.5, path `M14 7 L0 7 L7 14 M0 7 L7 0`.
- **Separator**: vertical 1×22 line, stroke `#D0D4D1`.
- **Document title** (1PU-0): text **"{First Name}'s Bragsheet Template #1"** (literal placeholder braces), 20px/700/100%, color `#132619`, sits in a row with `border-bottom:1px solid #1326194D; padding-block:2px` (looks like an inline-editable field with underline).

Right side ("Primary actions", 1PW-0), gap 12px:
- **Secondary button** "Save template" (1PX-0): outline `1px solid #132619`, `border-radius:8px`, `height:36px`, `padding:8px 12px`, text color `#132619`, 14px/700/140%.
- **Primary button** "Share template" (1PZ-0): `background:#132619`, `border-radius:8px`, same sizing, text color `#F2EFE5`.

### Left sidebar — section list ("Frame 1618871950", 1Q1-0)
Position: x24 y92, 296×604, `background:#FFFFFF; border-radius:12px; outline:1px solid #D0D4D1; padding:16px; gap:16px; flex-direction:column`.

- **"New section" button** (1Q2-0): 264×32, outline `1px solid #132619`, `border-radius:8px`, centered content, text "New section" 14px/700/140% `#132619`, plus a small plus-icon (18×18, viewBox `0 0 10.5 10.5`, stroke `#132619` strokeWidth 1.5, path `M5.25 0 L5.25 10.5 M0 5.25 L10.5 5.25`).
- **5 numbered section rows** ("Frame 1618871951" list), each row: number badge (24×24 circle) + label + count text, `padding:12px`, `gap:12px`:
  1. **"1" Personal background** — badge filled `background:#227322`, number text `#F2EFE5`; label "Personal background" 16px/700/120% `#132619` (centered, width 153px, text-align:center — this is the *active/selected* row, visually distinct); sub-label "1 Questions" 16px/700/120% `#132619A6`.
  2. **"2" Academic achievements** — badge outline only (`outline:1px solid #132619`, number text `#132619`, unfilled bg); label "Academic achievements" 16px/700/120% `#132619`; sub-label "2 Questions" `#132619A6`.
  3. **"3" Extracurricular activities** — same outline-badge style; sub-label "2 Questions".
  4. **"4" Career goals and personal values** — label uses `-webkit-line-clamp:1` (truncates to one line in a 204px-wide column) — full text is **"Career goals and personal values"**; sub-label "2 Questions".
  5. **"5" Personal achievements/projects** — same truncation pattern; full text **"Personal achievements/projects"**; sub-label "2 Questions".

  All badge circles: 24×24, `border-radius:80px`, `padding:4px`, number text 16px/700/120%.

### Right panel — active section questions ("Frame 1618871952", 1R2-0)
Position: x336 y92, 920×604, `background:#FFFFFF; border:1px solid #D0D4D1; border-radius:12px; overflow:clip`.
- Panel heading (1R3-0): **"Personal background"**, absolute at (23,23), 24px/700/100%, color `#132619`.
- Question list container: absolute at (`left:50%`, `top:71px`, centered, `translate:-50%`), width 872px, `flex-direction:column; gap:16px`.

Each question row pattern: `[number]` `[right-arrow icon]` `[Question title, underlined-field style]` ... `[edit-pencil icon] [drag-handle/dots icon]` on the header line, then a full-width answer-type selector row below (`padding-inline:50px`, text color `#227322`, trailing down-chevron 12×6 icon `#227322`), then a **dashed** divider (`stroke-dasharray:4 4`, color `rgba(19,38,25,0.30)`) before the next question.

- **Q1**: number "1", right-arrow icon (16×16, viewBox `0 0 16 12`, stroke `#4588E5` strokeWidth 2, path `M0 6 L16 6 L10 0 M16 6 L10 12`), title **"Full Name"** (20px/700/100% `#132619`, bottom-border `1px solid #1326194D`), pencil icon + 3-dot menu icon (both `rgba(19,38,25,0.65)` stroke), answer-type row: **"Select answer type"** placeholder (14px/700/140%, `#227322`) + chevron.
- **Q2**: number "2", same arrow icon, title **"Email Address"**, same icon pair, answer-type: **"Select answer type"**.
- **Q3**: number "3", same arrow icon, title **"What aspects of your background, upbringing, or community have shaped who you are and what you value?"** (20px/700/113%, full-width flex-grow field), same icon pair, answer-type: **"Paragraph"** (this one has an actual selected value, not placeholder, still `#227322`).

Note: sidebar says "Personal background" has "1 Questions" but the panel actually shows 3 questions under that heading — recorded verbatim as found in the source file (likely a content/label inconsistency in the design itself, not an extraction error).

Question-row icon assets (all simple vector, reuse across all 3 rows):
- Right-chevron-in-circle-ish arrow (blue `#4588E5`): `viewBox 0 0 16 12`, `M0 6 L16 6 L10 0 M16 6 L10 12`.
- Pencil icon (`rgba(19,38,25,0.65)`): viewBox `0 0 13.5 15`, path `M3.75 3 L3.75 2.4 C3.75 1.56 3.75 1.14 3.913 0.819 C4.057 0.537 4.287 0.307 4.569 0.163 C4.89 0 5.31 0 6.15 0 L7.35 0 C8.19 0 8.61 0 8.931 0.163 C9.213 0.307 9.443 0.537 9.587 0.819 C9.75 1.14 9.75 1.56 9.75 2.4 L9.75 3 M5.25 7.125 L5.25 10.875 M8.25 7.125 L8.25 10.875 M0 3 L13.5 3 M12 3 L12 11.4 C12 12.66 12 13.29 11.755 13.771 C11.539 14.195 11.195 14.539 10.771 14.755 C10.29 15 9.66 15 8.4 15 L5.1 15 C3.84 15 3.21 15 2.729 14.755 C2.305 14.539 1.961 14.195 1.745 13.771 C1.5 13.29 1.5 12.66 1.5 11.4 L1.5 3`.
- 3-dot vertical menu icon: viewBox `0 0 6.75 12`, 6 small circles (2 columns × 3 rows) forming a "more" glyph, stroke `rgba(19,38,25,0.65)`.
- Down-chevron (`#227322`): viewBox `0 0 12 6`, `M0 0 L6 6 L12 0`.

---

## counsellor 3 — "Writing for {First Name}" AI draft config (nodeId 1T3-0)

Artboard: 1280×768, background `#F9F7F2`. **Has the standard app top nav** (matches task brief), but note the logo lockup here is the "Light" variant (icon-only, no wordmark text) — see below.

### Top nav (1T4-0)
Position x0 y0, 1280×64 (note: box model here is `padding-block:12px` on a 64-tall frame, vs 1PE's separate header treatment), `background:#132619; display:flex; justify-content:space-between; padding:12px 24px`.

- **Logo lockup ("Assistant Light", 1T5-0)**, 261×24, gap 4px:
  - Flower mark (same 6-petal `#77CC5B` icon, viewBox `0 0 24 22.67`).
  - Single icon-only mark, 28.8×28.8 box, viewBox `0 0 18 18.73`, stroke `#FFFFFF` (not `#F2EFE5` here), strokeWidth 1.5 — a house/shield outline with an arc underneath (reads like a simplified "verified/home" glyph): path `M18 8.298 L18 15.533 C18 16.653 18 17.213 17.782 17.641 C17.59 18.017 17.284 18.323 16.908 18.515 C16.48 18.733 15.92 18.733 14.8 18.733 L3.2 18.733 C2.08 18.733 1.52 18.733 1.092 18.515 C0.716 18.323 0.41 18.017 0.218 17.641 C0 17.213 0 16.653 0 15.533 L0 8.298 C0 7.724 0 7.437 0.074 7.172 C0.14 6.938 0.247 6.718 0.392 6.522 C0.555 6.301 0.782 6.125 1.235 5.772 L8.018 0.497 C8.369 0.224 8.545 0.087 8.739 0.035 C8.91 -0.012 9.09 -0.012 9.261 0.035 C9.455 0.087 9.631 0.224 9.982 0.497 L16.765 5.772 C17.218 6.125 17.445 6.301 17.608 6.522 C17.753 6.718 17.86 6.938 17.926 7.172 C18 7.437 18 7.724 18 8.298 ZM12.874 11.733 C12.43 13.458 10.864 14.733 9 14.733 C7.136 14.733 5.57 13.458 5.126 11.733` (this is literally a house icon, i.e. "Home").
- **"Workspace" tab** ("Sections" → "Home", 1TR-0/1TS-0), pill-shaped (`border-radius:100px`, `padding:8px 12px`, `height:40px`), contains: document/check icon (18×18, viewBox `0 0 12.75 15`, stroke `#FFFFFF` strokeWidth 1.4, a file-with-checkmark glyph), label **"Workspace"** (16px/700/120%, `#FFFFFF`), a small green dot (4×4 circle, `#77CC5B`, positioned bottom-center of the pill) and a notification badge (12×12 circle, `background:#FF5B4D`, positioned top-right absolute) containing **"!"** (10px/700, uppercase, `#FFFFFF`) — note this is a different badge color/glyph than counsellor 1's bell badge (`#E54D00` / "2").
- **Avatar** (1U1-0 → 1U2-0/1U3-0): same pattern as counsellor 1 — 32×32 circle `background:#4588E5`, monogram **"S"** text 14px/700/140% `#FFFFFF` (color is white here vs `#F2EFE5` on counsellor 1 — minor variant). Not an image.

### Right panel — draft output ("Right", 1U6-0, inside 1U5-0 at x640 y64, 640×704)
- Card (1U6-0's inner "Writer Viewport"): x24 y24 (within the 640-wide column), 592×680, `background:#FFFFFF; border:1px solid rgba(19,38,25,0.30) on left/right/top only; border-top-radius:8px` (bottom is not rounded/bordered — implies it's meant to look like it continues below the fold).
- Placeholder text (1U8-0): **"Your first AI generated draft will appear here..."**, centered, 14px/700/150%, color `#132619A6`, width 528px.
- Bottom fade: a gradient rectangle, `background-image: linear-gradient(180deg, transparent 0%, white 75%)`, 593×128, anchored to bottom of the card (a "content fades out" mask effect, not an image — pure CSS gradient, safe to hand-build).

### Left panel — question config ("Right", 1UA-0, x0 y64, 640×704)
Header row (1UB-0): back-arrow icon (24×24, viewBox `0 0 14 14`, stroke `rgba(19,38,25,0.65)` strokeWidth 2, chevron-left `M14 7 L0 7 L7 14 M0 7 L7 0`) + heading text **"Writing for {First Name}"** (24px/700/113%, `letter-spacing:-0.02em`, color `#132619`).

4 horizontal divider lines at y=67 (solid, `rgba(19,38,25,0.30)`), y=281, y=381, y=483 (these three are dashed `4 4`, same color) — these separate the question groups.

**Question 1** — "1) What overall tone would you like the letter to carry? (Select one)" (14px/700/140%, `#132619`), positioned at (24, 83+0=107 approx; container top 83, label at top:0 of that container), width 592, split into two side-by-side cards each 288px wide:
- Left card "Your Writing Style" (150px tall, `background:#77CC5B1A`, `border:1px solid rgba(19,38,25,0.30)`, `border-radius:8px`): header row with a pencil-in-square icon (18×18) + title **"Your Writing Style"** (16px/700/125%, `letter-spacing:-0.02em`, `#132619`) with a bottom border divider; body text **"Generated letter drafts and suggestions will follow the style defined in your uploaded file."** (12px/700/125%, `letter-spacing:-0.02em`, `#132619A6`); a file-chip row `fil...001.pdf, fil...002.pdf + 1 more` (14px/700/140%, `#227322`, outline `1px solid #132619`, `border-radius:4px`, `height:36px`) with a link/attachment icon; a green-outlined checkbox circle (18×18, `border:1px solid #227322`, filled inner dot `#227322`) top-right — reads as "selected" state.
- Right options list (three pill buttons, each `flex-basis:42px`, `border-radius:8px`, `outline:1px solid #D0D4D1`, `padding:12px`, gap 8px, plus an (empty/unchecked) 18×18 radio circle `outline:1px solid #D0D4D1`):
  1. **"👔 Formal & Academic"**
  2. **"⚖️ Balanced & Neutral"**
  3. **"🧡 Warm & Personal"**
  (14px/700/140%, `#132619`, centered text; none visually marked "selected" — all three show the same unchecked-outline radio style in this state.)

**Question 2** — "2) How long should this letter be?" (288px wide, at top:297): input-like row (`border-radius:8px`, `box-shadow: #D0D4D1 0 0 0 0.5px inset, #D0D4D1 0 0 0 0.5px` i.e. a 0.5px hairline border via shadow, `height:40px`, `padding:12px 16px`, `justify-content:space-between`): placeholder value **"~300"** (14px/700/140%, `#1326194D` — greyed out), trailing label **"Word Count"** (14px/700/140%, `#132619`).

**Question 3** — "3) How strongly do you recommend them?" (288px wide, at left:328 top:297): two pill buttons side by side (each `flex-basis:140px`, `height:40px`, `border-radius:8px`):
1. **"👍 Supportive"** — SELECTED state: `box-shadow:#227322 0 0 0 0.5px inset, #227322 0 0 0 0.5px` (green hairline), text `#132619`.
2. **"💥 Enthusiastic"** — unselected: `box-shadow:#D0D4D1 0 0 0 0.5px inset...`, text `#1326194D` (greyed).

**Question 4** — "4) What areas should we emphasize most?" (full width 517px label, at top:399): 4 pill buttons in a row (`height:40px`, `border-radius:8px`, `padding:12px 16px`):
1. **"Academics"** — unselected (`box-shadow:#D0D4D1...`, text `#132619A6`).
2. **"Leadership"** — unselected.
3. **"Community Service"** — unselected.
4. **"Personal Values"** — SELECTED (`box-shadow:#227322...`, text `#132619`).

**Question 5** — "5) Add any must-have phrases or keywords." (288px, at left:24 top:499): text field showing **"leadership, collaboration, initiative, enthusiasm"** (14px/700/140%, `#1326194D` placeholder-style), `outline:1px solid #D0D4D1`, `border-radius:8px`, `height:40px`; a right-edge fade gradient (`linear-gradient(270deg, white 0%, transparent 100%)`, 64×44) overlaying the text before a **"+"** affordance (`#227322`) at the far right — implies the field is a token/chip input that's scrollable/truncated.

**Question 6** — "6) Add any phrases or words to avoid." (288px, at left:328 top:499): same field style (`outline:1px solid #D0D4D1`, empty this time — no placeholder text visible), same right-edge fade, trailing **"!"** glyph in `#E54D00` right-aligned.

**Bottom actions** (bottom:24px):
- Primary button **"Generate Draft"** at left:497 — `background:#132619`, `border-radius:8px`, `height:40px`, `padding:8px 12px`, text `#F2EFE5` 14px/700/140%.
- Tertiary text link **"Start from Scratch"** at left:24 — no background, text `#227322` 14px/700/140%.

### Bottom edge marker
A dashed horizontal line at y=768 (bottom edge of artboard), full width 1280px, stroke `rgba(229,77,0,0.30)` (i.e. faint orange `#E54D00` at 30% alpha) — likely a Paper annotation/guide line rather than real UI; flag to the engineer as probably not meant to ship.

---

## counsellor 4 — "Alex Johnson, Recommendation letter" finished letter (nodeId 1WP-0)

Artboard: 1280×768, background implied `#F9F7F2` (not explicitly set on root but consistent with other screens; each of the 3 column panels sets its own `background:#F9F7F2` or `#FFFFFF`).

### Top nav (20L-0)
Position x0 y0, 1280×68, `background:#132619; display:flex; justify-content:space-between; padding:16px 24px`.

Left group, gap 24px:
- Flower mark (24×22.67, viewBox `0 0 24 22.67`, `#77CC5B`, same 6-petal shape).
- Icon-only mark (28.8×28.8, viewBox `0 0 18 18.73`, stroke `#FFFFFF` strokeWidth 1.5) — **same house/shield glyph as counsellor 3's nav**, reused here too (`M18 8.298 L18 15.533 C18 16.653...` — identical path data to counsellor 3's mark).
- Vertical separator line (1×22, stroke `#77CC5B` — note: green here, vs `#D0D4D1` gray on counsellor 2's separator).
- Title text: **"Alex Johnson, Recommendation letter"**, 16px/700/120%, color `#FFFFFF`.

Right group, gap 16px:
- **"Re-write with context" button**: `background:#F23D97` (pink), `border-radius:4px`, `height:36px`, `padding:8px 12px`; sparkle/star icon (18×18, viewBox `0 0 15 15`, a 4-point star/sparkle shape, fill `#FFFFFF` with `#F2EFE5` stroke outline); label 14px/700/140% `#F2EFE5`.
- **Status dropdown**: `background:#4588E5`, `border-radius:64px` (pill), `height:32px`, `padding:4px 12px`, gap 8px. Label **"In Progress"** (12px/700/140%, `letter-spacing:0.05em`, `text-transform:uppercase`, `#F2EFE5`) + down-chevron (20×20, viewBox `0 0 10 5`, stroke `#F2EFE5` strokeWidth 1.5).
- **"Download" button**: `background:#F9F7F2` (light, stands out against dark nav), `border-radius:8px`, `height:36px`, `padding:8px 12px`; download icon (18×18, viewBox `0 0 13.5 13.5`, stroke `#132619` strokeWidth 1.5, tray+arrow glyph: `M13.5 13.5 L0 13.5 M11.25 6 L6.75 10.5 L2.25 6 M6.75 0 L6.75 10.5`); label **"Download"** 14px/700/140% `#132619`.

### Center — letter body ("Right", 1WQ-0, x320 y68, 640×700)
Card: x24 y24 within column, 592×676, `background:#FFFFFF`, borders on left/right/top only (`1px solid rgba(19,38,25,0.30)`), `border-top-radius:8px` (bottom open, same "continues below" treatment as counsellor 3's draft panel).

- **Highlight shape** behind part of the text: an SVG path (529×63, at left:calc(50%+0.5px) top:115, i.e. roughly under the 3rd–4th line), fill `rgba(34,115,34,0.10)` (faint green) — this is a **text-selection/highlight bar**, an irregular stepped-rectangle path (`M297,21 L297,0 L529,0 L529,63 L0,63 L0,21 L297,21 Z`) matching the shape of the selected text region, NOT a simple rectangle (it steps to accommodate the multi-line selection). Reproduce as an absolutely-positioned clipped shape or two stacked rects rather than a plain highlight bar.
- **"342 Words" counter** (bottom-left area, at left:478 top:633): letter-spacing icon (16×16, viewBox `0 0 12 12`, stroke `rgba(19,38,25,0.65)`, an "A" with vertical guide lines) + text **"342 Words"** (12px/700/150%, `#132619A6`).
- **Letter body text** (528×147, at 31,31): verbatim —
  > "Dear Members of the Admissions Committee, <br>It is my privilege to recommend Alex Johnson for admission to Amherst College. As Alex's guidance counselor at Greenwood High School, I have had the pleasure of witnessing their extraordinary commitment to their passions, including climate activism, athletics, and academic achievement. Their dedication to making a difference and excelling across various domains makes them a remarkable candidate for your liberal arts program."
  14px/700/150%, `#132619`, `white-space:pre-wrap` (explicit `<br>` after the salutation line).
- **"34%" indicator** (bottom-left, at 31,633): person/cloud icon (16×16, viewBox `0 0 13.33 9.33`) + text **"34%"** (12px/700/150%, `#132619A6`) — likely a "match/fit score" or completion indicator.
- **Inline selection toolbar** (floating popover, at left:calc(50%+60.5px) top:178, `background:#FFFFFF`, `border-radius:8px`, `box-shadow:#00000026 0 0 24px` — soft drop shadow, `outline:1px solid rgba(19,38,25,0.30)`, `padding:9px 12px`): 5 actions separated by 1px vertical dividers (`rgba(19,38,25,0.30)`), each icon 16.2–18px + 12px/700/150% centered label, color `#132619` for icon+label except Merge/Improve which use pink `#F23D97`:
  1. **Lengthen** — icon: 4 horizontal lines, decreasing width (justify text glyph).
  2. **Shorten** — icon: 2 horizontal lines.
  3. **Reword** — icon: diagonal arrow/refresh-like glyph with small orbiting dots.
  4. **Merge** — icon: 4-way arrow/compress glyph, color `#F23D97`.
  5. **Improve writing** — icon: 4-point sparkle/star, fill+stroke `#F23D97`.
- **Bottom toolbar** (144×36, at left:223 top:615, `background:#FFFFFF`, `outline:1px solid rgba(19,38,25,0.30)`, `border-radius:8px`): a row of 5 small icon buttons separated by 1px dividers — bold/text-edit icon, underline/circle icon, strikethrough icon, list/align icon, and a "more" dots-grid icon (all `rgba(19,38,25,0.65)` stroke, no labels — icon-only formatting toolbar).

### Right sidebar — Editor/Suggestions panel ("Right", 1YK-0, x960 y68, 320×700)
Bottom tab bar (3 tabs, `height:36px`, `border-radius:4px`, `background:#FFFFFF`, `outline:1px solid rgba(19,38,25,0.30)`, positioned near bottom y:640):
1. **"Suggestions"** tab (leftmost, x24) — `opacity:0.5` (inactive), map/route icon.
2. **"Assistant"** tab (middle, x117) — `opacity:0.5` (inactive), sparkle icon fill `#F23D97`.
3. **"Editor"** tab (rightmost, x211) — full opacity (ACTIVE tab), pencil-edit icon.
(Tab icons sit slightly above their pill, `top:-10px` offset, as if badge-mounted on the tab's top edge.)

Main card (272×595, at 24,24, `background:#FFFFFF`, `outline:1px solid rgba(19,38,25,0.30)`, `border-radius:8px`):
- Header: pencil icon + **"Editor"** title (16px/700/100%, `letter-spacing:-0.02em`, `#132619`), bottom border `1px solid #D0D4D1`.
- **"Lengthen" suggestion card** (240px wide, at right:15 top:57, `background:#77CC5B1A`, `outline:1px solid rgba(19,38,25,0.30)`, `border-radius:4px`, `padding:12px`, `gap:12px`):
  - Icon + label **"Lengthen"** (12px/700/150%, `#132619A6`) — 4-line "justify" icon same as the toolbar one.
  - Divider (216×1, `rgba(19,38,25,0.30)`).
  - Body text (verbatim): **"Alex's resilience and creativity were evident during the planning and execution of our school's first Zero-Waste Week. Facing logistical challenges, they adapted their approach and enlisted support from both peers and faculty, ensuring that all details were addressed and deadlines were met. This persistence led to a successful, sustainable initiative."** — 12px/700/125%, `letter-spacing:-0.02em`, `#132619`.
  - **"Dismiss"** link — 12px/700/125%, `letter-spacing:-0.02em`, `#132619A6`, `text-decoration:underline`.

### Left sidebar — student facts panel ("Right", 1ZM-0, x0 y68, 320×700)
- **"Alex Johnson"** — 16px/700/100%, `#132619`, at (24,24).
- **"Greenwood High School"** — 14px/700/140%, `#132619A3` (~64% alpha), at (24,40).
- Divider line under the name block at y:76 (`rgba(19,38,25,0.30)`).
- **3 collapsible fact sections**, each: header row (title + count e.g. "1/3", 16px/700/120% `#132619`) + down-chevron icon (9×4.5, simple chevron, `#132619`) + body paragraph (12px/700/125%, `#132619A6`, `white-space:pre-wrap` with blank-line-separated bullet-like paragraphs via `<br><br>`), separated by `1px solid rgba(19,38,25,0.30)` borders, each block `padding:24px`:
  1. **"Academic Achievements1/3"** (label and counter are concatenated with no space in the source — recorded verbatim) at top:76, body: *"Consistently maintained a high GPA, excelling in a rigorous academic schedule.[blank line]Integrated sustainability into both academics and organizing the school's Zero-Waste Week.[blank line]Applied critical thinking to solve real-world environmental challenges."*
  2. **"Extracurricular Activities2/3"** at top:279, body: *"Forward on the Greenwood High soccer team, demonstrating leadership, strategic thinking, and teamwork.[blank line]Actively involved in organizing and leading various school projects related to environmental and community impact."*
  3. **"Personal Achievements3/3"** at top:467, body: *"Alex Johnson comes from a supportive, community-oriented background at Greenwood High School, where environmental awareness and academic excellence are prioritized. Raised in an area with a strong emphasis on sustainability.[blank line]Forward on the Greenwood High soccer team, demonstrating leadership, strategic thinking, and teamwork.[blank line]Actively involved in organizing and leading various school projects related to environmental and community impact."* (note: this 3rd section's body text duplicates the 2nd section's soccer/leadership sentences verbatim — recorded as-is from the source, likely a placeholder-content artifact.)
- **Bottom sticky bar** (from y:616 to bottom, `backdrop-filter:blur(2px)`, `background:#FFFFFFA6` (~65% alpha white over blur), `border-top:1px solid rgba(19,38,25,0.30)`, `padding:24px`):
  - **"Add additional info" button**: full-width, `background:#FFFFFF`, `outline:1px solid rgba(19,38,25,0.30)`, `border-radius:8px`, `height:36px`, plus-icon (18×18, viewBox `0 0 10.5 10.5`, `M5.25 0 L5.25 10.5 M0 5.25 L10.5 5.25`, stroke `#132619`), label 14px/700/140% `#132619`.

---

## Exported image assets (in `/Users/mahnoor/Documents/GitHub/azeem-portfolio/prototypes/MEDIA/019-COUNSELLOR/`)

Both exported assets are **vector illustrations** (Paper stored them as flat SVG path groups, not raster image fills — `get_fill_image` doesn't apply to them, so they were extracted via `get_jsx` and reassembled into standalone, valid `.svg` files rather than hand-copied as raw path data, since each contains 36–85 individual `<path>` fills that would be impractical to transcribe by hand). Both use `viewBox="0 0 250 250"` and can be dropped in directly as `<img src="...">` or inlined.

1. **`illustration-kollegio-template-web-dev.svg`** — 36 paths, multi-color flat illustration (browser/webpage layout theme — person customizing a webpage/image layout mockup). Belongs to: **counsellor 1, Card "Kollegio template"**, node `1LC-0`, rendered at 250×250 inset at local (77,122) within the 296×341 card.
2. **`illustration-your-template-data-upload.svg`** — 85 paths, multi-color flat illustration (cloud/archive/upload/people theme — figures moving boxes/data into a cloud/archive). Belongs to: **counsellor 1, Card "Your template"**, node `1MR-0`, rendered at 250×250 inset at local (77,122) within the 296×341 card.

No other raster or complex-vector illustration assets were found on any of the 4 screens. All avatars are plain colored circles with a single-letter text monogram (not photos): "M" (`#4588E5` bg, counsellor 1), "S" (`#4588E5` bg, counsellor 3) — safe to hand-build as CSS. All other icons across all 4 screens (bell, chevrons, pencils, plus/x, arrows, star/sparkle, document, download tray, formatting icons, etc.) are simple 1–20 path line/fill icons and their full path `d` data is captured inline above — no export needed, per instructions.

## Notable verbatim/typo content to preserve exactly
- "Upload a **already** filled brag sheet" (counsellor 1 section title — grammatical typo in source, kept as-is).
- "…to begin writing **rightaway**." (counsellor 1 section body — one word, kept as-is).
- "{First Name}" and "{First Name}'s Bragsheet Template #1" — literal curly-brace placeholder tokens used as the template-variable convention across counsellor 2 and 3; do not resolve them to a real name.
- "Academic Achievements1/3" / "Extracurricular Activities2/3" / "Personal Achievements3/3" (counsellor 4 left sidebar) — label and fraction-counter are concatenated with no space in the source.
