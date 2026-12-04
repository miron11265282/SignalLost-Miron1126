-- УСТАРЕЛО: вся схема теперь в одном месте, MironHub/supabase/migrations (применяется workflow Database). Этот файл оставлен для истории.
-- Рейтинг Signal Lost (необязательно). Выполнить один раз в SQL Editor проекта Supabase.
create table if not exists public.signallost_scores (
  pid text primary key check (char_length(pid) between 4 and 24),
  name text not null check (char_length(name) between 1 and 16),
  score integer not null check (score between 0 and 20000),
  updated_at timestamptz not null default now()
);
alter table public.signallost_scores enable row level security;
create policy "scores readable" on public.signallost_scores for select using (true);
create policy "scores insert" on public.signallost_scores for insert with check (true);
create policy "scores update" on public.signallost_scores for update using (true) with check (true);
