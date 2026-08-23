import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin | √Vos Red Inmobiliaria',
  description: 'Panel de administración',
  robots: 'noindex, nofollow'
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[var(--muted)]">
      {children}
    </div>
  );
}
