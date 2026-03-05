import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('⚠️ Supabase environment variables are missing! Check your .env.local file.');
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder'
);

export type User = {
  id: string;
  email: string;
  name: string;
  class_level: number;
  school_name?: string;
  avatar_url?: string;
  role: 'student' | 'admin';
  xp_points: number;
  level: number;
  badges: string[];
  created_at: string;
};

export type SimulationResult = {
  id: string;
  user_id: string;
  career: string;
  problem_solving: number;
  decision_making: number;
  empathy: number;
  logic_score: number;
  total_score: number;
  completed_at: string;
};

export type SkillResult = {
  id: string;
  user_id: string;
  category: string;
  score: number;
  strengths: string[];
  weaknesses: string[];
  suggested_careers: string[];
  completed_at: string;
};

export type ProgressTracking = {
  id: string;
  user_id: string;
  module_id: string;
  module_type: string;
  progress: number;
  completed: boolean;
  completed_at?: string;
};
