'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useCallback, Suspense } from 'react';

const propertyTypes = [
  { value: '', label: 'Todos los tipos' },
  { value: 'casa', label: 'Casa' },
  { value: 'departamento', label: 'Departamento' },
  { value: 'terreno', label: 'Terreno' },
  { value: 'local', label: 'Local' },
  { value: 'oficina', label: 'Oficina' },
  { value: 'cochera', label: 'Cochera' }
];

const operations = [
  { value: '', label: 'Todas las operaciones' },
  { value: 'venta', label: 'Venta' },
  { value: 'alquiler', label: 'Alquiler' }
];

const neighborhoods = [
  'Nueva Córdoba',
  'Güemes',
  'Centro',
  'Cerro de las Rosas',
  'Alta Córdoba',
  'Villa Belgrano'
];

function PropertyFiltersContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState({
    operation: searchParams.get('operation') || '',
    type: searchParams.get('type') || '',
    neighborhood: searchParams.get('neighborhood') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    minBedrooms: searchParams.get('minBedrooms') || ''
  });

  const applyFilters = useCallback(() => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    router.push(`/propiedades?${params.toString()}`);
  }, [filters, router]);

  const clearFilters = () => {
    setFilters({
      operation: '',
      type: '',
      neighborhood: '',
      minPrice: '',
      maxPrice: '',
      minBedrooms: ''
    });
    router.push('/propiedades');
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-[var(--border)]">
      <h2 className="text-lg font-semibold mb-4 text-[var(--foreground)]">Filtros</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <div>
          <label className="block text-sm font-medium text-[var(--muted-foreground)] mb-1">
            Operación
          </label>
          <select
            value={filters.operation}
            onChange={(e) => setFilters({ ...filters, operation: e.target.value })}
            className="w-full px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)] bg-white"
          >
            {operations.map((op) => (
              <option key={op.value} value={op.value}>
                {op.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--muted-foreground)] mb-1">
            Tipo
          </label>
          <select
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            className="w-full px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)] bg-white"
          >
            {propertyTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--muted-foreground)] mb-1">
            Barrio
          </label>
          <select
            value={filters.neighborhood}
            onChange={(e) => setFilters({ ...filters, neighborhood: e.target.value })}
            className="w-full px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)] bg-white"
          >
            <option value="">Todos los barrios</option>
            {neighborhoods.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--muted-foreground)] mb-1">
            Precio mínimo
          </label>
          <input
            type="number"
            value={filters.minPrice}
            onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
            placeholder="Ej: 50000"
            className="w-full px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--muted-foreground)] mb-1">
            Precio máximo
          </label>
          <input
            type="number"
            value={filters.maxPrice}
            onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
            placeholder="Ej: 200000"
            className="w-full px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--muted-foreground)] mb-1">
            Dormitorios mín.
          </label>
          <select
            value={filters.minBedrooms}
            onChange={(e) => setFilters({ ...filters, minBedrooms: e.target.value })}
            className="w-full px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)] bg-white"
          >
            <option value="">Cualquiera</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
          </select>
        </div>
      </div>

      <div className="flex gap-3 mt-4">
        <button
          onClick={applyFilters}
          className="px-6 py-2 bg-[var(--primary)] text-white rounded-lg font-medium hover:bg-[var(--primary-light)] transition-colors"
        >
          Aplicar filtros
        </button>
        <button
          onClick={clearFilters}
          className="px-6 py-2 border border-[var(--border)] text-[var(--muted-foreground)] rounded-lg font-medium hover:bg-[var(--muted)] transition-colors"
        >
          Limpiar
        </button>
      </div>
    </div>
  );
}

export function PropertyFilters() {
  return (
    <Suspense fallback={
      <div className="bg-white rounded-xl shadow-md p-6 border border-[var(--border)] animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-24 mb-4"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i}>
              <div className="h-4 bg-gray-200 rounded w-20 mb-1"></div>
              <div className="h-10 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    }>
      <PropertyFiltersContent />
    </Suspense>
  );
}
