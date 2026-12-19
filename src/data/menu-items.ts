import type { MenuItem } from '@/models/menu-item';

export const LOCAL_PHOTO_PLACEHOLDER = 'local-photo-placeholder';

// Names, descriptions, prices, and preparation times are illustrative examples.
export const menuItems: MenuItem[] = [
  {
    id: 'plov',
    name: 'Plov',
    description: 'Rice with carrots and tender beef.',
    category: 'Main dishes',
    priceUzs: 45000,
    photo: LOCAL_PHOTO_PLACEHOLDER,
    preparationMinutes: 60,
  },
  {
    id: 'beef-lagman',
    name: 'Beef lagman',
    description: 'Noodles with beef and vegetables.',
    category: 'Main dishes',
    priceUzs: 42000,
    photo: LOCAL_PHOTO_PLACEHOLDER,
    preparationMinutes: 35,
  },
  {
    id: 'pumpkin-manti',
    name: 'Pumpkin manti',
    description: 'Steamed dumplings filled with pumpkin.',
    category: 'Main dishes',
    priceUzs: 38000,
    photo: LOCAL_PHOTO_PLACEHOLDER,
    preparationMinutes: 40,
  },
  {
    id: 'achichuk-salad',
    name: 'Achichuk salad',
    description: 'Fresh tomato and onion salad.',
    category: 'Salads',
    priceUzs: 18000,
    photo: LOCAL_PHOTO_PLACEHOLDER,
  },
  {
    id: 'samsa',
    name: 'Samsa',
    description: 'Baked pastry with a savory filling.',
    category: 'Bakery',
    priceUzs: 15000,
    photo: LOCAL_PHOTO_PLACEHOLDER,
    preparationMinutes: 25,
  },
  {
    id: 'green-tea',
    name: 'Green tea',
    description: 'A pot of freshly brewed green tea.',
    category: 'Drinks',
    priceUzs: 10000,
    photo: LOCAL_PHOTO_PLACEHOLDER,
  },
];
