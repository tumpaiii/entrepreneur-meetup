# Entrepreneur Meetup — React + Vite

The existing Entrepreneur Meetup website, migrated from Next.js to React, Vite, TypeScript and Tailwind CSS, with the requested Convene branding, compact navigation, consistent CTAs, and updated hero photo, FAQ accordion, registration section and footer.

## Run locally

Use Node.js 22.12+ (or a newer supported LTS).

```bash
npm ci
npm run dev
```

For a production build, run `npm run build`. To serve the built site, run `npm run preview`. For type checking alone, run `npm run typecheck`.

## Structure

- `src/App.tsx`: composes the single-page website.
- `src/components/`: section components (Navbar, Hero, Benefits, Features, WhoShouldAttend, Testimonials, FAQ, CTA, Footer); ClosingSections preserves the shared closing-section reveal wrapper.
- `src/components/ui/`: reusable Button, Card, Badge, Input, Accordion, and Modal primitives.
- `src/hooks/useMeetupMotion.ts`: shared scroll choreography, reduced-motion handling, section references, and scroll reveal behavior.
- `src/index.css`: Tailwind and native CSS styling/animations.
- `src/assets/`: local images, videos, and fonts, imported by the application. The icons folder is reserved for icon files; the existing Convene mark is drawn with CSS.
- `ASSET-CREDITS.md`: asset provenance.

Scroll-driven animations use native browser APIs and CSS, without Framer Motion. Icons are inline elements without a separate icon dependency. Existing illustrative testimonials and registration availability messaging are retained; no backend or payment processing is added.

The FAQ is an interactive accordion. The footer email field is a device-local preview only; it does not subscribe or send email.

Registration uses the existing local 16-second Pexels networking video, with muted looping playback only while visible. The hero navigation uses a translucent frosted-glass overlay.

No sections were added to the existing layout; the reusable Badge component is available but not rendered. All existing copy, layout, images, videos and animation parameters are retained.
