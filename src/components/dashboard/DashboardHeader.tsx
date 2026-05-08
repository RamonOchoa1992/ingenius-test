'use client';
import { useDashboard } from '@/hooks/useDashboard';

export const DashboardHeader = () => {
  const { user, handleSignOut } = useDashboard();

  return (
    <nav className='bg-white shadow-sm border-b'>
      <div className='max-w-7xl mx-auto px-4 h-16 flex justify-between items-center'>
        <span className='font-bold text-indigo-600 text-xl'>
          App Arquitecto
        </span>
        <div className='flex items-center gap-4'>
          <span className='text-sm text-gray-600'>{user?.email}</span>
          <button
            onClick={handleSignOut}
            className='text-sm bg-red-50 text-red-600 px-3 py-1 rounded hover:bg-red-100 transition cursor-pointer'
          >
            Cerrar Sesión
          </button>
        </div>
      </div>
    </nav>
  );
};
