# Validation: App shell and Home

> **Provisional:** Complete this validation after implementation. Visual
> checks should be updated against the wireframes when they are added to
> `docs/wireframes/`.

## Required checks
1. Run `npx tsc --noEmit` from the project root and confirm it passes.
2. Start the app with `npx expo start` and open it on any available Android or
   iPhone device or simulator.
3. Confirm Home is the initial screen and all three tabs are visible and open
   their corresponding screens: Home, Menu, and My Bookings.
4. Confirm Home shows “Silk Road Kitchen”, temporary photo and opening-hours
   placeholders, and readable “Book a table” and “View menu” buttons.
5. Tap “View menu” and confirm the Menu tab opens.
6. Tap “Book a table” and confirm the booking entry placeholder opens.
7. Return to Home using the tab bar and confirm navigation remains usable.

## Ready to merge when
- The TypeScript check passes.
- The manual Expo check passes on one available Android or iPhone device or
  simulator; both platforms are not required for this phase.
- No new library or backend was added, and no unrelated template behavior
  remains as the app's initial experience.
