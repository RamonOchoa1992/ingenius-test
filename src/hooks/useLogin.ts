import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { authService } from '@/services/authService';
import { loginSchema, LoginFormData } from '@/schemas/authSchema';

export const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema),
  });

  const togglePassword = () => setShowPassword(!showPassword);

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    setError(null);

    const { error: authError } = await authService.signIn(data);

    if (authError) {
      const message =
        authError.message === 'Invalid login credentials'
          ? 'Correo o contraseña incorrectos'
          : authError.message;
      setError(message);
      setLoading(false);
    } else {
      router.push('/dashboard');
    }
  };

  return {
    onSubmit: handleSubmit(onSubmit),
    register,
    errors,
    loading,
    error,
    showPassword,
    togglePassword,
  };
};
