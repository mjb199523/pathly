'use client';
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase, User } from '@/lib/supabase';

type AuthContextType = {
    user: User | null;
    loading: boolean;
    signUp: (email: string, password: string, name: string, classLevel: number, schoolName?: string) => Promise<{ error?: string }>;
    signIn: (email: string, password: string) => Promise<{ error?: string }>;
    signOut: () => Promise<void>;
    updateProfile: (updates: Partial<User>) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkUser();
        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
            if (session?.user) {
                await fetchProfile(session.user.id);
            } else {
                setUser(null);
            }
            setLoading(false);
        });
        return () => subscription.unsubscribe();
    }, []);

    async function checkUser() {
        try {
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.user) {
                await fetchProfile(session.user.id);
            }
        } catch (error) {
            console.error('Error checking user:', error);
        } finally {
            setLoading(false);
        }
    }

    async function fetchProfile(userId: string) {
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', userId)
            .single();

        if (data && !error) {
            setUser(data as User);
        }
    }

    async function signUp(email: string, password: string, name: string, classLevel: number, schoolName?: string) {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) return { error: error.message };

        if (data.user) {
            const { error: profileError } = await supabase.from('users').insert({
                id: data.user.id,
                email,
                name,
                class_level: classLevel,
                school_name: schoolName || null,
                role: 'student',
                xp_points: 0,
                level: 1,
                badges: [],
            });
            if (profileError) return { error: profileError.message };
            await fetchProfile(data.user.id);
        }
        return {};
    }

    async function signIn(email: string, password: string) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) return { error: error.message };
        return {};
    }

    async function signOut() {
        await supabase.auth.signOut();
        setUser(null);
    }

    async function updateProfile(updates: Partial<User>) {
        if (!user) return;
        const { error } = await supabase.from('users').update(updates).eq('id', user.id);
        if (!error) {
            setUser({ ...user, ...updates });
        }
    }

    return (
        <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) throw new Error('useAuth must be used within AuthProvider');
    return context;
}
