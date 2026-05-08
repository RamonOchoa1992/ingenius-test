'use client';
import { LoginForm } from '@/components/auth/LoginForm';

export default function LoginPage() {
  return (
    <div className='flex min-h-screen items-center justify-center bg-slate-50 px-4'>
      <div className='bg-white p-8 rounded-xl shadow-xl w-full max-w-md border border-slate-100'>
        <LoginForm />
      </div>
    </div>
  );
}
