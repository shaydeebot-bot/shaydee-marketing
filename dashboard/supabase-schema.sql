-- Projects
create table projects (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text not null unique,
  color text not null default '#6366f1',
  url text,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- Social accounts (per project, per platform)
create table accounts (
  id uuid default gen_random_uuid() primary key,
  project text not null,
  platform text not null check (platform in ('twitter', 'reddit', 'linkedin', 'instagram', 'producthunt')),
  account_name text not null,
  credentials_ref text,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- Posts queue
create table posts (
  id uuid default gen_random_uuid() primary key,
  project text not null,
  platform text not null check (platform in ('twitter', 'reddit', 'linkedin', 'instagram', 'producthunt', 'blog')),
  account_id uuid references accounts(id),
  content text not null,
  media_description text,
  scheduled_date date not null,
  scheduled_time time,
  status text not null default 'pending' check (status in ('draft', 'pending', 'approved', 'rejected', 'scheduled', 'posted', 'failed')),
  rejection_reason text,
  posted_url text,
  posted_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Indexes
create index idx_posts_status on posts(status);
create index idx_posts_date on posts(scheduled_date);
create index idx_posts_project on posts(project);

-- Seed projects
insert into projects (name, slug, color) values
  ('MentionPulse', 'mentionpulse', '#6366f1'),
  ('LearnFlow', 'learnflow', '#6366f1'),
  ('BrandNamer', 'brandnamer', '#B87020'),
  ('PromptPacks', 'promptpacks', '#FF6B6B'),
  ('AskDash', 'askdash', '#0e7490'),
  ('LinkDrop', 'linkdrop', '#10b981');

-- RLS policies (allow all for now — add auth later)
alter table projects enable row level security;
alter table accounts enable row level security;
alter table posts enable row level security;

create policy "Allow all on projects" on projects for all using (true);
create policy "Allow all on accounts" on accounts for all using (true);
create policy "Allow all on posts" on posts for all using (true);
