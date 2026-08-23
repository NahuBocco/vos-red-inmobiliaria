export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: 'USD' | 'ARS';
  type: 'casa' | 'departamento' | 'terreno' | 'local' | 'oficina' | 'cochera';
  operation: 'venta' | 'alquiler';
  address: string;
  neighborhood: string;
  city: string;
  bedrooms?: number;
  bathrooms?: number;
  area: number;
  coveredArea?: number;
  images: string[];
  features: string[];
  createdAt: string;
  updatedAt: string;
  featured: boolean;
  published: boolean;
}

export type PropertyFormData = Omit<Property, 'id' | 'createdAt' | 'updatedAt'>;

export interface PropertyFilters {
  operation?: 'venta' | 'alquiler' | '';
  type?: Property['type'] | '';
  neighborhood?: string;
  minPrice?: number;
  maxPrice?: number;
  minBedrooms?: number;
  minArea?: number;
}
