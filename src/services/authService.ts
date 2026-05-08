import { supabase } from '@/lib/supabase';
import { Credentials } from '@/types/auth';

export const authService = {
  signIn: async ({ email, password }: Credentials) => {
    return await supabase.auth.signInWithPassword({
      email,
      password: password!,
    });
  },

  signUp: async ({ email, password }: Credentials) => {
    return await supabase.auth.signUp({
      email,
      password: password!,
      options: {
        //emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  },

  signOut: async () => {
    return await supabase.auth.signOut();
  },
};
