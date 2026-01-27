import { useEffect, useState, useCallback } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import type { Database } from '@/integrations/supabase/types';

type AppRole = Database['public']['Enums']['app_role'];

interface Profile {
  id: string;
  user_id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  hostel_block: string | null;
  room_number: string | null;
  avatar_url: string | null;
}

interface AuthState {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  roles: AppRole[];
  loading: boolean;
}

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    session: null,
    profile: null,
    roles: [],
    loading: true,
  });

  const fetchUserData = useCallback(async (userId: string) => {
    try {
      // Fetch profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      // Fetch roles
      const { data: userRoles } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', userId);

      const roles = userRoles?.map(r => r.role) || [];

      return { profile, roles };
    } catch (error) {
      console.error('Error fetching user data:', error);
      return { profile: null, roles: [] };
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (!isMounted) return;
        
        if (session?.user) {
          // Use setTimeout to prevent blocking the auth state change
          setTimeout(async () => {
            if (!isMounted) return;
            const { profile, roles } = await fetchUserData(session.user.id);
            if (isMounted) {
              setAuthState({
                user: session.user,
                session,
                profile,
                roles,
                loading: false,
              });
            }
          }, 0);
        } else {
          setAuthState({
            user: null,
            session: null,
            profile: null,
            roles: [],
            loading: false,
          });
        }
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!isMounted) return;
      
      if (session?.user) {
        const { profile, roles } = await fetchUserData(session.user.id);
        if (isMounted) {
          setAuthState({
            user: session.user,
            session,
            profile,
            roles,
            loading: false,
          });
        }
      } else {
        if (isMounted) {
          setAuthState(prev => ({ ...prev, loading: false }));
        }
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [fetchUserData]);

  const signUp = async (email: string, password: string, fullName?: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: window.location.origin,
        data: {
          full_name: fullName,
        },
      },
    });
    
    if (error) throw error;
    return data;
  };

  const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    if (error) throw error;
    return data;
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  const updateProfile = async (updates: Partial<Profile>) => {
    if (!authState.user) throw new Error('Not authenticated');
    
    const { error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('user_id', authState.user.id);
    
    if (error) throw error;
    
    // Refresh profile data
    const { profile, roles } = await fetchUserData(authState.user.id);
    setAuthState(prev => ({ ...prev, profile, roles }));
  };

  const hasRole = (role: AppRole) => authState.roles.includes(role);
  const isAdmin = () => hasRole('admin');
  const isStaff = () => 
    hasRole('admin') || 
    hasRole('maintenance_staff') || 
    hasRole('canteen_staff') || 
    hasRole('transport_staff');
  const isStudent = () => hasRole('student');

  return {
    ...authState,
    signUp,
    signIn,
    signOut,
    updateProfile,
    hasRole,
    isAdmin,
    isStaff,
    isStudent,
  };
}