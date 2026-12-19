# Requirements: Menu list

> **Status: Approved.** The sample dishes and prices are illustrative
> placeholders because the owner has not supplied an approved menu or prices.
> The owner must replace them before they are presented as restaurant facts.

## Goal
Let guests browse a clear, readable list of sample dishes and UZS prices in the
Menu tab.

## In scope
- A local TypeScript `MenuItem` model with these fields:
  - `id`
  - `name`
  - `description`
  - `category`
  - `priceUzs`
  - `photo`
  - optional `preparationMinutes`
- A small local mock menu dataset grouped into categories.
- Each list row displays a local photo placeholder, dish name, and price in
  UZS.
- The screen visibly identifies the menu content and prices as illustrative.
- Readable type, category headings, spacing, and comfortable tap-sized rows for
  mobile use.
- Local data only; no server or new libraries.

## Illustrative sample dataset

These names, descriptions, categories, and prices are examples for the UI and
do not represent an approved restaurant menu.

| Name | Category | Sample price (UZS) | Preparation time |
|---|---|---:|---:|
| Plov | Main dishes | 45,000 | 60 min |
| Beef lagman | Main dishes | 42,000 | 35 min |
| Pumpkin manti | Main dishes | 38,000 | 40 min |
| Achichuk salad | Salads | 18,000 | — |
| Samsa | Bakery | 15,000 | 25 min |
| Green tea | Drinks | 10,000 | — |

Each row uses a local placeholder photo value and renders a clearly labeled
“Photo coming soon” placeholder until an approved photo is supplied.

## Out of scope
- Dish details screens or navigation from a menu row; those belong to Phase 3.
- Adding items or quantities to a booking, pre-order, or payment.
- Availability, ratings, or owner/chef-confirmed information.
- Remote images, a backend, and additional dependencies.

## Decisions and context
- The roadmap and provisional data model define the menu list and `MenuItem`
  fields.
- The current repository contains no menu photos, wireframes, or approved dish
  names and prices. All sample content must remain visibly illustrative.
- A local placeholder is rendered by the app and identified through each
  item's `photo` field; no image library or network request is needed.
- Keep the existing Expo Router tabs and React Native `StyleSheet` approach.
