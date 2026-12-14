# Bawaal Foods

A food-ordering front end with a street-food-poster attitude. Browse, filter, customise, check out and track an order, all against a mock service layer.

## Setup

```bash
npm install
npm run dev       # local dev server
npm run build     # production build, outputs dist/index.html
```

Routing uses `HashRouter`, so the built `dist/index.html` works from any path or straight from disk.

Demo login: any valid 10-digit mobile number (starts with 6–9), OTP `1234`.
Coupons to try: `BAWAAL50`, `CHATORA75`, `MUFTKHOR`, `PEHLAPYAR`, `MEETHA60`.

## Structure

```
src/
  components/ui/       Button, Chip, Badge/Sticker, Stepper/AddButton, Sheet, Skeleton,
                       SmartImage, Field, EmptyState, Illustrations, Logo, Squiggle, Toaster
  components/layout/   Navbar, BottomNav, MiniCartBar, Footer, AppShell
  features/            home, restaurants, menu, cart, checkout, auth, location, tracking, account
  pages/               Route-level screens (lazy loaded)
  store/               Zustand: cart (persisted), user (persisted), filters, ui
  hooks/               useAsync, useFocusTrap, useScrollSpy, useMediaQuery, useNow
  lib/                 api (service layer), pricing, tracking, format, cn
  data/                categories, cities, dishes, restaurants, offers, seed
```

## Swapping in a real backend

Every network call lives in `src/lib/api.ts` as an async function with simulated latency. Replace the bodies with `fetch` calls and keep the signatures; no component changes are needed. Filtering and sorting of restaurants happens inside the service, not in the UI.

Mock data: 28 fictional restaurants, 16 categories, 70+ dishes with veg/non-veg flags, add-on groups, 5 coupons and 10 cities. Menus are derived per restaurant from its categories, priced by a per-restaurant factor.

## Design system

All tokens live in `tailwind.config.js`. Components never use raw hex values.

- **Colour:** cream `#FFF8EC` page, white surfaces, ink `#1C1917`. Haldi yellow is a fill only and always carries ink text. Gulabi pink is for stickers and small accents. Pudina green marks veg and success. Chili red marks non-veg and errors. `*-deep` variants exist wherever a colour must carry text on light backgrounds (AA contrast).
- **Type:** Bricolage Grotesque for display, Plus Jakarta Sans for body. Fluid sizes via `clamp()`: `display`, `h1`–`h3`, `body`, `small`, `tiny`.
- **Radius scale:** `sm 8`, `md 12`, `card 16`, `xl 20`, `sheet 28`, plus `full`.
- **Shadow scale:** `soft` (resting), `lift` (hover), `sheet` (overlays), `pop` (the hard 3px offset used on stickers, selected chips and primary Add buttons).
- **Spacing:** Tailwind's 4px steps used in 8px rhythm, plus `gutter`, `section`, `nav`, `bottomnav` fluid tokens. Content is capped at `max-w-page` (1440px) while backgrounds extend.
- **Signature touches:** tilted stickers, one hand-drawn squiggle in the hero, ticket coupons with notched edges (`ticket` utility), a 3.5% grain layer.
- **Motion:** add-to-cart morph and pop, stepper digit slide, spring sheets, 2px card lift, skeleton shimmer. `MotionConfig reducedMotion="user"` and a CSS reduced-motion reset are both in place.

## Responsive and accessibility notes

- Mobile gets a bottom nav, a sticky mini-cart bar and bottom sheets. From 768px up it becomes a top nav with drawers and modals. The restaurant menu gets a sticky scroll-spy side rail from 1024px and horizontal tabs below.
- `dvh` units, safe-area insets, 44px touch targets, `hover:` styles only on hover-capable devices, and no page-level horizontal scroll. Wide content scrolls in its own container.
- Sheets trap focus, close on Esc, lock page scroll and restore focus. Forms have labels, inline errors and `aria-invalid`.

## Notes

The build uses `vite-plugin-singlefile`, so the route-level `lazy()` splits are inlined into the single `dist/index.html`. The routes are still lazy at the source level, so removing the plugin restores real code splitting.
