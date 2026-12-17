# UI and UX

## Intent

The interface should feel like an engineering record a recruiter can trust: quiet, specific, and fast to scan. Decoration does not substitute for a clear introduction and real case studies.

## Visual system

| Token | Light | Dark |
| --- | --- | --- |
| Paper | `#f3efe6` | `#141311` |
| Ink | `#1a1814` | `#f4efe6` |
| Muted | `#5e584e` | `#b7b0a4` |
| Line | `#e3d9cc` | `#2e2a24` |
| Accent | `#0f4c5c` | `#e0b489` |

Accent is for links, focus, and the resume button. It is not a gradient and it is not used as a full-bleed banner.

Typography:

- Newsreader for the name, homepage introduction, and case-study titles.
- Geist for UI, navigation, and body copy.
- Body measure about 68 characters. Page max width 1120px. Page padding 20px on a phone, 32px on tablet, 40px on desktop.

## Homepage

1. **Introduction.** Name in serif at display size. Role and a two-to-four sentence summary. Availability and location in muted type. Actions: Download resume (accent button) and email.
2. **Skills.** Groups as headings with inline lists. No icon grid.
3. **Featured work.** Each row is title, year, summary, and the first outcome. The row is a link to the case study. A hairline separates rows.
4. **Contact.** The same links as the header, repeated so a recruiter who scrolled does not return to the top.

Holding state keeps this skeleton. The name line reads "Portfolio record". The summary says the candidate has not added their record yet. Skill and project regions say they are empty. No sample company names appear.

When the fixture flag is on, a full-width banner above the header reads "Fixture content. Not a real candidate."

## Navigation

Desktop and tablet: wordmark, links, theme, resume.

Phone: wordmark, theme, Menu. The menu is a panel of the same links at a comfortable tap size (at least 44px).

## Case study

Desktop and tablet: narrative column and a rail. The rail stays visible while the narrative scrolls (`position: sticky`).

Phone: rail content first, as a compact fact list, then the narrative sections.

Screenshots sit in a single column with a caption (the alt text) underneath. They do not crop into a decorative mosaic.

External links that exist are text buttons: "GitHub" and "Live demo".

## Ask and Fit

Both pages use one column, narrower than the homepage (about 720px).

- Idle copy explains the limit of the tool in one sentence: answers come from the portfolio record.
- The textarea is at least 120px tall.
- Primary submit button: "Ask" or "Compare".
- Loading: the button label becomes "Working" and the result region shows "Checking the portfolio record".
- Success: answer or summary first, then citations or matches, then unknowns, gaps, and talking points.
- Error: a short message and Retry. The textarea keeps the submitted text.
- Fit includes the line "This description is not stored."

## Resume page

Chrome is hidden when printing (`@media print`). On screen, a short note points to Download resume. The document itself is black text on white in both themes so a printed copy stays readable.

## Motion and focus

Hover and open transitions are opacity and a few pixels of translate, 150–200ms. `prefers-reduced-motion: reduce` sets those durations to 0.

`:focus-visible` uses a 2px accent outline with offset. Theme choice is stored in `localStorage` under `portfolio-theme` and applied before paint to avoid a flash.

## Responsive checks

| Width | Expect |
| --- | --- |
| 390 | Menu button, stacked case study, no horizontal scroll |
| 768 | Inline navigation, case-study rail beside the narrative |
| 1280 | Introduction at full display size, featured rows on one line each |
