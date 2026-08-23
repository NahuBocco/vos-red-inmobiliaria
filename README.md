# √Vos Red Inmobiliaria

Sitio web inmobiliario para √Vos Red Inmobiliaria, Córdoba Capital, Argentina.

## Stack

- **Framework**: Next.js 16 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Despliegue**: Compatible con Vercel

## Características

### Sitio Público
- **Inicio** (`/`): Página principal con propiedades destacadas y servicios
- **Propiedades** (`/propiedades`): Listado con filtros (operación, tipo, barrio, precio, dormitorios)
- **Detalle** (`/propiedades/[id]`): Página de detalle de propiedad
- **Contacto** (`/contacto`): Formulario de contacto

### Admin Backoffice
- **Panel Admin** (`/admin`): Acceso protegido por contraseña
- CRUD completo de propiedades
- Toggle de publicación y destacados
- Gestión de imágenes por URL

## Variables de Entorno

```env
ADMIN_PASSWORD=tu_contraseña_segura
```

Si no se define, la contraseña por defecto es `admin123`.

## Desarrollo

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Build
npm run build

# Producción
npm start
```

## Propiedades Seed

El proyecto incluye 6 propiedades de ejemplo en diferentes barrios de Córdoba:
- Nueva Córdoba
- Güemes
- Centro
- Cerro de las Rosas
- Alta Córdoba
- Villa Belgrano

## Marca

- **Colores**: Primary #0B1F3A, Accent teal #0d9488
- **Logo**: √Vos (SVG wordmark)
- **Zonaprop**: ~66 avisos, ID 30585895

---

√Vos Red Inmobiliaria © 2024
