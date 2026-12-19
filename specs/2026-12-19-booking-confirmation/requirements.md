# Requirements: Booking confirmation and local saving

> **Status: Approved.** AsyncStorage is already approved in the
> project tech stack for this phase.

## Goal
Let a guest review a complete booking, save it on the current device, and see a
confirmation only after the save succeeds.

## In scope
- Continue from the Phase 5 pre-order handoff to a review screen.
- Review guest name, phone, date, time, party size, and any pre-order.
- For a pre-order, show each item's name, quantity, unit price in UZS, and the
  subtotal. Clearly show when no pre-order is included.
- On confirmation, save a booking locally with AsyncStorage using the
  provisional fields:
  - `id`
  - `guestName`
  - `phone`
  - `date`
  - `time`
  - `partySize`
  - `preOrderItems`
  - `createdAt`
- Map the Phase 4 `contact` value to the saved booking's `phone` field.
- Save `preOrderItems` as `menuItemId`, `quantity`, and `unitPriceUzs`, keeping
  the selected menu price as the saved price snapshot.
- Store all bookings on this device under the key
  `@silk-road-kitchen/bookings` as a JSON array. Preserve existing entries when
  adding a new booking.
- Create a booking id and `createdAt` timestamp when confirmation is first
  submitted. Reuse the same values when retrying a failed save and do not add
  the same id more than once.
- Disable the confirm button while saving.
- Show a clear save error and Retry action if reading or writing local storage
  fails. Keep the draft and allow retry; do not show confirmation unless saving
  succeeds.
- After a successful save, show confirmation with booking date, time, party
  size, and itemized pre-order when present.
- Provide a "Done" action that returns to Home.
- Use the already approved AsyncStorage library and no other new dependency.

## Out of scope
- Booking list display, cancellation, and empty state; these belong to Phase 7.
- Server-side storage, live table availability, payments, and booking edits.
- Editing a confirmed booking or changing the menu and sample prices.

## Decisions and context
- Phase 6 of `specs/roadmap.md` requires review, local saving, confirmation,
  and a clear retry path after save failure.
- The provisional `Booking` and `PreOrderItem` fields in `specs/tech-stack.md`
  define the saved data shape.
- Phase 4 and Phase 5 retain the in-progress booking and pre-order in memory.
  Phase 6 is responsible for converting that draft into a locally saved
  booking.
- The confirmation screen is shown only after AsyncStorage reports a
  successful write. A failed write must leave the draft available for retry.
- My Bookings remains a placeholder until Phase 7.
