import { User } from '@supabase/supabase-js';

export interface Credentials {
  email: string;
  password: string;
}

export interface AuthState {
  user: User | null; // Cambiado de any a User
  loading: boolean;
  error: string | null;
}
