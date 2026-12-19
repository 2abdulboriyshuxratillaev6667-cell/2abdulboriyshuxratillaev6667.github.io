# Requirements: My Bookings

> **Status: Approved.** This phase uses the current-device booking
> records saved in Phase 6.

## Goal
Let guests view and cancel bookings saved on the current device.

## In scope
- Replace the My Bookings placeholder tab with a list of locally saved
  bookings.
- Read the JSON array from AsyncStorage key
  `@silk-road-kitchen/bookings` whenever the tab is focused.
- Show a loading state while storage is read and a clear empty state when the
  array contains no bookings.
- For each booking, show guest name, phone, date, time, and party size.
- Show pre-order item names, quantities, unit prices in UZS, and subtotal.
  Show a clear no-pre-order message when `preOrderItems` is empty.
- Sort upcoming bookings before past bookings. Sort bookings by date and time
  within each group, earliest first.
- Provide a Cancel action for each saved booking. Before removing one, show a
  React Native Modal using the active theme, with Cancel and Cancel booking
  actions. Dismissing the modal leaves the booking unchanged.
- After confirmation, remove only that booking from the stored array and
  preserve all other bookings.
- Update the visible list only after the storage write succeeds. When the last
  booking is removed, show the empty state.
- On a read failure, show a clear error and Retry action; do not present the
  error as an empty list.
- On a cancellation write failure, keep the booking visible and show a clear
  error with Retry. Retry the same pending cancellation. Do not remove it from
  the list until the write succeeds.
- Disable storage actions while their operation is in progress.
- Use the existing AsyncStorage dependency and add no new dependency.

## Out of scope
- Editing a confirmed booking or its pre-order.
- Server synchronization, shared restaurant availability, and access to
  bookings from another device.
- Filtering, searching, or exporting bookings.
- Automatic deletion or archiving of past bookings.

## Decisions and context
- Phase 7 of `specs/roadmap.md` calls for displaying locally saved bookings,
  itemized pre-orders, cancellation with confirmation, storage/list updates,
  and an empty state.
- Phase 6 stores records using the provisional `Booking` fields from
  `specs/tech-stack.md` and the key `@silk-road-kitchen/bookings`.
- The Phase 7 choices are: a native cancellation confirmation dialog; upcoming
  bookings sorted first by date/time, followed by past bookings; and Retry for
  storage failures while retaining the unchanged visible list until a write
  succeeds.
- The data remains local to this device. My Bookings reflects the stored JSON
  array; it does not imply live table availability.
