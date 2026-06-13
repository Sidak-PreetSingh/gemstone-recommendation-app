-- Users table (handled by Supabase Auth)

-- Gemstones table
create table gemstones (
  id uuid default gen_random_uuid() primary key,
  name text not null unique,
  slug text not null unique,
  description text not null,
  properties text[] not null default '{}',
  zodiac_signs text[] not null default '{}',
  chakras text[] not null default '{}',
  colors text[] not null default '{}',
  intentions text[] not null default '{}',
  hardness numeric(3,1),
  origin text,
  image_url text,
  price_range text,
  created_at timestamp with time zone default now()
);

-- Recommendations history
create table recommendations (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  quiz_input jsonb not null,
  recommended_gemstones jsonb not null,
  ai_explanation text not null,
  created_at timestamp with time zone default now()
);

-- Row Level Security
alter table gemstones enable row level security;
alter table recommendations enable row level security;

create policy "Gemstones are publicly readable"
  on gemstones for select using (true);

create policy "Users can view their own recommendations"
  on recommendations for select
  using (auth.uid() = user_id);

create policy "Users can insert their own recommendations"
  on recommendations for insert
  with check (auth.uid() = user_id);

create policy "Users can delete their own recommendations"
  on recommendations for delete
  using (auth.uid() = user_id);
