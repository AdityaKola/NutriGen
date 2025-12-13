import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import type { Tables, TablesInsert } from '@/integrations/supabase/types';

type NutritionLog = Tables<'nutrition_logs'>;
type NutritionLogInsert = TablesInsert<'nutrition_logs'>;
type DailyGoals = Tables<'daily_goals'>;

export function useNutritionTracker() {
  const [logs, setLogs] = useState<NutritionLog[]>([]);
  const [goals, setGoals] = useState<DailyGoals | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  const today = new Date().toISOString().split('T')[0];

  const fetchTodaysLogs = async () => {
    if (!user) {
      setLogs([]);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('nutrition_logs')
        .select('*')
        .eq('user_id', user.id)
        .eq('log_date', today)
        .order('created_at', { ascending: true });

      if (error) throw error;
      setLogs(data || []);
    } catch (error: any) {
      console.error('Error fetching nutrition logs:', error);
      toast({
        title: 'Error loading logs',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchGoals = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('daily_goals')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setGoals(data);
      } else {
        // Create default goals for new user
        const { data: newGoals, error: insertError } = await supabase
          .from('daily_goals')
          .insert({ user_id: user.id })
          .select()
          .single();

        if (insertError) throw insertError;
        setGoals(newGoals);
      }
    } catch (error: any) {
      console.error('Error fetching goals:', error);
    }
  };

  useEffect(() => {
    fetchTodaysLogs();
    fetchGoals();
  }, [user]);

  const addMeal = async (meal: Omit<NutritionLogInsert, 'user_id' | 'log_date'>) => {
    if (!user) {
      toast({
        title: 'Please sign in',
        description: 'You need to be signed in to log meals.',
        variant: 'destructive',
      });
      return null;
    }

    try {
      const newLog: NutritionLogInsert = {
        ...meal,
        user_id: user.id,
        log_date: today,
      };

      const { data, error } = await supabase
        .from('nutrition_logs')
        .insert(newLog)
        .select()
        .single();

      if (error) throw error;

      setLogs((prev) => [...prev, data]);
      toast({
        title: 'Meal logged!',
        description: `${meal.food_name} has been added to your log.`,
      });

      return data;
    } catch (error: any) {
      console.error('Error adding meal:', error);
      toast({
        title: 'Error logging meal',
        description: error.message,
        variant: 'destructive',
      });
      return null;
    }
  };

  const deleteMeal = async (id: string) => {
    try {
      const { error } = await supabase.from('nutrition_logs').delete().eq('id', id);
      if (error) throw error;
      setLogs((prev) => prev.filter((log) => log.id !== id));
      toast({
        title: 'Meal removed',
        description: 'The meal has been removed from your log.',
      });
    } catch (error: any) {
      toast({
        title: 'Error removing meal',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const updateGoals = async (newGoals: Partial<DailyGoals>) => {
    if (!user || !goals) return;

    try {
      const { data, error } = await supabase
        .from('daily_goals')
        .update(newGoals)
        .eq('id', goals.id)
        .select()
        .single();

      if (error) throw error;
      setGoals(data);
      toast({
        title: 'Goals updated',
        description: 'Your daily goals have been saved.',
      });
    } catch (error: any) {
      toast({
        title: 'Error updating goals',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const getWeeklyLogs = async () => {
    if (!user) return [];

    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weekAgoStr = weekAgo.toISOString().split('T')[0];

    try {
      const { data, error } = await supabase
        .from('nutrition_logs')
        .select('*')
        .eq('user_id', user.id)
        .gte('log_date', weekAgoStr)
        .order('log_date', { ascending: true });

      if (error) throw error;
      return data || [];
    } catch (error: any) {
      console.error('Error fetching weekly logs:', error);
      return [];
    }
  };

  // Calculate totals
  const totals = logs.reduce(
    (acc, log) => ({
      calories: acc.calories + (log.calories || 0),
      protein: acc.protein + Number(log.protein_grams || 0),
      carbs: acc.carbs + Number(log.carbs_grams || 0),
      fat: acc.fat + Number(log.fat_grams || 0),
      fiber: acc.fiber + Number(log.fiber_grams || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
  );

  return {
    logs,
    goals,
    totals,
    loading,
    addMeal,
    deleteMeal,
    updateGoals,
    getWeeklyLogs,
    refetch: fetchTodaysLogs,
  };
}
