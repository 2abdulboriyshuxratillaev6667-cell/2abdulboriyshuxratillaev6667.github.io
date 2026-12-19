import type { Table } from '@/models/table';

export const illustrativeOpeningHours = {
  opensAt: '11:00',
  closesAt: '23:00',
  lastBookingTime: '22:30',
  intervalMinutes: 30,
};

export const mockTables: Table[] = [
  { id: 'table-2', label: 'Table for 2', capacity: 2 },
  { id: 'table-4', label: 'Table for 4', capacity: 4 },
  { id: 'table-6', label: 'Table for 6', capacity: 6 },
];
