# Tech Stack

> **Provisional:** The UML class diagram and sequence diagram are not yet in
> `docs/uml/`. The proposed data model and storage approach below must be
> checked against those diagrams when they are added.

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types help catch mistakes and make the code easier to maintain. |
| Framework | React Native with Expo | One app codebase for Android and iPhone. |
| Navigation | Expo Router | File-based navigation is already included in the project template. |
| Menu and table data | Mock data in TypeScript files | The MVP has no server; sample menu, tables, and any availability shown by the UI come with the app. |
| Saving bookings | AsyncStorage on the current device (planned) | Guests can return to view or cancel locally saved bookings without a server. This is one-device storage, not shared restaurant availability. |
| Styling | React Native `StyleSheet` | Use clear contrast, large readable text, and large touch targets for guests of different ages. Brand colours and fonts will follow the wireframes when supplied. |

AsyncStorage is not currently listed in `package.json`. Its use is approved for
the MVP; add it to the project when implementing the booking persistence phase.

## Provisional data model
The following simple TypeScript types are a working proposal, not a replacement
for the missing UML class diagram:

- `MenuItem`: `id`, `name`, `description`, `category`, `priceUzs`, `photo`, and
  optionally `preparationMinutes`.
- `Table`: `id`, `label`, and `capacity`. Mock table data does not provide
  live availability.
- `Booking`: `id`, `guestName`, `phone`, `date`, `time`, `partySize`,
  `preOrderItems`, and `createdAt`.
- `PreOrderItem`: `menuItemId`, `quantity`, and `unitPriceUzs` (a saved price
  snapshot for the booking).

Use ISO date strings and a consistent local time format for booking date/time.
The UML diagrams may require changing these names or fields.

## Running the app
- `npx expo start`, then scan the QR code with Expo Go, or press `w` to open the
  app in a web browser.

## What we are not using
- No backend server or database in the first version.
- No online payments or cross-device booking synchronization.
- No additional library beyond the dependencies already in `package.json`
  without approval. AsyncStorage is the approved exception for local booking
  persistence and should be added in that implementation phase.
