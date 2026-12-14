create table if not exists applications (
  id text primary key,
  name text not null,
  prefecture_code text not null,
  platforms jsonb not null default '[]'::jsonb,
  presences jsonb not null default '[]'::jsonb,
  primary_url text,
  extra_links jsonb not null default '[]'::jsonb,
  tags jsonb not null default '[]'::jsonb,
  local_tags jsonb not null default '[]'::jsonb,
  introduction text not null default '',
  contact_email text,
  status text not null,
  review_note text,
  created_at timestamptz not null,
  updated_at timestamptz not null
);

create index if not exists applications_status_idx on applications (status);
create index if not exists applications_created_at_idx on applications (created_at desc);
