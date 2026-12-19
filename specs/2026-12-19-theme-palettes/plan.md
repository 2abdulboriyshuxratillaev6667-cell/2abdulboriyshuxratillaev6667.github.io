# Plan: Theme palettes and selector

> **Approved.** The four theme palettes and their color tokens come
> directly from the approved feature request.

## Task group 1 - Define palettes and shared theme state
1. Add the `brown-light`, `brown-dark`, `blue-light`, and `blue-dark` palette
   constants with the exact `bg`, `surface`, `primary`, `text`, and `border`
   hex values from the request.
2. Add theme-specific TypeScript types without changing existing booking,
   menu, or navigation types.
3. Provide the selected palette to the existing app screens through shared
   theme state.
4. Read the selected theme from AsyncStorage key
   `@silk-road-kitchen/theme` at startup, falling back to `brown-light` when no
   valid saved theme is available.

## Task group 2 - Apply the selected palette
1. Replace fixed screen, card, text, button, border, tab bar, and navigation
   colors with the corresponding shared theme tokens throughout the app.
2. On both dark themes, keep booking inputs on contrasting surface colors and
   make placeholders and hints readable against those surfaces.
3. Keep the existing screen structure, navigation flow, content, spacing, and
   domain type definitions intact.
4. Apply a selected theme immediately across the app.

## Task group 3 - Add the selector and persistence
1. Place Appearance at the top of Home and show four compact circular swatches
   for the themes with accessibility labels.
2. Mark the active swatch with a clear ring or border.
3. Save the selected theme ID to AsyncStorage when the guest changes it.
4. If saving a selection fails, keep the choice active for the current
   session and show an error with a Retry action to save it again.
5. Add no dependency; AsyncStorage is already installed and approved.

## Validation
1. Run `npx.cmd tsc --noEmit` from the project root.
2. Start the app and select each of the four themes from Home.
3. Confirm the exact requested tokens are used for each palette and the
   selected theme updates all tabs and stack screens without changing layout.
4. Restart the app and confirm the selected theme is restored.
5. Confirm an absent or invalid stored theme falls back to `brown-light` and
   a failed theme write provides a retry path.
6. Confirm booking and menu types and existing booking behavior are unchanged,
   and no new dependency was added.
