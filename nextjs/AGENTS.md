# AGENTS.md: nail salon website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page site for a gel nail studio or beauty salon, for clients who book a chair. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. `data-8b-fixed` marks a group whose count the CSS fixes.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, split text spans, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use: `.finishes__stage` `.finishes__head` `.finishes__track` `.finish__photo` (finishes), `.layers__stage` (layers), `.club__stage` (club).
- The top bar and phone menu are one client component, `components/ui/NavBar.tsx`: it uses the classes `is-docked`, `is-floating` and `is-hidden` on `#nav`, the `hidden` attribute on `#site-menu` and `aria-expanded` on `.nav__toggle`. The booking form is `components/ui/VisitForm.tsx`; it shows its thank-you line in `.visit__status`.
- `style={{ '--len': ... }}` on a display line = characters in it, spaces included: `Glaze` is 5. The footer wordmark is sized this way: update it when the name changes.
- The orbs, rings and glass panes are CSS (radial gradients, masks, backdrop blur), not images: recolour them through the colour variables in `styles/`.
- The finishes scene measures the card size and the track's overflow on load and resize, so finish cards can be added or removed. The four layer sheets and the four care notes are timed one by one in the CSS: keep four of each.
- Colours and fonts are variables in the tokens file: `--color-1` #a6968f (light taupe at the upper end of the booking section's gradient), `--color-2` #62504c (page background, the ground of the finishes, artists and club sections), `--color-3` #fbf5f0 (text on dark sections, pale glass edges, button text on the near black fill), `--color-4` #23171a (near black: layers and footer backgrounds, text on light sections, the filled Request a time button), `--color-5` #f2671f (orange of the opening ground, orbs and rings, button hover fill, care note number discs, favicon), `--color-6` #ffc49b (peach: opening ground top, care section ground, finish prices, small labels on dark glass), `--color-7` #98320c (deep ember: dark end of the orb and ring gradients, care note titles), `--color-8` #bcb0a9 (sand: ground of the studio, prices and questions sections). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image` from the metadata in `app/layout.tsx`).
- Book a chair button in the opening and Join at your visit button in the club section: now `#visit`; the owner's online booking page, or keep `#visit` once the form is connected.
- How a set is built link in the opening: now `#layers`; keep, or a page about the owner's process.
- Phone link in the phone menu (`components/ui/NavBar.tsx`), phone and email links in the Talk to us line and the footer: placeholder numbers; the owner's real phone number and email address.
- Instagram link in the footer: now the home page of Instagram; the owner's profile.
- The form in `components/ui/VisitForm.tsx` (fields `name`, `phone`, `finish`, `day`, `note`) sends nothing: in `onSubmit`, post `new FormData(form)` to the owner's service (Formspree or similar) before showing the thank-you line, or delete the form.
- The name Glaze (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (14, Unsplash: opening 1, finishes 6, layers 1, studio 1, artists 4, file 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Location and contacts: "Example Street", London E8, "five minutes from Hackney Central", phone +44 20 0000 0000, hello@glaze.example (studio heading, Visit, menu, footer, metadata).
- Prices: the six finishes "From £42, £52, £48, £45, £50, £68" and the 14 rows of the price sheet, including £3-8 per nail of art, £15 removal, £38 refill, £82 hands and feet.
- Club: "£39 a month", a refill or colour every 21 days, first pick of Saturday tables, 10% off hand-painting and pedicures, pause any month.
- Hours: Tuesday to Friday 10-20, Saturday 9-18, Sunday 11-17, Monday closed in Visit; the footer says Tuesday to Saturday 10-20, Sunday 11-17 and does not match: set one version.
- Team: Mara Osei, Juno Bell, Ines Varga and Theo Lam with specialties and working days, "six tables", "Each artist keeps her own lamp".
- Process claims: sixty seconds of curing per layer, six to nine layers, a set takes fifty to eighty minutes, lasts three weeks, up to four for a bare set.
- Studio details: six tables along one window, a low sofa, talk-free weekday mornings from ten to eleven, pot tea, oat milk and clementines, daylight from nine until four.
- Promises: a glass file etched with initials kept at the studio, free repair of a chipped nail within seven days, "we answer the same day", a call back within the day, card or phone payment only.
- Walk-ins and booking: walk-ins when a table is free, a photo added to the booking note for a custom design, the Best day and Finish options.
- Care advice: cuticle oil at night, one-way filing, gloves, refill before a millimetre and a half of growth.
- Photos and their alt texts: all show other people's work and hands; replace with the studio's own.

## Known limits
- Without JavaScript the phone menu button does nothing, the form does not send anything and the top bar keeps its docked dark text, hard to read over the dark sections; the FAQ rows open natively.
- The footer hours differ from the hours in the Visit section.
- In the finishes scene the frosted bands use backdrop-filter, which is heavy on older phones; five of the six photos are 650 px wide, the Sculpt photo 1140 px.
- The orbs and rings are decorative and cross the edges of the screen on phones by design; text on the club cards and the other glass panes sits on translucent glass, so check contrast after changing colours.
- Without CSS scroll-driven animation support (Firefox today) or with reduced motion on, the scroll animations and the smooth wheel are off: the six finishes sit in a grid of three columns (one on phones), the two club cards stand side by side, the layer sheets, studio photo, orbs, rings and headings rest in place. In Firefox the opening pane and photo still rise in and its rings turn.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Glaze left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `mist` #a6968f, `secondary` #62504c, `neutral` #fbf5f0, `primary` #23171a, `tertiary` #f2671f, `peach` #ffc49b, `ember` #98320c, `sand` #bcb0a9. Fonts: `font-gabarito`, `font-onest`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Club.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__icon`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
