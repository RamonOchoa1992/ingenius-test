'use client';
import Link from 'next/link';
import { useRegister } from '@/hooks/useRegister';

export const RegisterForm = () => {
  const {
    onSubmit,
    register,
    errors,
    loading,
    error,
    success,
    showPass,
    setShowPass,
    showConfirm,
    setShowConfirm,
  } = useRegister();

  if (success) {
    return (
      <div className='text-center space-y-4 animate-in fade-in zoom-in duration-500'>
        <div className='bg-green-100 text-green-700 p-4 rounded-lg border border-green-200'>
          <p className='font-bold text-lg'>¡Registro exitoso!</p>
        </div>
        <Link
          href='/login'
          className='block text-blue-600 font-bold hover:underline cursor-pointer transition-all'
        >
          Ir al Login
        </Link>
      </div>
    );
  }

  return (
    <div className='space-y-6'>
      <div className='text-center space-y-2'>
        <h1 className='text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900'>
          Crea tu cuenta
        </h1>
        <p className='text-sm text-slate-500 font-medium'>
          Únete a Ingenius y comienza a gestionar tus proyectos
        </p>
      </div>

      <form className='space-y-4' onSubmit={onSubmit}>
        {error && (
          <div className='bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-100 animate-in fade-in duration-300'>
            {error}
          </div>
        )}

        <div>
          <label className='block text-sm font-semibold text-slate-700 mb-1'>
            Email
          </label>
          <input
            {...register('email')}
            type='email'
            placeholder='ejemplo@ingenius.com'
            className={`w-full p-3 border rounded-lg outline-none transition-all text-gray-900 ${
              errors.email
                ? 'border-red-500 focus:ring-2 focus:ring-red-100'
                : 'border-gray-300 focus:ring-2 focus:ring-blue-500'
            }`}
          />
          {errors.email && (
            <p className='text-red-500 text-xs mt-1 font-medium'>
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div className='relative'>
          <label className='block text-sm font-semibold text-slate-700 mb-1'>
            Contraseña
          </label>
          <div className='relative'>
            <input
              {...register('password')}
              type={showPass ? 'text' : 'password'}
              placeholder='Mín. 8 caracteres (A, a, 1, #)'
              className={`w-full p-3 border rounded-lg outline-none pr-12 text-gray-900 transition-all ${
                errors.password
                  ? 'border-red-500 focus:ring-2 focus:ring-red-100'
                  : 'border-gray-300 focus:ring-2 focus:ring-blue-500'
              }`}
            />
            <button
              type='button'
              onClick={() => setShowPass(!showPass)}
              className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600 cursor-pointer transition-colors p-1 rounded-md hover:bg-blue-50'
            >
              {showPass ? <EyeSlashIcon /> : <EyeIcon />}
            </button>
          </div>
          {errors.password && (
            <p className='text-red-500 text-xs mt-1 font-medium'>
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Confirm Password Field */}
        <div className='relative'>
          <label className='block text-sm font-semibold text-slate-700 mb-1'>
            Confirmar Contraseña
          </label>
          <div className='relative'>
            <input
              {...register('confirmPassword')}
              type={showConfirm ? 'text' : 'password'}
              placeholder='Repite tu contraseña'
              className={`w-full p-3 border rounded-lg outline-none pr-12 text-gray-900 transition-all ${
                errors.confirmPassword
                  ? 'border-red-500 focus:ring-2 focus:ring-red-100'
                  : 'border-gray-300 focus:ring-2 focus:ring-blue-500'
              }`}
            />
            <button
              type='button'
              onClick={() => setShowConfirm(!showConfirm)}
              className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600 cursor-pointer transition-colors p-1 rounded-md hover:bg-blue-50'
            >
              {showConfirm ? <EyeSlashIcon /> : <EyeIcon />}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className='text-red-500 text-xs mt-1 font-medium'>
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <button
          type='submit'
          disabled={loading}
          className='w-full bg-blue-600 hover:bg-blue-700 text-white font-bold p-3 rounded-lg shadow-md disabled:bg-blue-300 disabled:cursor-not-allowed cursor-pointer transform active:scale-[0.98] transition-all mt-4'
        >
          {loading ? (
            <span className='flex items-center justify-center gap-2'>
              <svg
                className='animate-spin h-5 w-5 text-white'
                viewBox='0 0 24 24'
              >
                <circle
                  className='opacity-25'
                  cx='12'
                  cy='12'
                  r='10'
                  stroke='currentColor'
                  strokeWidth='4'
                  fill='none'
                ></circle>
                <path
                  className='opacity-75'
                  fill='currentColor'
                  d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                ></path>
              </svg>
              Creando cuenta...
            </span>
          ) : (
            'Registrarse'
          )}
        </button>

        <div className='text-center pt-4 border-t border-gray-100'>
          <p className='text-sm text-gray-500'>
            ¿Ya tienes cuenta?{' '}
            <Link
              href='/login'
              className='text-blue-600 font-bold hover:underline cursor-pointer'
            >
              Inicia sesión
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

// Componentes SVG faltantes agregados aquí abajo:
const EyeIcon = () => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    fill='none'
    viewBox='0 0 24 24'
    strokeWidth={1.5}
    stroke='currentColor'
    className='w-5 h-5'
  >
    <path
      strokeLinecap='round'
      strokeLinejoin='round'
      d='M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z'
    />
    <path
      strokeLinecap='round'
      strokeLinejoin='round'
      d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'
    />
  </svg>
);

const EyeSlashIcon = () => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    fill='none'
    viewBox='0 0 24 24'
    strokeWidth={1.5}
    stroke='currentColor'
    className='w-5 h-5'
  >
    <path
      strokeLinecap='round'
      strokeLinejoin='round'
      d='M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88'
    />
  </svg>
);
