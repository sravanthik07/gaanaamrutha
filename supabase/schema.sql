-- Draft schema for Supabase (PostgreSQL). Run once on an empty project.

create type user_role as enum ('office', 'teacher', 'student');

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  role user_role not null,
  full_name text not null,
  time_zone text not null default 'Asia/Kolkata'
);

create table courses (
  id bigint generated always as identity primary key,
  name text not null,
  year text not null check (year in ('Adya', 'Madhya', 'Purna', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th')),
  total_classes int not null check (total_classes > 0),
  unique (name, year)
);

create table enrolments (
  id bigint generated always as identity primary key,
  student_id uuid not null references profiles,
  teacher_id uuid not null references profiles,
  course_id bigint not null references courses,
  started_on date not null default current_date,
  renewal_due_on date,
  fee_per_class int check (fee_per_class >= 0),
  unique (student_id, course_id)
);

create table classes (
  id bigint generated always as identity primary key,
  enrolment_id bigint not null references enrolments on delete cascade,
  starts_at timestamptz not null,
  topic text,
  attendance text check (attendance in ('present', 'absent')),
  rescheduled_to timestamptz
);

create table payments (
  id bigint generated always as identity primary key,
  enrolment_id bigint not null references enrolments on delete cascade,
  classes int not null check (classes > 0),
  amount int not null check (amount >= 0),
  paid_on date not null
);

create table recordings (
  id bigint generated always as identity primary key,
  enrolment_id bigint not null references enrolments on delete cascade,
  lesson text not null,
  file_path text not null,
  submitted_at timestamptz not null default now()
);

create table reviews (
  recording_id bigint primary key references recordings on delete cascade,
  sruti int check (sruti between 0 and 10),
  tala int check (tala between 0 and 10),
  bhava int check (bhava between 0 and 10),
  note text,
  reviewed_at timestamptz not null default now()
);

-- Row level security: nothing is readable unless a policy below allows it.
alter table profiles enable row level security;
alter table courses enable row level security;
alter table enrolments enable row level security;
alter table classes enable row level security;
alter table recordings enable row level security;
alter table reviews enable row level security;
alter table payments enable row level security;

-- security definer lets policies read the caller's role without recursion
create function my_role() returns user_role
  language sql stable security definer set search_path = public
  as $$ select role from profiles where id = auth.uid() $$;

create function is_my_enrolment(e bigint) returns boolean
  language sql stable security definer set search_path = public
  as $$ select exists (select 1 from enrolments where id = e and auth.uid() in (student_id, teacher_id)) $$;

create function is_my_teaching(e bigint) returns boolean
  language sql stable security definer set search_path = public
  as $$ select exists (select 1 from enrolments where id = e and teacher_id = auth.uid()) $$;

create policy office_all on profiles for all using (my_role() = 'office');
create policy office_all on courses for all using (my_role() = 'office');
create policy office_all on enrolments for all using (my_role() = 'office');
create policy office_all on classes for all using (my_role() = 'office');
create policy office_all on recordings for all using (my_role() = 'office');
create policy office_all on reviews for all using (my_role() = 'office');
create policy office_all on payments for all using (my_role() = 'office');

create policy read_self_and_linked on profiles for select using (
  id = auth.uid()
  or exists (select 1 from enrolments e
             where (e.teacher_id = auth.uid() and e.student_id = profiles.id)
                or (e.student_id = auth.uid() and e.teacher_id = profiles.id))
);
create policy read_courses on courses for select using (auth.uid() is not null);
create policy read_own on enrolments for select using (auth.uid() in (student_id, teacher_id));
create policy read_own on classes for select using (is_my_enrolment(enrolment_id));
create policy teacher_update on classes for update using (is_my_teaching(enrolment_id));
create policy read_own on payments for select using (is_my_enrolment(enrolment_id));
create policy read_own on recordings for select using (is_my_enrolment(enrolment_id));
create policy student_submit on recordings for insert with check (
  exists (select 1 from enrolments e where e.id = enrolment_id and e.student_id = auth.uid())
);
create policy read_own on reviews for select using (
  exists (select 1 from recordings r where r.id = recording_id and is_my_enrolment(r.enrolment_id))
);
create policy teacher_write on reviews for all using (
  exists (select 1 from recordings r where r.id = recording_id and is_my_teaching(r.enrolment_id))
);
