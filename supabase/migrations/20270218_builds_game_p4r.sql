-- Builds de Persona 4 Revival
-- PREPARADO, SIN APLICAR: correr en Supabase antes de abrir la sección de builds de Revival.
alter table public.builds drop constraint builds_game_check;
alter table public.builds add constraint builds_game_check check (game = any (array['p5r','p3r','p4g','p5s','p5','p4r']));
