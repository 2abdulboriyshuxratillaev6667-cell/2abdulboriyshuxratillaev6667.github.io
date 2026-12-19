# Requirements: Optional pre-order

> **Status: Approved.** This feature covers Phase 5. Booking review,
> saving, and final confirmation remain in Phase 6.

## Goal
Let a guest optionally add dishes and quantities to a validated booking, while
enforcing the kitchen's two-hour pre-order lead time.

## In scope
- After valid Phase 4 booking details, continue to a pre-order step.
- Retain guest name, phone, date, time, and party size in temporary in-memory
  app state.
- Use the existing local `menuItems` data and prices.
- Show the two-hour pre-order recommendation when the booking is at least two
  hours in the future, based on the device's local date and time.
- If the booking is less than two hours away, disable adding dishes and
  quantities, explain the lead-time rule, and allow continuing without a
  pre-order.
- Allow skipping the pre-order whenever it is available.
- Provide plus/minus controls for each dish. Quantity starts at zero, may grow
  without an arbitrary maximum, and cannot be decreased below zero.
- For selected dishes, show item name, quantity, unit price in UZS, and the
  UZS subtotal. Do not show quantity-zero items in the selected-item summary.
- Keep pre-order item data in memory using `menuItemId`, `quantity`, and
  `unitPriceUzs` fields; use the current local menu price as the unit price.
- On continue or skip, show a clear message that the reservation details are
  ready for review but have not been saved or confirmed.
- Use existing libraries and local data only.

## Two-hour rule
- A booking exactly two hours from the current local date/time qualifies for
  pre-ordering.
- A booking less than two hours away can continue only without a pre-order.
- Pre-ordering is optional when the booking is at least two hours away.
- This rule does not represent live table availability or restaurant
  confirmation.

## Out of scope
- Reviewing booking details for submission, saving with AsyncStorage, final
  booking confirmation, and save-failure handling; these belong to Phase 6.
- Live availability, backend services, payments, and additional dependencies.

## Decisions and context
- Phase 5 of `specs/roadmap.md` defines item quantities, itemized prices,
  subtotal, the two-hour recommendation, and the option to skip.
- The mission says kitchen pre-orders need at least two hours of notice; for
  sooner bookings, this feature disables pre-ordering but allows the booking
  details to continue without it.
- The current menu data contains illustrative sample items and prices. They
  remain visibly identified as examples.
- The Phase 4 form currently validates details but does not retain them after
  leaving the screen. Phase 5 needs an in-memory handoff from that form to the
  pre-order step. No personal data is persisted or sent in a URL.
- Phase 6 owns booking review, local saving, and final confirmation.
