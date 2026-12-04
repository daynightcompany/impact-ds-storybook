# Component workflow: Figma → Storybook

The repeatable process for adding each new Impact DS component.
The rules the code follows are in [CLAUDE.md](CLAUDE.md); how a change goes in is in
[CONTRIBUTING.md](CONTRIBUTING.md).

## 1. Pick the component + find its node
Find the component's frame in the Figma metadata (or just ask Claude —
it already has the node IDs for everything under Controls).

## 2. Select it live in Figma
Open the Figma design file tab and click directly on that component's
frame to select it. Required every time — the Figma MCP bridge reads
whatever is currently selected, not just a node ID on its own.

## 3. Claude pulls the real design + tokens
Claude calls Figma's design-to-code tool against the selected node,
and checks the result against the real exported token file
(`tokens.css`) — not the tool's own guessed variable names.

## 4. Claude writes the component
Three files per component: `Component.tsx`, `Component.module.css`,
`Component.stories.tsx`. Checked against the mistake list below every
time.

## 5. The files land on a branch
Work on a branch (`feature/<component>`), never on `main`. Claude writes the
files straight into the repo when it runs there, or hands over a batch to apply.

## 6. Rebuild and eyeball it
```
npm run storybook
```
Compare against the Figma screenshot: spacing, color, font, real
interaction (click, tab to it, hover). Check **all three themes**
(Light/Dark/SMAL via the toolbar) and **both Canvas and Docs views** —
they don't always behave identically (see gotchas below).

**Config files need a full restart, not hot-reload.** `.storybook/main.ts`
and `.storybook/preview.tsx` only take effect after Ctrl+C + `npm run
storybook` again. Plain files under `src/` (including `tokens.css`)
hot-reload live — no restart needed.

## 7. Fix-it loop (if needed)
Screenshot anything wrong → Claude fixes → rebuild → recheck.

## 8. Check, commit, push
`npm run check` and `npm test` must pass. Commit on the branch (in GitHub Desktop,
look at the Changes tab for `node_modules/...` or `.DS_Store` junk first) and push.

## 9. Open a pull request
CI runs the checks and the story tests, and Chromatic publishes the branch's
Storybook. Designers review there. A developer reviews the code and edits it
until it satisfies them. A comment that applies to every component goes into
[CLAUDE.md](CLAUDE.md).

## 10. Merge
Merging to `main` publishes the permanent link:
**https://main--6aa129bb6842c110d4d7d0d3.chromatic.com**

---

## Running mistake checklist
- **Icons**: inline SVG with `stroke`/`fill="currentColor"` — never
  `<img>`, never a CSS mask
- **Borders**: `outline` with negative offset, never `border` — a real
  border adds to the element's outer size even with `box-sizing:
  border-box`, unless width/height are explicitly set
- **Typography**: `font-interactive-label-text-*` tokens for any
  interactive control label — not the generic `breakpoint-fontsize-*` scale
- **Sizing**: explicit `line-height` per size, `box-sizing: border-box`,
  padding/gap verified against Figma's actual Hug dimensions — never
  assumed from a token's name alone
- **Fonts**: confirm the referenced font is actually imported in
  `tokens.extras.css` (the generated `tokens.css` has no font import)
  — a missing font fails silently into a wrong-looking fallback, it
  doesn't error
- **Accessibility**: real form controls (Checkbox, Radiobutton, etc.)
  build on the actual native element (`<input>`), visually hidden but
  still focusable
- **Color tokens are not stable by name.** Numbered-suffix tokens
  (`primary-2`, `primary-3`) look like a shade ramp but really mean
  "whatever a specific layer happened to reference" — they can get
  renamed or restructured wholesale when the token collection is
  reorganized upstream. Always re-verify against a fresh Figma pull,
  never assume a name survives.
- **Contrast-paired tokens, not "a light/dark color."** For any icon
  or text sitting on top of `--theme-color-interactive-idle-primary` (a
  colored fill), use the token specifically paired to contrast against
  it — `--theme-color-font-interactive-idle-primary` —
  not a generically "light" or "dark" token. This matters most for
  themes with unusual fill colors (e.g. SMAL's pastel purple), where a
  plain white/black guess can have poor contrast even though it looks
  fine in Light/Dark.
- **Semantic token family matters, not just the value.** Plain text
  beside a control (a checkbox's label) uses `paragraph-body-*`
  tokens; text sitting on a colored fill (a button's label, a pill's
  text) uses `interactive-label-idle-*` tokens. Same color value in
  Light mode can hide this being wrong — it only shows up once another
  mode changes the two families differently.
- **Unverified icon assets**: this file reuses one generic
  circle-outline placeholder in most icon slots. Flag it as an
  assumption per component rather than guessing a "real" glyph from a
  low-res preview.

## Storybook Docs vs. Canvas gotchas
- A custom decorator that wraps `<Story/>` in a styled `<div>` can
  render correctly in Canvas but fail to update in the combined Docs
  page — Docs-embedded stories don't always remount reliably on a
  global change. Prefer the official `@storybook/addon-themes`
  (`withThemeByDataAttribute`) over a custom decorator for anything
  theme-related.
- `@storybook/addon-themes` only supports **one** active theme
  switcher — stacking two `withThemeByDataAttribute` calls silently
  overwrites the first instead of adding a second toolbar item. This
  is a confirmed limitation of the addon itself, not a config mistake.
  The second independent axis, **Breakpoint** (Desktop / Mobile), is a
  `globalTypes` toolbar item plus a small custom decorator
  (`withBreakpoint` in `.storybook/preview.tsx`). It follows the
  addon's own pattern — `useEffect` setting attributes on `<html>`, no
  wrapper `<div>` — so it updates in Docs as well as Canvas. The
  attribute names live in one `MOBILE_ATTRIBUTES` object in
  `src/styles/breakpoint.ts` (shared with the `useBreakpointTokens` hook
  that apps use); update it if a tokens re-export renames them.
  Storybook follows the toolbar, not the preview width, so the Viewport
  tool alone doesn't switch modes.
- Chromatic snapshots Desktop only by default. The stories that show
  the size ladder (Button → `AllVariants`, Label → `AllSizes`) opt into
  a second `mobile` mode with `parameters.chromatic.modes`. Keep it to
  those stories so the snapshot count doesn't double.
- Canvas view's story root is `#storybook-root`; Docs view's embedded
  preview boxes use a different class, `.sbdocs-preview` — a global
  background/color rule needs to target both (with `!important` on
  `.sbdocs-preview`, since Storybook's own docs stylesheet also sets a
  background there).

## Text labels in the Controls panel
Every text a component shows can be typed in the Controls, so a story can be
tested with your own words (button labels, titles, helper text, tab names).
- `.storybook/preview.tsx` handles the plain cases for every story: a prop
  typed `ReactNode` (children, titles) or `boolean | ReactNode` (helper text,
  link, error) gets a **text** field that starts with the component's own
  default text. Selects, radios, colours and dates keep their controls.
- A story that passes a string (`helperText: 'Helper text'`) gets the field
  too. Where a slot is shown, pass its default string rather than `true` (the
  markup is the same); a story about the on/off switch keeps `true`.
- A text `children` is shown in the Controls as what it is, not as the React
  word: `label` unless `CHILDREN_NAMES` in `.storybook/preview.tsx` says
  `title`, `text`, `quote` or `initials` (`labelText` where the component has
  a `label` switch, like Checkbox). The prop in the code stays `children`;
  add a new component to that table when it is not a label.
- A default that lives in the component's code, not as a parameter default,
  is not seen by Storybook: put it in the story's or meta's `args`.
- A list of labels (tabs, chips, countries, rows, fields) is one text field
  with the labels separated by commas: `WithLabels` and `labelList` from
  `src/components/storyLabels.ts`, `args: { labels: 'One, Two' }`. Take
  `labels` out of the args in `render`, so it is not spread onto the component.
- A matrix story (`AllVariants`) takes its texts from the args as well:
  `render: (args) => …` with `pick(args, ['children', 'subtitle'])`.
- Check that typing in each field changes the canvas, and that without
  typing every story still looks the same.
