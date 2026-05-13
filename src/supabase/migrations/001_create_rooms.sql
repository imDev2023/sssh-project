create table rooms (
  id text primary key,
  created_at timestamptz default now(),
  last_message_at timestamptz,
  is_expired boolean default false
);

alter table rooms enable row level security;

create policy "Anyone can create a room"
  on rooms for insert with check (true);

create policy "Anyone can read a room"
  on rooms for select using (true);

create policy "Anyone can update a room"
  on rooms for update using (true);
