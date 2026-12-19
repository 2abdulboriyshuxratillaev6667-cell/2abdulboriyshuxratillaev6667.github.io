# Validation: Theme palettes and selector

> **Status: Approved.** Update visual checks against wireframes when
> they are supplied.

## Required checks
1. Run `npx.cmd tsc --noEmit` from the project root and confirm it passes.
2. Start the app and open it on an available phone, simulator, or web browser.
3. From Home, choose each theme and verify its `bg`, `surface`, `primary`,
   `text`, and `border` values match the exact hex tokens in the requirements.
4. Verify Appearance is at the top of Home, the four options are circular and
   accessible, and the active theme has a clear ring or border.
5. Verify dark-theme TextInput fields contrast with their backgrounds, their
   placeholders are readable muted-light text, and labels/hints stay high
   contrast.
6. Verify the selected choice updates Home,
   Menu, My Bookings, booking, pre-order, review, dish details, and confirmation
   screens, along with tab/navigation surfaces.
7. Verify text and controls remain readable and the current layout and
   navigation remain intact across all themes.
8. Select a theme, restart the app, and verify that theme is restored.
9. Verify a missing or invalid stored theme uses `brown-light`.
10. Simulate an AsyncStorage write failure. Verify the selected theme remains
   active in the current session, an error appears, and Retry saves it after
   storage becomes available.
11. Confirm the theme value uses its own storage key, existing booking data is
   unaffected, existing domain types are unchanged, and no dependency was
   added.

## Ready to merge when
- The TypeScript check passes.
- All four themes apply across the app, and the selected theme survives an app
  restart.
- Theme storage errors have a working retry path and existing layout and
  feature behavior remain intact.
