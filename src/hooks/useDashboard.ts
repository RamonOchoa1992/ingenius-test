import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { User } from '@supabase/supabase-js'; // Tipado oficial

export const useDashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const router = useRouter();

  useEffect(() => {
    const getUserData = async () => {
      try {
        setLoading(true);
        const {
          data: { user },
          error,
        } = await supabase.auth.getUser();

        if (error) {
          console.error('Error obteniendo usuario:', error.message);
          return;
        }

        setUser(user);
      } catch (err) {
        console.error('Error inesperado en el Dashboard:', err);
      } finally {
        setLoading(false);
      }
    };

    getUserData();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/login');
    router.refresh();
  };

  return {
    user,
    loading,
    handleSignOut,
  };
};
