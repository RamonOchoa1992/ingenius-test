'use client';
import { ReactNode, useEffect } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
    }
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className='fixed inset-0 z-50 overflow-y-auto'
      role='dialog'
      aria-modal='true'
    >
      <div
        className='fixed inset-0 bg-slate-900/80 backdrop-blur-sm transition-opacity'
        onClick={onClose}
        aria-hidden='true'
      />

      <div className='flex min-h-full items-center justify-center p-4 text-center sm:p-0'>
        <div className='relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-lg animate-modal-in'>
          <div className='border-b border-gray-100 bg-gray-50 px-6 py-4'>
            <div className='flex items-center justify-between'>
              <h3
                className='text-xl font-semibold leading-6 text-gray-950'
                id='modal-title'
              >
                {title}
              </h3>
              <button
                onClick={onClose}
                type='button'
                className='rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer'
              >
                <span className='sr-only'>Cerrar</span>
                &#x2715;
              </button>
            </div>
          </div>

          <div className='bg-white px-6 py-6'>{children}</div>
        </div>
      </div>
    </div>
  );
};
