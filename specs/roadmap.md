# Roadmap

> **Provisional:** The wireframes and UML class and sequence diagrams are not
> present in `docs/`. This small-phase plan follows the stakeholder flow in
> `README.md` and the assumptions recorded in `mission.md` and `tech-stack.md`.
> Reconcile screen names, fields, and interactions with those designs before
> implementation begins. Each phase is a separate implementation slice.

## Phase 1 — App shell and Home
- [x] Remove the example code from the Expo template (`npm run reset-project`).
- [x] Set up tabs for Home, Menu, and My Bookings.
- [x] Build the Home screen with restaurant name, photo, opening hours, and
      prominent “Book a table” and “View menu” actions.
- [x] Check that both actions navigate to the expected screens.

## Phase 2 — Menu list
- [ ] Add local TypeScript mock menu data using the provisional `MenuItem` type.
- [ ] Show menu items grouped by category with photo, name, and price in UZS.
- [ ] Make menu items easy to tap and read on a phone.

## Phase 3 — Dish details
- [ ] Open a dish details screen from the menu list.
- [ ] Show the dish photo, name, description, price in UZS, and preparation
      time when available.
- [ ] Provide a clear way back to the menu.

## Phase 4 — Booking details
- [ ] Open the booking form from the Home screen.
- [ ] Collect guest name, phone/contact, date, time, and party size.
- [ ] Validate required fields and show clear inline messages for missing or
      invalid values.
- [ ] Keep date and time choices consistent with the opening hours and mock
      table data; do not imply live availability.

## Phase 5 — Optional pre-order
- [ ] Let a guest add menu items and quantities to their in-progress booking.
- [ ] Show item names, quantities, unit prices, and the UZS subtotal.
- [ ] Recommend pre-ordering when the booking is at least two hours away. For
      bookings sooner than that, allow the reservation without a pre-order.
- [ ] Let the guest skip pre-ordering and continue with the reservation.

## Phase 6 — Booking confirmation and local saving
- [ ] Review booking details and any pre-order before submission.
- [ ] Save the confirmed booking on the current device with AsyncStorage.
- [ ] Show a confirmation with date, time, party size, and itemized pre-order
      when present.
- [ ] Handle a save failure with a clear message and a way to retry.

## Phase 7 — My Bookings
- [ ] Read and display bookings saved on the current device.
- [ ] Show booking details and itemized pre-order, when present.
- [ ] Allow the guest to cancel a booking after a clear confirmation step.
- [ ] Update local storage and the list after cancellation; show an empty state
      when there are no bookings.

## Later, outside the MVP
- Online payment, reviews, loyalty points, staff-facing tools, and editing a
  confirmed booking.
