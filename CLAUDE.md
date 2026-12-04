# Working in this repo (Claude and people)

Impact DS is React 19 + TypeScript, plain CSS Modules, converted from Figma and documented in Storybook. This file is the quality bar. The developers own it: change a rule here and every later component follows it. CI enforces what it can.

## Done means

- `npm run check` (typecheck and lint) and `npm test` (every story is a test) pass.
- The work is on a branch and goes in through a pull request, never straight to `main` (see [CONTRIBUTING.md](CONTRIBUTING.md)).
- It looks and behaves right in Storybook: Day / Night / SMAL, Desktop and Mobile, Canvas and Docs, with the keyboard.

## Structure

- One folder per component in `src/components/<Name>/`: `<Name>.tsx`, `<Name>.module.css`, `<Name>.stories.tsx`. Story-only demo content goes in `<Name>.samples.tsx`.
- Parts shared by several components live next to the owner (`Field/`, `Popup/`, `Icon.tsx`).
- Styling is plain CSS Modules. Colors, spacing, radii, type and shadows come from tokens (`var(--…)`), never typed by hand.
- `src/styles/tokens.css` is plugin output and is replaced as-is. Hand-written additions go in `tokens.extras.css` and `tokens.text-modes.css`.
- Mobile is a mode, not a media query: `data-breakpoint="375-mobile"` on `<html>` switches the tokens (and a few component rules), see `src/styles/breakpoint.ts`.

## Components

- Props follow the Figma component's properties (`hierarchy`, `size`, `icon`) so Figma and code stay easy to compare. `children` is the main text.
- Native elements first (`<button>`, `<input>`, `<a>`). Checkbox, Radiobutton and Switch build on the real `<input>`, visually hidden but focusable. Roles and `aria-*` only where a native element cannot do the job.
- Text that is hidden (icon-only Button, Checkbox and Radiobutton without a visible label) stays as the accessible name.
- Icons are inline SVG in `currentColor`. Borders are drawn with `outline`, not `border`. More of these rules: "Running mistake checklist" in [WORKFLOW.md](WORKFLOW.md).

## Stories

- Sample content uses only the texts and placeholders that exist in Figma. No invented copy.
- Every text a component shows can be typed in the Controls panel. How: "Text labels in the Controls panel" in [WORKFLOW.md](WORKFLOW.md).

## Open decisions for the dev team

These are choices the code makes today that developers may want to change:

1. **Prop names.** They mirror Figma (`icon: 'False' | 'Leading' | 'Trailing' | 'Only'`, `hierarchy: 'Primary'`). The alternative is an idiomatic API (`variant`, `iconPosition`) with Claude mapping Figma onto it.
2. **Token CSS.** Every component file imports the token stylesheets itself. Moving that to one entry point means consumers import tokens once.
3. **Packaging.** The repo is a private app plus Storybook: no `src/index.ts`, no library build, no `exports`.
4. **Formatting.** None is enforced. Pick a formatter, run it once, add it to CI.
5. **Accessibility gate.** It reports only (`a11y.test: 'todo'` in `.storybook/preview.tsx`): several stories fail color contrast with the current palette. Setting it to `'error'` needs palette changes from design.
6. **Stricter TypeScript.** `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes` are off.
