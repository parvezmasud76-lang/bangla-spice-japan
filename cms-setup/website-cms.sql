-- Run only in a NEW, dedicated SPICIA website CMS database.
create table public.website_editors (
 user_id uuid primary key references auth.users(id) on delete cascade,
 role text not null check (role in ('owner','staff'))
);
alter table public.website_editors enable row level security;
revoke all on public.website_editors from anon,authenticated;
create policy editor_self on public.website_editors for select to authenticated using (user_id=auth.uid());
grant select on public.website_editors to authenticated;
create schema website_private;
revoke all on schema website_private from public;
grant usage on schema website_private to authenticated;
create function website_private.website_role() returns text language sql stable security invoker set search_path='' as $$
 select role from public.website_editors where user_id=auth.uid()
$$;
revoke all on function website_private.website_role() from public;
grant execute on function website_private.website_role() to authenticated;
create table public.website_content (
 id uuid primary key default gen_random_uuid(), kind text not null check(kind in ('menu','news','offer','event','photo','hours','grocery','shop','catering','popular','review')),
 title text not null check(length(title) between 1 and 150), description text not null default '' check(length(description)<=3000),
 category text not null default '', branch text not null default 'Both' check(branch in ('Both','Ginan','Komaki','Other')),
 price integer check(price>=0), image_url text not null default '' check(image_url='' or image_url like 'https://%'), link_url text not null default '' check(link_url='' or link_url like 'https://%'),
 starts_on date, ends_on date, status text not null default 'draft' check(status in ('draft','published','deleted')),
 updated_at timestamptz not null default now(), check(ends_on is null or starts_on is null or ends_on>=starts_on)
);
alter table public.website_content enable row level security;
revoke all on public.website_content from anon,authenticated;
grant select on public.website_content to anon,authenticated;
grant insert,update on public.website_content to authenticated;
create policy public_current_content on public.website_content for select to anon,authenticated using(
 status='published' and (starts_on is null or starts_on<=(now() at time zone 'Asia/Tokyo')::date) and (ends_on is null or ends_on>=(now() at time zone 'Asia/Tokyo')::date)
);
create policy editor_read on public.website_content for select to authenticated using(website_private.website_role() in ('owner','staff'));
create policy owner_insert on public.website_content for insert to authenticated with check(website_private.website_role()='owner');
create policy owner_update on public.website_content for update to authenticated using(website_private.website_role()='owner') with check(website_private.website_role()='owner');
create policy staff_insert_draft on public.website_content for insert to authenticated with check(website_private.website_role()='staff' and status='draft');
create policy staff_update_draft on public.website_content for update to authenticated using(website_private.website_role()='staff' and status='draft') with check(website_private.website_role()='staff' and status='draft');
create table public.website_content_history (
 id bigint generated always as identity primary key, content_id uuid not null, changed_at timestamptz not null default now(), editor_id uuid, action text not null, before jsonb, after jsonb
);
alter table public.website_content_history enable row level security;
revoke all on public.website_content_history from anon,authenticated;
grant select on public.website_content_history to authenticated;
create policy history_read on public.website_content_history for select to authenticated using(website_private.website_role() in ('owner','staff'));
create function website_private.website_record_revision() returns trigger language plpgsql security definer set search_path='' as $$
begin
 new.updated_at=now();
 insert into public.website_content_history(content_id,editor_id,action,before,after)
 values(new.id,auth.uid(),tg_op,case when tg_op='UPDATE' then to_jsonb(old) else null end,to_jsonb(new));
 return new;
end $$;
revoke all on function website_private.website_record_revision() from public;
create trigger website_revision before insert or update on public.website_content for each row execute function website_private.website_record_revision();
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('website-images','website-images',true,2097152,array['image/jpeg','image/png','image/webp']);
create policy website_editor_upload on storage.objects for insert to authenticated with check(bucket_id='website-images' and website_private.website_role() in ('owner','staff'));
-- Create users using Supabase Auth dashboard (no public signup), then grant owner/staff
-- by inserting their auth.users UUID and role into public.website_editors as database administrator.
-- Configure preview-only VITE_CMS_SUPABASE_URL and VITE_CMS_SUPABASE_ANON_KEY in Vercel.
