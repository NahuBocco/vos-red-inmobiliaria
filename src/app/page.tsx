import Link from 'next/link';
import { PropertyCard } from '@/components/PropertyCard';
import { getFeaturedProperties } from '@/lib/properties-store';

export default function HomePage() {
  const featuredProperties = getFeaturedProperties().slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[var(--primary)] to-[var(--primary-light)] text-white py-24 md:py-32">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80')] bg-cover bg-center opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-4">
              <svg
                width="80"
                height="80"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="5" y="5" width="90" height="90" rx="12" fill="rgba(255,255,255,0.15)" />
                <path
                  d="M25 45 L45 75 L75 25"
                  stroke="white"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
              <div className="text-left">
                <span className="text-4xl md:text-5xl font-bold block">√Vos</span>
                <span className="text-sm md:text-base tracking-widest uppercase text-gray-300 block">Red Inmobiliaria</span>
              </div>
            </div>
          </div>
          <p className="text-lg md:text-xl text-gray-300 italic mb-4">El Mejor Comienzo</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Tu hogar ideal en Córdoba
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto">
            Encontrá la propiedad perfecta con la inmobiliaria de confianza de Córdoba Capital
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/propiedades?operation=venta"
              className="px-8 py-4 bg-white hover:bg-gray-100 text-[var(--primary)] rounded-lg font-semibold transition-colors text-lg"
            >
              Ver propiedades en venta
            </Link>
            <Link
              href="/propiedades?operation=alquiler"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 border-2 border-white text-white rounded-lg font-semibold transition-colors text-lg"
            >
              Ver propiedades en alquiler
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-[var(--muted)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-[var(--primary)] mb-2">~66</div>
              <div className="text-[var(--muted-foreground)]">Avisos activos</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[var(--primary)] mb-2">6+</div>
              <div className="text-[var(--muted-foreground)]">Barrios</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[var(--primary)] mb-2">100%</div>
              <div className="text-[var(--muted-foreground)]">Compromiso</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[var(--primary)] mb-2">24/7</div>
              <div className="text-[var(--muted-foreground)]">Disponibilidad</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4">
              Propiedades Destacadas
            </h2>
            <p className="text-[var(--muted-foreground)] text-lg max-w-2xl mx-auto">
              Las mejores opciones seleccionadas para vos en los barrios más buscados de Córdoba
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/propiedades"
              className="inline-flex items-center gap-2 px-8 py-3 bg-[var(--primary)] hover:bg-[var(--primary-light)] text-white rounded-lg font-semibold transition-colors"
            >
              Ver todas las propiedades
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-[var(--muted)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4">
              Nuestros Servicios
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="w-16 h-16 bg-[var(--primary)]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Venta de Propiedades</h3>
              <p className="text-[var(--muted-foreground)]">
                Te ayudamos a vender tu propiedad al mejor precio del mercado con nuestra experiencia.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="w-16 h-16 bg-[var(--accent)]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Alquiler de Propiedades</h3>
              <p className="text-[var(--muted-foreground)]">
                Gestionamos el alquiler de tu propiedad con inquilinos calificados y confiables.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="w-16 h-16 bg-[var(--primary)]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Tasaciones</h3>
              <p className="text-[var(--muted-foreground)]">
                Realizamos tasaciones precisas y actualizadas del valor de tu propiedad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-light)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            ¿Querés vender o alquilar tu propiedad?
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            Contactanos y te ayudamos a encontrar el mejor comprador o inquilino para tu propiedad
          </p>
          <Link
            href="/contacto"
            className="inline-block px-8 py-4 bg-white hover:bg-gray-100 text-[var(--primary)] rounded-lg font-semibold transition-colors text-lg"
          >
            Contactanos ahora
          </Link>
        </div>
      </section>
    </>
  );
}
