import Link from 'next/link';
import { LogoIcon } from './Logo';

export function Footer() {
  return (
    <footer className="bg-[var(--primary)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="bg-white/10 rounded-lg p-1">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="√Vos"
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
              </div>
              <div>
                <span className="font-bold text-xl">√Vos</span>
                <span className="block text-xs text-gray-300 tracking-wider uppercase">Red Inmobiliaria</span>
              </div>
            </div>
            <p className="text-gray-300 text-sm italic mb-2">
              El Mejor Comienzo
            </p>
            <p className="text-gray-300 text-sm">
              Córdoba Capital, Argentina
            </p>
            <p className="text-gray-400 text-xs mt-2">
              Zonaprop ~66 avisos • ID 30585895
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Navegación</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                Inicio
              </Link>
              <Link href="/propiedades" className="text-gray-300 hover:text-white transition-colors">
                Propiedades
              </Link>
              <Link href="/propiedades?operation=venta" className="text-gray-300 hover:text-white transition-colors">
                Propiedades en Venta
              </Link>
              <Link href="/propiedades?operation=alquiler" className="text-gray-300 hover:text-white transition-colors">
                Propiedades en Alquiler
              </Link>
              <Link href="/contacto" className="text-gray-300 hover:text-white transition-colors">
                Contacto
              </Link>
            </nav>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Barrios</h3>
            <div className="flex flex-col gap-2 text-gray-300 text-sm">
              <span>Nueva Córdoba</span>
              <span>Güemes</span>
              <span>Centro</span>
              <span>Cerro de las Rosas</span>
              <span>Alta Córdoba</span>
              <span>Villa Belgrano</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} √Vos Red Inmobiliaria. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
