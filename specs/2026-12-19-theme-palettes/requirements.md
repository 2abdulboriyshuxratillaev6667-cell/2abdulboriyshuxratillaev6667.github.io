# Requirements: Theme palettes and selector

> **Status: Approved.** This feature uses the existing AsyncStorage
> dependency and adds no library.

## Goal
Let guests choose among four light/dark color palettes, apply the choice
throughout the app, and keep it selected after the app restarts.

## In scope
- Define these theme IDs and exact color tokens:

  | Theme | `bg` | `surface` | `primary` | `text` | `border` |
  |---|---|---|---|---|---|
  | `brown-light` | `#F7F2EC` | `#FFFDF9` | `#6B3E26` | `#241914` | `#E3D7C8` |
  | `brown-dark` | `#16110E` | `#221A15` | `#C88A5B` | `#F5ECE4` | `#3A2D24` |
  | `blue-light` | `#F1F5F9` | `#FFFFFF` | `#1D4ED8` | `#0F172A` | `#CBD5E1` |
  | `blue-dark` | `#0B1220` | `#131E33` | `#60A5FA` | `#E6EEF8` | `#24344D` |

- Add theme-specific TypeScript types while leaving existing application,
  booking, and menu types unchanged.
- Make the selected theme available to all tab and stack screens.
- Use `bg` for app backgrounds, `surface` for cards and input surfaces,
  `primary` for primary actions and highlights, `text` for primary text, and
  `border` for outlines and separators.
- On `brown-dark` and `blue-dark`, ensure booking TextInput fields contrast
  against the background and use readable muted-light placeholder text. Keep
  field labels and hints high-contrast.
- Keep the existing layout structure, navigation, content, and spacing.
- Put Appearance at the very top of Home. Show four compact circular swatches
  for the palettes with accessibility labels and a clear active ring/border.
- Apply a selected theme immediately throughout the app.
- Persist the selected ID with AsyncStorage under
  `@silk-road-kitchen/theme`, separate from the bookings storage key.
- On startup, restore a recognized saved theme. If no valid value is saved or
  storage cannot be read, use `brown-light`.
- If writing a selection fails, keep it active for the current session and
  show a clear error with Retry to save the active choice again.
- Add no dependency beyond the existing app dependencies.

## Out of scope
- Changes to screen layout, app navigation, booking/menu behavior, or their
  existing TypeScript data types.
- Automatic system appearance detection or scheduling themes by time of day.
- Additional palette tokens beyond the five specified tokens.

## Decisions and context
- The selector location is the compact four-swatch Appearance control at the
  top of Home, as requested in the UI polish follow-up.
- The theme applies to the whole app, including tab and stack screens, and is
  stored independently from booking data.
- Only the five supplied tokens define palette colors. Existing semantic
  states may use opacity or an existing palette token where needed.
