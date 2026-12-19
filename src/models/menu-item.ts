export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: string;
  priceUzs: number;
  photo: string;
  preparationMinutes?: number;
}
