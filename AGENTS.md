# Project rules
- Keep the Operations & Marketing Coordinator page self-contained with the Trainers page's local useInView and AnimatedSection pattern to preserve that design without changing other pages.
- Register the coordinator page only as its route file under src/routes/, not discovery links or public indexes, because it is an unlisted recruitment page.
- The app runs on TanStack Start with file routes: each address is a file in src/routes/ whose head() holds that page's title, description, canonical, social tags and noindex; page bodies stay in src/pages/. Why: pages render on the server so link previews and crawlers see real content.
- Styling is Tailwind v4 configured in src/styles.css; it deliberately keeps Tailwind v3 behaviour (default palette in src/styles/legacy-palette.css, text size line heights, space-x/y, sRGB gradients, shadow and corner scales) so the design did not shift in the upgrade. Do not remove those overrides.
- The email and member-access services stay in supabase/functions and are called with supabase.functions.invoke, because the owner asked that forms keep working unchanged.
- Keep credentials in src/components/CredentialsSection.tsx and service card data/rendering in src/components/services/ServiceCards.tsx, reused by their pages; shared sources prevent content and styling drift.
