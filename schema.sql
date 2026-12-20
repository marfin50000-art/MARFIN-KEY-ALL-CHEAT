create extension if not exists pgcrypto;

create table if not exists public.license_keys (
  id uuid primary key default gen_random_uuid(),
  license_key text unique not null,
  status text not null default 'active'
    check (status in ('active', 'revoked')),
  expires_at timestamptz,
  device_limit integer not null default 1 check (device_limit between 1 and 20),
  created_at timestamptz not null default now(),
  note text
);

-- Do not expose this table with an anon/public key.
alter table public.license_keys enable row level security;
-- No public policies: only the server's service-role key may access this table.
