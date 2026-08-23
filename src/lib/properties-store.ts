import { Property, PropertyFormData, PropertyFilters } from '@/types/property';
import { seedProperties } from '@/data/seed-properties';

let properties: Property[] = [...seedProperties];

export function getAllProperties(): Property[] {
  return properties;
}

export function getPublishedProperties(): Property[] {
  return properties.filter(p => p.published);
}

export function getFeaturedProperties(): Property[] {
  return properties.filter(p => p.published && p.featured);
}

export function getPropertyById(id: string): Property | undefined {
  return properties.find(p => p.id === id);
}

export function filterProperties(filters: PropertyFilters): Property[] {
  let filtered = getPublishedProperties();

  if (filters.operation) {
    filtered = filtered.filter(p => p.operation === filters.operation);
  }

  if (filters.type) {
    filtered = filtered.filter(p => p.type === filters.type);
  }

  if (filters.neighborhood) {
    filtered = filtered.filter(p => 
      p.neighborhood.toLowerCase().includes(filters.neighborhood!.toLowerCase())
    );
  }

  if (filters.minPrice !== undefined) {
    filtered = filtered.filter(p => p.price >= filters.minPrice!);
  }

  if (filters.maxPrice !== undefined) {
    filtered = filtered.filter(p => p.price <= filters.maxPrice!);
  }

  if (filters.minBedrooms !== undefined) {
    filtered = filtered.filter(p => (p.bedrooms ?? 0) >= filters.minBedrooms!);
  }

  if (filters.minArea !== undefined) {
    filtered = filtered.filter(p => p.area >= filters.minArea!);
  }

  return filtered;
}

export function createProperty(data: PropertyFormData): Property {
  const now = new Date().toISOString();
  const newProperty: Property = {
    ...data,
    id: Date.now().toString(),
    createdAt: now,
    updatedAt: now
  };
  properties.push(newProperty);
  return newProperty;
}

export function updateProperty(id: string, data: Partial<PropertyFormData>): Property | null {
  const index = properties.findIndex(p => p.id === id);
  if (index === -1) return null;
  
  properties[index] = {
    ...properties[index],
    ...data,
    updatedAt: new Date().toISOString()
  };
  return properties[index];
}

export function deleteProperty(id: string): boolean {
  const index = properties.findIndex(p => p.id === id);
  if (index === -1) return false;
  properties.splice(index, 1);
  return true;
}

export function getNeighborhoods(): string[] {
  const neighborhoods = new Set(properties.map(p => p.neighborhood));
  return Array.from(neighborhoods).sort();
}
