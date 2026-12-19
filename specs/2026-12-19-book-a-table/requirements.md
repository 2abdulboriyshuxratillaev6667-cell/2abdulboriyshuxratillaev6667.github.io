# Requirements: Book a table

> **Status: Approved with quick-select chips.** Opening hours and mock table capacities in
> this specification are proposed illustrative values, not restaurant facts.

## Goal
Let a guest enter and validate the details for a table booking without claiming
that a table is reserved or saving a booking in this phase.

## In scope
- Open the booking details form from Home's "Book a table" action.
- Collect:
  - guest name
  - phone/contact
  - date in canonical `YYYY-MM-DD` format
  - time in 24-hour `HH:mm` format
  - party size
- Use editable date and time text fields with no date/time picker dependency.
- Keep date values in canonical `YYYY-MM-DD` format and time values in
  canonical 24-hour `HH:mm` format.
- Provide date quick-select chips for Today, Tomorrow, and +7 days. They set
  the date field to the corresponding local calendar date in `YYYY-MM-DD`.
- Provide time quick-select chips for 12:00, 18:00, 19:00, and 20:00. They set
  the time field to the selected `HH:mm` value.
- Use `YYYY-MM-DD` and `HH:mm` as date and time placeholders. Manual editing
  remains available after selecting a chip.
- Show the temporary schedule and table-capacity guidance with a clear notice
  that these values are illustrative and awaiting confirmation.
- Display clear inline validation errors for missing and invalid values.
- On valid input, retain the details in memory and continue to the Phase 5
  pre-order step.
- Do not save or confirm a booking in Phase 4.
- Keep text readable and controls easy to use on a phone.
- Use local mock data and existing project dependencies only.

## Proposed illustrative schedule and tables

These values are for form validation only and do not describe actual restaurant
hours or availability.

- Opening hours: every day, 11:00-23:00.
- Bookable start times: every 30 minutes from 11:00 through 22:30.
- Mock table capacities: 2, 4, and 6 guests.
- Allowed party size: whole numbers from 1 through 6. A party size must fit at
  least one mock table; this check does not reserve or mark a table available.

## Validation rules
- Guest name is required and must contain non-whitespace text.
- Contact is required and must contain at least 7 digits. Ignore spaces and
  punctuation when counting digits; do not require an Uzbekistan `+998`
  prefix.
- Date is required and must be a real calendar date written exactly as
  `YYYY-MM-DD`. Reject dates before today.
- Time is required and must be a valid 24-hour `HH:mm` value matching one of
  the illustrative 30-minute booking times.
- Party size is required and must be a whole number from 1 through 6.
- Errors appear next to the relevant fields and clear when the value is
  corrected.
- Valid submission retains the details in memory and opens the Phase 5
  pre-order step. Phase 4 does not save or confirm the booking.

## Out of scope
- Saving or confirming a booking, including AsyncStorage.
- Pre-ordering dishes, reviewing a booking, or online payment.
- Live restaurant opening hours, table availability, or server communication.
- Adding a native date/time picker or any other library.

## Decisions and context
- The roadmap asks for guest name, phone/contact, date, time, party size,
  validation, and consistency with opening hours and mock tables.
- The repository has no approved opening hours or table data. The proposed
  schedule and capacities are clearly temporary and must not imply live
  availability.
- The tech stack calls for ISO date strings and local time values. Text fields
  avoid introducing a new dependency in this phase.
- Phase 4 validates details only. Local saving belongs to Phase 6, and optional
  pre-order belongs to Phase 5.
