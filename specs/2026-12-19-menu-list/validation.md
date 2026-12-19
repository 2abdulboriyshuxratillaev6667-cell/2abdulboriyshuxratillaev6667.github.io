# Validation: Menu list

> **Status: Approved.** Update visual checks against wireframes when
> they are supplied.

## Required checks
1. Run `npx tsc --noEmit` from the project root and confirm it passes.
2. Start the app with `npx expo start` and open it on an available Android or
   iPhone device or simulator.
3. Open the Menu tab and confirm all sample dishes appear under category
   headings.
4. Confirm each item shows its name, UZS-formatted illustrative price, and a
   clearly labeled local “Photo coming soon” placeholder.
5. Confirm the sample-data notice is visible, and item text and tap targets are
   comfortable to read and use on a phone.
6. Tap a menu item and confirm that no dish details screen opens in this phase.
7. Confirm the Home and My Bookings tabs remain available and usable.

## Ready to merge when
- The TypeScript check passes.
- Manual menu-list checks pass on one available Android or iPhone device or
  simulator; both platforms are not required.
- Menu data and prices are clearly marked illustrative, placeholders are
  local, and no Phase 3 behavior or new dependency was added.
