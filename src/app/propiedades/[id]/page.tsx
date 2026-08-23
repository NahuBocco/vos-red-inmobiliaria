import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getPropertyById, getPublishedProperties } from '@/lib/properties-store';

const typeLabels: Record<string, string> = {
  casa: 'Casa',
  departamento: 'Departamento',
  terreno: 'Terreno',
  local: 'Local',
  oficina: 'Oficina',
  cochera: 'Cochera'
};

export async function generateStaticParams() {
  const properties = getPublishedProperties();
  return properties.map((property) => ({
    id: property.id,
  }));
}

export default async function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = getPropertyById(id);

  if (!property || !property.published) {
    notFound();
  }

  const formatPrice = (price: number, currency: string) => {
    if (currency === 'USD') {
      return `USD ${price.toLocaleString('es-AR')}`;
    }
    return `$ ${price.toLocaleString('es-AR')}`;
  };

  return (
    <div className="min-h-screen bg-[var(--muted)]">
      <div className="bg-[var(--primary)] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/propiedades"
            className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors mb-4"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Volver a propiedades
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">{property.title}</h1>
          <p className="text-gray-300 mt-2 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {property.address}, {property.neighborhood}, {property.city}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {property.images.length > 0 && (
              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="relative h-96">
                  <Image
                    src={property.images[0]}
                    alt={property.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                {property.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2 p-4">
                    {property.images.slice(1, 5).map((img, idx) => (
                      <div key={idx} className="relative h-20 rounded-lg overflow-hidden">
                        <Image
                          src={img}
                          alt={`${property.title} - imagen ${idx + 2}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-[var(--foreground)] mb-4">Descripción</h2>
              <p className="text-[var(--muted-foreground)] whitespace-pre-line">
                {property.description}
              </p>
            </div>

            {property.features.length > 0 && (
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-2xl font-bold text-[var(--foreground)] mb-4">Características</h2>
                <ul className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-[var(--foreground)]">
                      <svg className="w-5 h-5 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold text-white ${
                  property.operation === 'venta' ? 'bg-[var(--primary)]' : 'bg-[var(--primary-light)]'
                }`}>
                  {property.operation === 'venta' ? 'Venta' : 'Alquiler'}
                </span>
                <span className="px-3 py-1 rounded-full text-sm font-semibold bg-[var(--muted)] text-[var(--foreground)]">
                  {typeLabels[property.type]}
                </span>
              </div>

              <div className="mb-6">
                <span className="text-3xl font-bold text-[var(--primary)]">
                  {formatPrice(property.price, property.currency)}
                </span>
                {property.operation === 'alquiler' && (
                  <span className="text-[var(--muted-foreground)]">/mes</span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                {property.bedrooms !== undefined && (
                  <div className="text-center p-3 bg-[var(--muted)] rounded-lg">
                    <div className="text-2xl font-bold text-[var(--primary)]">{property.bedrooms}</div>
                    <div className="text-sm text-[var(--muted-foreground)]">Dormitorios</div>
                  </div>
                )}
                {property.bathrooms !== undefined && (
                  <div className="text-center p-3 bg-[var(--muted)] rounded-lg">
                    <div className="text-2xl font-bold text-[var(--primary)]">{property.bathrooms}</div>
                    <div className="text-sm text-[var(--muted-foreground)]">Baños</div>
                  </div>
                )}
                <div className="text-center p-3 bg-[var(--muted)] rounded-lg">
                  <div className="text-2xl font-bold text-[var(--primary)]">{property.area}</div>
                  <div className="text-sm text-[var(--muted-foreground)]">m² totales</div>
                </div>
                {property.coveredArea && (
                  <div className="text-center p-3 bg-[var(--muted)] rounded-lg">
                    <div className="text-2xl font-bold text-[var(--primary)]">{property.coveredArea}</div>
                    <div className="text-sm text-[var(--muted-foreground)]">m² cubiertos</div>
                  </div>
                )}
              </div>

              <Link
                href="/contacto"
                className="block w-full py-3 bg-[var(--primary)] hover:bg-[var(--primary-light)] text-white text-center rounded-lg font-semibold transition-colors"
              >
                Consultar por esta propiedad
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
