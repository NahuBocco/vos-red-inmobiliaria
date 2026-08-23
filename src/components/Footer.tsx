import Link from 'next/link';
import { LogoFull } from './Logo';

export function Footer() {
  return (
    <footer className="bg-[var(--primary)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="mb-4">
              <svg
                width="140"
                height="50"
                viewBox="0 0 140 50"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <text
                  x="4"
                  y="32"
                  fontFamily="system-ui, -apple-system, sans-serif"
                  fontSize="28"
                  fontWeight="700"
                  fill="white"
                >
                  √Vos
                </text>
                <text
                  x="4"
                  y="46"
                  fontFamily="system-ui, -apple-system, sans-serif"
                  fontSize="10"
                  fontWeight="500"
                  fill="#0d9488"
                  letterSpacing="0.5"
                >
                  RED INMOBILIARIA
                </text>
              </svg>
            </div>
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
              <Link href="/" className="text-gray-300 hover:text-[var(--accent)] transition-colors">
                Inicio
              </Link>
              <Link href="/propiedades" className="text-gray-300 hover:text-[var(--accent)] transition-colors">
                Propiedades
              </Link>
              <Link href="/propiedades?operation=venta" className="text-gray-300 hover:text-[var(--accent)] transition-colors">
                Propiedades en Venta
              </Link>
              <Link href="/propiedades?operation=alquiler" className="text-gray-300 hover:text-[var(--accent)] transition-colors">
                Propiedades en Alquiler
              </Link>
              <Link href="/contacto" className="text-gray-300 hover:text-[var(--accent)] transition-colors">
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
