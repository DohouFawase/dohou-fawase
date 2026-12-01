alter table public.projects
  add column if not exists context text,
  add column if not exists use_cases text,
  add column if not exists key_features text,
  add column if not exists contribution text,
  add column if not exists challenges text;
