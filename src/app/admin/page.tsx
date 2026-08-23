'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Property } from '@/types/property';

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const isAuth = sessionStorage.getItem('admin_authenticated');
    if (isAuth === 'true') {
      setAuthenticated(true);
      fetchProperties();
    }
  }, []);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/properties');
      const data = await res.json();
      setProperties(data);
    } catch {
      console.error('Error fetching properties');
    }
    setLoading(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      
      if (res.ok) {
        sessionStorage.setItem('admin_authenticated', 'true');
        setAuthenticated(true);
        fetchProperties();
      } else {
        setError('Contraseña incorrecta');
      }
    } catch {
      setError('Error de conexión');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_authenticated');
    setAuthenticated(false);
    setPassword('');
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de que querés eliminar esta propiedad?')) return;
    
    try {
      await fetch(`/api/admin/properties/${id}`, { method: 'DELETE' });
      fetchProperties();
    } catch {
      console.error('Error deleting property');
    }
  };

  const handleTogglePublish = async (id: string, published: boolean) => {
    try {
      await fetch(`/api/admin/properties/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published: !published })
      });
      fetchProperties();
    } catch {
      console.error('Error updating property');
    }
  };

  const handleToggleFeatured = async (id: string, featured: boolean) => {
    try {
      await fetch(`/api/admin/properties/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ featured: !featured })
      });
      fetchProperties();
    } catch {
      console.error('Error updating property');
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-[var(--primary)]">√Vos Admin</h1>
            <p className="text-[var(--muted-foreground)] mt-2">Ingresá tu contraseña para acceder</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[var(--foreground)] mb-2">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                placeholder="Ingresá tu contraseña"
                required
              />
            </div>
            
            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}
            
            <button
              type="submit"
              className="w-full py-3 bg-[var(--primary)] hover:bg-[var(--primary-light)] text-white rounded-lg font-semibold transition-colors"
            >
              Ingresar
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[var(--foreground)]">Panel de Administración</h1>
          <p className="text-[var(--muted-foreground)]">Gestioná las propiedades de √Vos Red Inmobiliaria</p>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/admin/propiedades/nueva"
            className="px-6 py-2 bg-[var(--primary)] hover:bg-[var(--primary-light)] text-white rounded-lg font-medium transition-colors"
          >
            + Nueva propiedad
          </Link>
          <button
            onClick={handleLogout}
            className="px-4 py-2 border border-[var(--border)] text-[var(--muted-foreground)] rounded-lg hover:bg-[var(--muted)] transition-colors"
          >
            Cerrar sesión
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primary)] mx-auto"></div>
          <p className="text-[var(--muted-foreground)] mt-4">Cargando propiedades...</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[var(--muted)]">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[var(--foreground)]">Propiedad</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[var(--foreground)]">Tipo</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[var(--foreground)]">Operación</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[var(--foreground)]">Precio</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[var(--foreground)]">Estado</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-[var(--foreground)]">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {properties.map((property) => (
                  <tr key={property.id} className="hover:bg-[var(--muted)]/50">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-[var(--foreground)]">{property.title}</p>
                        <p className="text-sm text-[var(--muted-foreground)]">{property.neighborhood}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[var(--foreground)] capitalize">{property.type}</td>
                    <td className="px-6 py-4 text-[var(--foreground)] capitalize">{property.operation}</td>
                    <td className="px-6 py-4 text-[var(--foreground)]">
                      {property.currency} {property.price.toLocaleString('es-AR')}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          property.published ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {property.published ? 'Publicado' : 'Borrador'}
                        </span>
                        {property.featured && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                            Destacado
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/propiedades/${property.id}`}
                          className="p-2 text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                          title="Ver"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </Link>
                        <Link
                          href={`/admin/propiedades/${property.id}`}
                          className="p-2 text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                          title="Editar"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </Link>
                        <button
                          onClick={() => handleTogglePublish(property.id, property.published)}
                          className="p-2 text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                          title={property.published ? 'Despublicar' : 'Publicar'}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleToggleFeatured(property.id, property.featured)}
                          className={`p-2 transition-colors ${
                            property.featured ? 'text-amber-500 hover:text-amber-600' : 'text-[var(--muted-foreground)] hover:text-amber-500'
                          }`}
                          title={property.featured ? 'Quitar destacado' : 'Destacar'}
                        >
                          <svg className="w-5 h-5" fill={property.featured ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDelete(property.id)}
                          className="p-2 text-[var(--muted-foreground)] hover:text-red-500 transition-colors"
                          title="Eliminar"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {properties.length === 0 && (
            <div className="text-center py-12">
              <p className="text-[var(--muted-foreground)]">No hay propiedades registradas</p>
              <Link
                href="/admin/propiedades/nueva"
                className="inline-block mt-4 text-[var(--primary)] hover:underline"
              >
                Crear la primera propiedad
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
