alter table public.projects
  add column if not exists architecture text,
  add column if not exists performance text,
  add column if not exists technical_choices text,
  add column if not exists results text;
