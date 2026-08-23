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

              <a
                href={`https://wa.me/5493513298021?text=${encodeURIComponent(`Hola, me interesa la propiedad: ${property.title}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 bg-green-500 hover:bg-green-400 text-white rounded-lg font-semibold transition-colors mb-3"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Consultar por WhatsApp
              </a>
              <Link
                href="/contacto"
                className="block w-full py-3 bg-[var(--primary)] hover:bg-[var(--primary-light)] text-white text-center rounded-lg font-semibold transition-colors"
              >
                Otras formas de contacto
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
