# Requirements: App shell and Home

> **Status: Provisional.** This feature spec follows Phase 1 of
> `specs/roadmap.md` and the stakeholder input in `README.md`. The screen
> wireframes and UML diagrams are not yet present in `docs/`; update the visual
> details and routes when those designs are added.

## Goal
Replace the Expo template landing experience with a small, navigable app shell
and a Home screen that helps guests start booking or browse the menu.

## In scope
- Three main tabs: Home, Menu, and My Bookings.
- Home as the initial screen, showing the restaurant name, a temporary photo
  placeholder, temporary opening-hours content, and two prominent actions.
- “View menu” opens the Menu tab.
- “Book a table” opens a booking entry placeholder for the later booking phase.
- Menu and My Bookings have simple placeholder screens only.
- Use the existing Expo Router and React Native stack, with readable text and
  large touch targets.

## Out of scope
- Menu data, dish details, and menu browsing behavior.
- Booking fields, reservation submission, pre-orders, confirmation, or saving.
- My Bookings behavior, cancellation, backend services, and online payment.
- Adding libraries or replacing the existing navigation stack.

## Decisions and context
- The restaurant name is **Silk Road Kitchen**, from the stakeholder README.
- No approved restaurant photo or opening hours were provided. Use visibly
  temporary placeholder content rather than presenting invented details as
  real restaurant information.
- The design directories currently contain only `.gitkeep` files. Layout,
  brand colors, and visual details remain provisional until wireframes arrive.
- The constitution specifies TypeScript, Expo, Expo Router, and React Native
  `StyleSheet`; the project already has those dependencies.
- No backend or additional libraries are needed for this phase.
- The current Expo Router app has template routes under `src/app/`. Review the
  reset script before using it so the app shell remains runnable.
