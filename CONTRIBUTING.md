# Contributing

## Set up

```bash
npm ci
npx playwright install chromium   # once, for npm test
npm run storybook                 # http://localhost:6006
```

## How a change goes in

1. **Branch** from `main` (`feature/<component>`). Nothing goes straight to `main`.
2. **Build or change the component.** Designers can do this with Claude, following [CLAUDE.md](CLAUDE.md) and [WORKFLOW.md](WORKFLOW.md).
3. **Check locally:** `npm run check` (typecheck and lint) and `npm test`. Every story is a test: it renders, runs its `play` interactions and reports accessibility findings.
4. **Open a pull request.** CI runs typecheck, lint, both builds and the story tests. Chromatic publishes the branch's Storybook and shows visual changes.
5. **Design review** in Storybook: look, states, Mobile, themes. Feedback is fixed on the same branch, with Claude or by hand.
6. **Code review** by a developer. Edit until it satisfies them, then merge. A merge to `main` publishes the permanent Storybook link.

A review comment that applies to more than one component belongs in [CLAUDE.md](CLAUDE.md) as a rule, so the next component starts from it.
