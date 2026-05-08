'use client';
import { useDashboard } from '@/hooks/useDashboard';

export const UserStats = () => {
  const { user, loading } = useDashboard();

  if (loading) {
    return (
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse'>
        {[1, 2, 3].map((i) => (
          <div key={i} className='h-32 bg-gray-200 rounded-xl'></div>
        ))}
      </div>
    );
  }

  return (
    <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
      {/* Tarjeta de Usuario */}
      <div className='bg-white p-6 rounded-xl shadow-sm border border-gray-100'>
        <p className='text-sm font-medium text-gray-500 uppercase tracking-wider'>
          Usuario Activo
        </p>
        <p className='mt-2 text-lg font-semibold text-gray-900 truncate'>
          {user?.email}
        </p>
        <div className='mt-4'>
          <span className='inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800'>
            Verificado
          </span>
        </div>
      </div>

      {/* Tarjeta de Último Acceso */}
      <div className='bg-white p-6 rounded-xl shadow-sm border border-gray-100'>
        <p className='text-sm font-medium text-gray-500 uppercase tracking-wider'>
          Último Acceso
        </p>
        <p className='mt-2 text-2xl font-bold text-gray-900'>
          {user?.last_sign_in_at
            ? new Date(user.last_sign_in_at).toLocaleDateString()
            : 'Hoy'}
        </p>
      </div>

      {/* Tarjeta de Rol (Placeholder para tu evolución a Architect) */}
      <div className='bg-white p-6 rounded-xl shadow-sm border border-gray-100'>
        <p className='text-sm font-medium text-gray-500 uppercase tracking-wider'>
          Perfil Profesional
        </p>
        <p className='mt-2 text-2xl font-bold text-indigo-600'>
          Senior Developer
        </p>
        <p className='text-xs text-gray-400 mt-1'>
          Camino a: Software Architect
        </p>
      </div>
    </div>
  );
};
