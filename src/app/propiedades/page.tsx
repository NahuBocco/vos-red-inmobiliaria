import { PropertyCard } from '@/components/PropertyCard';
import { PropertyFilters } from '@/components/PropertyFilters';
import { filterProperties } from '@/lib/properties-store';
import { PropertyFilters as FilterType } from '@/types/property';

interface Props {
  searchParams: Promise<{
    operation?: string;
    type?: string;
    neighborhood?: string;
    minPrice?: string;
    maxPrice?: string;
    minBedrooms?: string;
  }>;
}

export default async function PropiedadesPage({ searchParams }: Props) {
  const params = await searchParams;
  
  const filters: FilterType = {
    operation: (params.operation as FilterType['operation']) || '',
    type: (params.type as FilterType['type']) || '',
    neighborhood: params.neighborhood || '',
    minPrice: params.minPrice ? parseInt(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? parseInt(params.maxPrice) : undefined,
    minBedrooms: params.minBedrooms ? parseInt(params.minBedrooms) : undefined
  };

  const properties = filterProperties(filters);

  const activeFiltersCount = Object.values(params).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[var(--muted)]">
      {/* Header */}
      <div className="bg-[var(--primary)] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Propiedades</h1>
          <p className="text-gray-300">
            Encontrá tu próximo hogar en Córdoba Capital
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <PropertyFilters />

        {/* Results info */}
        <div className="mt-6 flex items-center justify-between">
          <p className="text-[var(--muted-foreground)]">
            <span className="font-semibold text-[var(--foreground)]">{properties.length}</span> propiedades encontradas
            {activeFiltersCount > 0 && (
              <span className="ml-2 text-sm">
                ({activeFiltersCount} filtro{activeFiltersCount > 1 ? 's' : ''} activo{activeFiltersCount > 1 ? 's' : ''})
              </span>
            )}
          </p>
        </div>

        {/* Properties Grid */}
        {properties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <svg
              className="w-16 h-16 text-[var(--muted-foreground)] mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <h3 className="text-xl font-semibold text-[var(--foreground)] mb-2">
              No se encontraron propiedades
            </h3>
            <p className="text-[var(--muted-foreground)]">
              Probá ajustando los filtros de búsqueda
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
