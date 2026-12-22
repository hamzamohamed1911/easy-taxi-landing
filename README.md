# Easy Taxi website

Public website for Easy Taxi: landing page, terms and conditions, and privacy policy.

```bash
npm install
npm run dev      # http://localhost:3000, or: npm run dev -- -p 3100
npm run typecheck
npm run lint
npm run build
npm start
```

- Business details (legal name, contact, dates, law) live in `src/lib/site.ts`. Anything still `null` shows on the site as a highlighted `[placeholder]`.
- Copy `.env.example` to `.env.local` to set the site address and the dashboard sign-in link.
- Colors, font and components follow the operations dashboard (`src/app/globals.css`, `src/components/ui`).
- The terms and privacy text are drafts and need review by a lawyer. Remove the draft notice in `src/components/site/legal-page.tsx` after approval.
