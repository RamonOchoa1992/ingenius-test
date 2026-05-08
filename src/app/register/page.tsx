'use client';
import { RegisterForm } from '@/components/auth/RegisterForm';

export default function RegisterPage() {
  return (
    <div className='flex min-h-screen items-center justify-center bg-slate-50 px-4'>
      <div className='bg-white p-8 rounded-xl shadow-xl w-full max-w-md'>
        <RegisterForm />
      </div>
    </div>
  );
}
