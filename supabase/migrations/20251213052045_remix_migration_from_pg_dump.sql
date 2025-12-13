CREATE EXTENSION IF NOT EXISTS "pg_graphql" WITH SCHEMA "graphql";
CREATE EXTENSION IF NOT EXISTS "pg_stat_statements" WITH SCHEMA "extensions";
CREATE EXTENSION IF NOT EXISTS "pgcrypto" WITH SCHEMA "extensions";
CREATE EXTENSION IF NOT EXISTS "plpgsql" WITH SCHEMA "pg_catalog";
CREATE EXTENSION IF NOT EXISTS "supabase_vault" WITH SCHEMA "vault";
CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA "extensions";
--
-- PostgreSQL database dump
--


-- Dumped from database version 17.6
-- Dumped by pg_dump version 18.1

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: public; Type: SCHEMA; Schema: -; Owner: -
--



--
-- Name: update_updated_at_column(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_updated_at_column() RETURNS trigger
    LANGUAGE plpgsql
    SET search_path TO 'public'
    AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;


SET default_table_access_method = heap;

--
-- Name: daily_goals; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.daily_goals (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    calories_goal integer DEFAULT 2000,
    protein_goal integer DEFAULT 50,
    carbs_goal integer DEFAULT 250,
    fat_goal integer DEFAULT 65,
    fiber_goal integer DEFAULT 25,
    water_goal_ml integer DEFAULT 2000,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: meal_plan_items; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.meal_plan_items (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    meal_plan_id uuid NOT NULL,
    recipe_id uuid,
    meal_date date NOT NULL,
    meal_type text NOT NULL,
    custom_meal_name text,
    notes text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT meal_plan_items_meal_type_check CHECK ((meal_type = ANY (ARRAY['breakfast'::text, 'lunch'::text, 'dinner'::text, 'snack'::text])))
);


--
-- Name: meal_plans; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.meal_plans (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    name text NOT NULL,
    start_date date NOT NULL,
    end_date date NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: nutrition_logs; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.nutrition_logs (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    log_date date NOT NULL,
    meal_type text NOT NULL,
    food_name text NOT NULL,
    calories integer,
    protein_grams numeric(6,2),
    carbs_grams numeric(6,2),
    fat_grams numeric(6,2),
    fiber_grams numeric(6,2),
    sugar_grams numeric(6,2),
    sodium_mg integer,
    serving_size text,
    servings numeric(4,2) DEFAULT 1,
    recipe_id uuid,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT nutrition_logs_meal_type_check CHECK ((meal_type = ANY (ARRAY['breakfast'::text, 'lunch'::text, 'dinner'::text, 'snack'::text])))
);


--
-- Name: recipes; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.recipes (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    title text NOT NULL,
    description text,
    ingredients jsonb DEFAULT '[]'::jsonb NOT NULL,
    instructions text[],
    prep_time_minutes integer,
    cook_time_minutes integer,
    servings integer DEFAULT 1,
    calories_per_serving integer,
    protein_grams numeric(6,2),
    carbs_grams numeric(6,2),
    fat_grams numeric(6,2),
    image_url text,
    tags text[],
    is_public boolean DEFAULT false,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: daily_goals daily_goals_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.daily_goals
    ADD CONSTRAINT daily_goals_pkey PRIMARY KEY (id);


--
-- Name: daily_goals daily_goals_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.daily_goals
    ADD CONSTRAINT daily_goals_user_id_key UNIQUE (user_id);


--
-- Name: meal_plan_items meal_plan_items_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.meal_plan_items
    ADD CONSTRAINT meal_plan_items_pkey PRIMARY KEY (id);


--
-- Name: meal_plans meal_plans_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.meal_plans
    ADD CONSTRAINT meal_plans_pkey PRIMARY KEY (id);


--
-- Name: nutrition_logs nutrition_logs_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.nutrition_logs
    ADD CONSTRAINT nutrition_logs_pkey PRIMARY KEY (id);


--
-- Name: recipes recipes_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.recipes
    ADD CONSTRAINT recipes_pkey PRIMARY KEY (id);


--
-- Name: idx_meal_plan_items_meal_date; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_meal_plan_items_meal_date ON public.meal_plan_items USING btree (meal_date);


--
-- Name: idx_meal_plan_items_meal_plan_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_meal_plan_items_meal_plan_id ON public.meal_plan_items USING btree (meal_plan_id);


--
-- Name: idx_meal_plans_user_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_meal_plans_user_id ON public.meal_plans USING btree (user_id);


--
-- Name: idx_nutrition_logs_log_date; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_nutrition_logs_log_date ON public.nutrition_logs USING btree (log_date);


--
-- Name: idx_nutrition_logs_user_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_nutrition_logs_user_id ON public.nutrition_logs USING btree (user_id);


--
-- Name: idx_recipes_is_public; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_recipes_is_public ON public.recipes USING btree (is_public);


--
-- Name: idx_recipes_user_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_recipes_user_id ON public.recipes USING btree (user_id);


--
-- Name: daily_goals update_daily_goals_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_daily_goals_updated_at BEFORE UPDATE ON public.daily_goals FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: meal_plans update_meal_plans_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_meal_plans_updated_at BEFORE UPDATE ON public.meal_plans FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: recipes update_recipes_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_recipes_updated_at BEFORE UPDATE ON public.recipes FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: daily_goals daily_goals_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.daily_goals
    ADD CONSTRAINT daily_goals_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: meal_plan_items meal_plan_items_meal_plan_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.meal_plan_items
    ADD CONSTRAINT meal_plan_items_meal_plan_id_fkey FOREIGN KEY (meal_plan_id) REFERENCES public.meal_plans(id) ON DELETE CASCADE;


--
-- Name: meal_plan_items meal_plan_items_recipe_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.meal_plan_items
    ADD CONSTRAINT meal_plan_items_recipe_id_fkey FOREIGN KEY (recipe_id) REFERENCES public.recipes(id) ON DELETE SET NULL;


--
-- Name: meal_plans meal_plans_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.meal_plans
    ADD CONSTRAINT meal_plans_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: nutrition_logs nutrition_logs_recipe_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.nutrition_logs
    ADD CONSTRAINT nutrition_logs_recipe_id_fkey FOREIGN KEY (recipe_id) REFERENCES public.recipes(id) ON DELETE SET NULL;


--
-- Name: nutrition_logs nutrition_logs_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.nutrition_logs
    ADD CONSTRAINT nutrition_logs_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: recipes recipes_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.recipes
    ADD CONSTRAINT recipes_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: meal_plan_items Users can create meal plan items; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create meal plan items" ON public.meal_plan_items FOR INSERT WITH CHECK ((EXISTS ( SELECT 1
   FROM public.meal_plans
  WHERE ((meal_plans.id = meal_plan_items.meal_plan_id) AND (meal_plans.user_id = auth.uid())))));


--
-- Name: daily_goals Users can create their own goals; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own goals" ON public.daily_goals FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: meal_plans Users can create their own meal plans; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own meal plans" ON public.meal_plans FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: nutrition_logs Users can create their own nutrition logs; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own nutrition logs" ON public.nutrition_logs FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: recipes Users can create their own recipes; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own recipes" ON public.recipes FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: meal_plan_items Users can delete meal plan items; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete meal plan items" ON public.meal_plan_items FOR DELETE USING ((EXISTS ( SELECT 1
   FROM public.meal_plans
  WHERE ((meal_plans.id = meal_plan_items.meal_plan_id) AND (meal_plans.user_id = auth.uid())))));


--
-- Name: meal_plans Users can delete their own meal plans; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own meal plans" ON public.meal_plans FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: nutrition_logs Users can delete their own nutrition logs; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own nutrition logs" ON public.nutrition_logs FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: recipes Users can delete their own recipes; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own recipes" ON public.recipes FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: meal_plan_items Users can update meal plan items; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update meal plan items" ON public.meal_plan_items FOR UPDATE USING ((EXISTS ( SELECT 1
   FROM public.meal_plans
  WHERE ((meal_plans.id = meal_plan_items.meal_plan_id) AND (meal_plans.user_id = auth.uid())))));


--
-- Name: daily_goals Users can update their own goals; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own goals" ON public.daily_goals FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: meal_plans Users can update their own meal plans; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own meal plans" ON public.meal_plans FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: nutrition_logs Users can update their own nutrition logs; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own nutrition logs" ON public.nutrition_logs FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: recipes Users can update their own recipes; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own recipes" ON public.recipes FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: recipes Users can view public recipes; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view public recipes" ON public.recipes FOR SELECT USING ((is_public = true));


--
-- Name: meal_plan_items Users can view their meal plan items; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their meal plan items" ON public.meal_plan_items FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.meal_plans
  WHERE ((meal_plans.id = meal_plan_items.meal_plan_id) AND (meal_plans.user_id = auth.uid())))));


--
-- Name: daily_goals Users can view their own goals; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own goals" ON public.daily_goals FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: meal_plans Users can view their own meal plans; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own meal plans" ON public.meal_plans FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: nutrition_logs Users can view their own nutrition logs; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own nutrition logs" ON public.nutrition_logs FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: recipes Users can view their own recipes; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own recipes" ON public.recipes FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: daily_goals; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.daily_goals ENABLE ROW LEVEL SECURITY;

--
-- Name: meal_plan_items; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.meal_plan_items ENABLE ROW LEVEL SECURITY;

--
-- Name: meal_plans; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.meal_plans ENABLE ROW LEVEL SECURITY;

--
-- Name: nutrition_logs; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.nutrition_logs ENABLE ROW LEVEL SECURITY;

--
-- Name: recipes; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.recipes ENABLE ROW LEVEL SECURITY;

--
-- PostgreSQL database dump complete
--


