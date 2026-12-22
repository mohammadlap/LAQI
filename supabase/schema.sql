-- ============================================================================
-- LAQI (لاقِي) — منصة المفقودات والموجودات
-- Supabase PostgreSQL schema — يُشغَّل مرة واحدة في Supabase SQL Editor.
-- Idempotent قدر الإمكان: يمكن إعادة تشغيله دون كسر البيانات الموجودة.
-- ملاحظة خصوصية: لا تُخزَّن أي بيانات بريد/هاتف في الجداول العامة إطلاقًا.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 0) Extensions
-- ----------------------------------------------------------------------------
create extension if not exists pgcrypto with schema public;
create extension if not exists pg_trgm  with schema public;

-- ----------------------------------------------------------------------------
-- 1) الجداول المرجعية: المناطق والتصنيفات
-- ----------------------------------------------------------------------------
create table if not exists public.areas (
  id          uuid primary key default gen_random_uuid(),
  country     text not null default 'Syria',
  governorate text not null,
  name_ar     text not null,
  name_en     text,
  lat         numeric(9,6),
  lng         numeric(9,6),
  is_active   boolean not null default true,
  constraint areas_unique_place unique (country, governorate, name_ar),
  constraint areas_lat_range check (lat is null or (lat between -90 and 90)),
  constraint areas_lng_range check (lng is null or (lng between -180 and 180))
);

create table if not exists public.categories (
  id         uuid primary key default gen_random_uuid(),
  slug       text not null unique,
  name_ar    text not null,
  name_en    text,
  icon       text,
  sort_order integer not null default 0,
  is_active  boolean not null default true
);

-- ----------------------------------------------------------------------------
-- 2) الملفات الشخصية (بدون بريد/هاتف إطلاقًا)
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url   text,
  bio          text,
  governorate  text,
  area_id      uuid references public.areas(id) on delete set null,
  is_suspended boolean not null default false,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  constraint profiles_display_name_len check (display_name is null or char_length(display_name) <= 80),
  constraint profiles_bio_len check (bio is null or char_length(bio) <= 500)
);

-- ----------------------------------------------------------------------------
-- 3) البلاغات (مفقود / موجود)
-- ----------------------------------------------------------------------------
create table if not exists public.reports (
  id                     uuid primary key default gen_random_uuid(),
  user_id                uuid not null references public.profiles(id) on delete cascade,
  type                   text not null check (type in ('lost', 'found')),
  title                  text not null check (char_length(btrim(title)) between 1 and 160),
  description            text check (description is null or char_length(description) <= 4000),
  category_id            uuid references public.categories(id) on delete set null,
  color                  text,
  brand                  text,
  event_date             date,
  governorate            text,
  area_id                uuid references public.areas(id) on delete set null,
  approx_lat             numeric(9,6),
  approx_lng             numeric(9,6),
  images                 text[] not null default '{}',
  extra                  jsonb not null default '{}'::jsonb,
  verification_questions text,
  status                 text not null default 'active'
                           check (status in ('active', 'closed', 'recovered')),
  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now(),
  constraint reports_lat_range check (approx_lat is null or (approx_lat between -90 and 90)),
  constraint reports_lng_range check (approx_lng is null or (approx_lng between -180 and 180)),
  constraint reports_images_count check (coalesce(array_length(images, 1), 0) <= 10),
  constraint reports_extra_object check (jsonb_typeof(extra) = 'object')
);

-- البلاغات المحفوظة (المفضلة)
create table if not exists public.saved_reports (
  user_id    uuid not null references public.profiles(id) on delete cascade,
  report_id  uuid not null references public.reports(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, report_id)
);

-- ----------------------------------------------------------------------------
-- 4) المحادثات والرسائل
-- ----------------------------------------------------------------------------
create table if not exists public.conversations (
  id         uuid primary key default gen_random_uuid(),
  report_id  uuid not null references public.reports(id) on delete cascade,
  user_a     uuid not null references public.profiles(id) on delete cascade,
  user_b     uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint conversations_ordered_pair check (user_a < user_b),
  constraint conversations_unique unique (report_id, user_a, user_b)
);

create table if not exists public.messages (
  id              uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id       uuid not null references public.profiles(id) on delete cascade,
  body            text check (body is null or char_length(body) <= 4000),
  image_url       text,
  is_read         boolean not null default false,
  created_at      timestamptz not null default now(),
  constraint messages_has_content check (
    (body is not null and char_length(btrim(body)) > 0) or image_url is not null
  )
);

-- ----------------------------------------------------------------------------
-- 5) طلبات الاستعادة (إثبات الملكية / التسليم)
-- ----------------------------------------------------------------------------
create table if not exists public.recovery_requests (
  id                  uuid primary key default gen_random_uuid(),
  report_id           uuid not null references public.reports(id) on delete cascade,
  requester_id        uuid not null references public.profiles(id) on delete cascade,
  owner_id            uuid not null references public.profiles(id) on delete cascade,
  answers             text,
  message             text,
  status              text not null default 'pending'
                        check (status in ('pending', 'accepted', 'rejected', 'completed', 'cancelled')),
  requester_confirmed boolean not null default false,
  owner_confirmed     boolean not null default false,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  constraint recovery_distinct_parties check (requester_id <> owner_id)
);

-- ----------------------------------------------------------------------------
-- 6) الإشعارات
-- ----------------------------------------------------------------------------
create table if not exists public.notifications (
  id                uuid primary key default gen_random_uuid(),
  user_id           uuid not null references public.profiles(id) on delete cascade,
  actor_id          uuid references public.profiles(id) on delete set null,
  type              text not null check (type in (
                      'match', 'message', 'recovery_request', 'recovery_accepted',
                      'recovery_rejected', 'report_status', 'system')),
  title             text not null,
  body              text,
  link              text,
  related_report_id uuid references public.reports(id) on delete set null,
  is_read           boolean not null default false,
  created_at        timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 7) قصص النجاح، البلاغات عن المحتوى، الأدوار، سجل التدقيق، رموز الأجهزة
-- ----------------------------------------------------------------------------
create table if not exists public.success_stories (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.profiles(id) on delete cascade,
  title      text not null check (char_length(btrim(title)) between 1 and 160),
  body       text not null check (char_length(btrim(body)) between 1 and 4000),
  image_url  text,
  consent    boolean not null default false,
  status     text not null default 'pending'
               check (status in ('pending', 'published', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.reports_flags (
  id          uuid primary key default gen_random_uuid(),
  report_id   uuid not null references public.reports(id) on delete cascade,
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  reason      text not null check (char_length(btrim(reason)) between 1 and 200),
  details     text check (details is null or char_length(details) <= 2000),
  status      text not null default 'open'
                check (status in ('open', 'resolved', 'dismissed')),
  created_at  timestamptz not null default now()
);

create table if not exists public.admin_roles (
  user_id    uuid primary key references public.profiles(id) on delete cascade,
  role       text not null check (role in ('admin', 'superadmin')),
  created_at timestamptz not null default now(),
  created_by uuid references public.profiles(id) on delete set null
);

create table if not exists public.audit_logs (
  id          uuid primary key default gen_random_uuid(),
  admin_id    uuid references public.profiles(id) on delete set null,
  action      text not null,
  target_type text not null,
  target_id   text,
  details     jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now(),
  constraint audit_details_object check (jsonb_typeof(details) = 'object')
);

create table if not exists public.device_tokens (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.profiles(id) on delete cascade,
  token      text not null unique,
  platform   text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 8) الفهارس
-- ----------------------------------------------------------------------------
create index if not exists idx_areas_governorate        on public.areas (governorate) where is_active;
create index if not exists idx_categories_sort          on public.categories (sort_order) where is_active;
create index if not exists idx_profiles_area            on public.profiles (area_id);
create index if not exists idx_profiles_governorate     on public.profiles (governorate);

create index if not exists idx_reports_type             on public.reports (type);
create index if not exists idx_reports_status           on public.reports (status);
create index if not exists idx_reports_category         on public.reports (category_id);
create index if not exists idx_reports_area             on public.reports (area_id);
create index if not exists idx_reports_governorate      on public.reports (governorate);
create index if not exists idx_reports_event_date       on public.reports (event_date desc);
create index if not exists idx_reports_created_at       on public.reports (created_at desc);
create index if not exists idx_reports_user             on public.reports (user_id);
create index if not exists idx_reports_browse           on public.reports (status, type, created_at desc);
create index if not exists idx_reports_title_trgm       on public.reports using gin (title gin_trgm_ops);
create index if not exists idx_reports_description_trgm on public.reports using gin (description gin_trgm_ops);

create index if not exists idx_saved_reports_report     on public.saved_reports (report_id);

create index if not exists idx_conversations_user_a     on public.conversations (user_a, updated_at desc);
create index if not exists idx_conversations_user_b     on public.conversations (user_b, updated_at desc);
create index if not exists idx_conversations_report     on public.conversations (report_id);

create index if not exists idx_messages_conversation    on public.messages (conversation_id, created_at);
create index if not exists idx_messages_sender          on public.messages (sender_id);

create index if not exists idx_recovery_report          on public.recovery_requests (report_id);
create index if not exists idx_recovery_requester       on public.recovery_requests (requester_id, created_at desc);
create index if not exists idx_recovery_owner           on public.recovery_requests (owner_id, created_at desc);
create index if not exists idx_recovery_status          on public.recovery_requests (status);

create index if not exists idx_notifications_user_read  on public.notifications (user_id, is_read, created_at desc);
create index if not exists idx_notifications_report     on public.notifications (related_report_id);

create index if not exists idx_success_stories_status   on public.success_stories (status, created_at desc);
create index if not exists idx_success_stories_user     on public.success_stories (user_id);

create index if not exists idx_flags_status             on public.reports_flags (status, created_at desc);
create index if not exists idx_flags_report             on public.reports_flags (report_id);
create index if not exists idx_flags_reporter           on public.reports_flags (reporter_id);

create index if not exists idx_audit_logs_admin         on public.audit_logs (admin_id, created_at desc);
create index if not exists idx_audit_logs_target        on public.audit_logs (target_type, target_id);
create index if not exists idx_device_tokens_user       on public.device_tokens (user_id);

-- ----------------------------------------------------------------------------
-- 9) دوال مساعدة
-- ----------------------------------------------------------------------------
-- تحديث updated_at تلقائيًا
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- هل المستخدم الحالي مشرف؟ (security definer لتجنّب تكرار RLS)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_roles where user_id = auth.uid()
  );
$$;

create or replace function public.is_superadmin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_roles
    where user_id = auth.uid() and role = 'superadmin'
  );
$$;

-- هل المستخدم الحالي موقوف؟
create or replace function public.is_suspended_user()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (select is_suspended from public.profiles where id = auth.uid()),
    false
  );
$$;

grant execute on function public.is_admin()          to anon, authenticated;
grant execute on function public.is_superadmin()     to anon, authenticated;
grant execute on function public.is_suspended_user() to anon, authenticated;

-- إنشاء ملف شخصي تلقائيًا عند تسجيل مستخدم جديد (من display_name فقط، دون بريد)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(nullif(btrim(new.raw_user_meta_data ->> 'display_name'), ''), 'مستخدم'),
    nullif(btrim(coalesce(new.raw_user_meta_data ->> 'avatar_url', '')), '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ----------------------------------------------------------------------------
-- 10) Triggers تحديث updated_at
-- ----------------------------------------------------------------------------
drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists trg_reports_updated_at on public.reports;
create trigger trg_reports_updated_at
  before update on public.reports
  for each row execute function public.set_updated_at();

drop trigger if exists trg_conversations_updated_at on public.conversations;
create trigger trg_conversations_updated_at
  before update on public.conversations
  for each row execute function public.set_updated_at();

drop trigger if exists trg_recovery_updated_at on public.recovery_requests;
create trigger trg_recovery_updated_at
  before update on public.recovery_requests
  for each row execute function public.set_updated_at();

drop trigger if exists trg_success_stories_updated_at on public.success_stories;
create trigger trg_success_stories_updated_at
  before update on public.success_stories
  for each row execute function public.set_updated_at();

drop trigger if exists trg_device_tokens_updated_at on public.device_tokens;
create trigger trg_device_tokens_updated_at
  before update on public.device_tokens
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 11) Triggers حماية الحقول الحساسة (RLS وحدها لا تقيّد الأعمدة)
-- ----------------------------------------------------------------------------
-- منع المستخدم من رفع إيقافه بنفسه أو تغيير معرّفه
create or replace function public.guard_profile_update()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.id is distinct from old.id then
    raise exception 'profile id is immutable';
  end if;
  if auth.uid() is not null
     and not public.is_admin()
     and new.is_suspended is distinct from old.is_suspended then
    raise exception 'only admins can change suspension status';
  end if;
  return new;
end;
$$;

drop trigger if exists trg_guard_profile_update on public.profiles;
create trigger trg_guard_profile_update
  before update on public.profiles
  for each row execute function public.guard_profile_update();

-- المستقبِل يعدّل is_read فقط، لا نص الرسالة
create or replace function public.guard_message_update()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is not null and not public.is_admin() then
    if new.conversation_id is distinct from old.conversation_id
       or new.sender_id     is distinct from old.sender_id
       or new.body          is distinct from old.body
       or new.image_url     is distinct from old.image_url
       or new.created_at    is distinct from old.created_at then
      raise exception 'only is_read can be updated';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_guard_message_update on public.messages;
create trigger trg_guard_message_update
  before update on public.messages
  for each row execute function public.guard_message_update();

-- الإشعار: صاحبه يعدّل is_read فقط
create or replace function public.guard_notification_update()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is not null and not public.is_admin() then
    if new.user_id           is distinct from old.user_id
       or new.actor_id       is distinct from old.actor_id
       or new.type           is distinct from old.type
       or new.title          is distinct from old.title
       or new.body           is distinct from old.body
       or new.link           is distinct from old.link
       or new.related_report_id is distinct from old.related_report_id
       or new.created_at     is distinct from old.created_at then
      raise exception 'only is_read can be updated';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_guard_notification_update on public.notifications;
create trigger trg_guard_notification_update
  before update on public.notifications
  for each row execute function public.guard_notification_update();

-- طلب الاستعادة: الأطراف ثابتة، وكل طرف يؤكّد عن نفسه فقط،
-- والطالب لا يقبل/يرفض طلبه بنفسه (الإلغاء مسموح)، والاكتمال عند التأكيدين.
create or replace function public.guard_recovery_update()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.report_id    is distinct from old.report_id
     or new.requester_id is distinct from old.requester_id
     or new.owner_id     is distinct from old.owner_id then
    raise exception 'recovery parties are immutable';
  end if;

  if auth.uid() is null or public.is_admin() then
    return new;
  end if;

  if auth.uid() = old.requester_id and auth.uid() <> old.owner_id then
    if new.owner_confirmed is distinct from old.owner_confirmed then
      raise exception 'requester cannot confirm on behalf of owner';
    end if;
    if new.status is distinct from old.status
       and new.status not in ('cancelled', 'completed') then
      raise exception 'requester can only cancel the request';
    end if;
    if new.status = 'completed'
       and not (new.requester_confirmed and new.owner_confirmed) then
      raise exception 'completion requires both confirmations';
    end if;
  end if;

  if auth.uid() = old.owner_id and auth.uid() <> old.requester_id then
    if new.requester_confirmed is distinct from old.requester_confirmed then
      raise exception 'owner cannot confirm on behalf of requester';
    end if;
    if new.status = 'completed'
       and not (new.requester_confirmed and new.owner_confirmed) then
      raise exception 'completion requires both confirmations';
    end if;
  end if;

  return new;
end;
$$;

drop trigger if exists trg_guard_recovery_update on public.recovery_requests;
create trigger trg_guard_recovery_update
  before update on public.recovery_requests
  for each row execute function public.guard_recovery_update();

-- ----------------------------------------------------------------------------
-- 12) Triggers الإشعارات (security definer — تتجاوز RLS للإدراج الداخلي)
--     لا حلقات: إدراج الإشعارات لا يُطلق أي trigger، وتحديثات الحالة مشروطة
--     بتغيّر فعلي (is distinct from) وبانتقال التأكيدين من عدم الاكتمال.
-- ----------------------------------------------------------------------------
-- رسالة جديدة -> إشعار الطرف الآخر + تحديث وقت المحادثة
create or replace function public.notify_new_message()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_report_id uuid;
  v_recipient uuid;
begin
  select report_id,
         case when user_a = new.sender_id then user_b else user_a end
    into v_report_id, v_recipient
    from public.conversations
   where id = new.conversation_id;

  if v_recipient is not null and v_recipient <> new.sender_id then
    insert into public.notifications
      (user_id, actor_id, type, title, body, link, related_report_id)
    values (
      v_recipient,
      new.sender_id,
      'message',
      'رسالة جديدة',
      left(coalesce(nullif(btrim(coalesce(new.body, '')), ''), 'أرسل صورة'), 200),
      '/conversations/' || new.conversation_id::text,
      v_report_id
    );
  end if;

  update public.conversations
     set updated_at = now()
   where id = new.conversation_id;

  return new;
end;
$$;

drop trigger if exists trg_notify_new_message on public.messages;
create trigger trg_notify_new_message
  after insert on public.messages
  for each row execute function public.notify_new_message();

-- طلب استعادة جديد -> إشعار المالك
create or replace function public.notify_new_recovery_request()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.notifications
    (user_id, actor_id, type, title, body, link, related_report_id)
  values (
    new.owner_id,
    new.requester_id,
    'recovery_request',
    'طلب استعادة جديد',
    left(coalesce(nullif(btrim(coalesce(new.message, '')), ''),
                  'وصلك طلب استعادة على بلاغك'), 200),
    '/reports/' || new.report_id::text,
    new.report_id
  );
  return new;
end;
$$;

drop trigger if exists trg_notify_new_recovery_request on public.recovery_requests;
create trigger trg_notify_new_recovery_request
  after insert on public.recovery_requests
  for each row execute function public.notify_new_recovery_request();

-- قبول/رفض طلب الاستعادة -> إشعار الطالب
create or replace function public.notify_recovery_status_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.status is distinct from old.status
     and new.status in ('accepted', 'rejected') then
    insert into public.notifications
      (user_id, actor_id, type, title, body, link, related_report_id)
    values (
      new.requester_id,
      auth.uid(),
      case when new.status = 'accepted'
           then 'recovery_accepted' else 'recovery_rejected' end,
      case when new.status = 'accepted'
           then 'تم قبول طلب الاستعادة' else 'تم رفض طلب الاستعادة' end,
      case when new.status = 'accepted'
           then 'قبل صاحب البلاغ طلبك، تواصل معه لإتمام التسليم'
           else 'رفض صاحب البلاغ طلب الاستعادة' end,
      '/reports/' || new.report_id::text,
      new.report_id
    );
  end if;
  return new;
end;
$$;

drop trigger if exists trg_notify_recovery_status_change on public.recovery_requests;
create trigger trg_notify_recovery_status_change
  after update of status on public.recovery_requests
  for each row execute function public.notify_recovery_status_change();

-- اكتمال التأكيدين (انتقال فعلي) -> البلاغ recovered + الطلب completed + إشعار الطرفين
create or replace function public.handle_recovery_completion()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.requester_confirmed and new.owner_confirmed
     and not (old.requester_confirmed and old.owner_confirmed) then

    update public.reports
       set status = 'recovered'
     where id = new.report_id
       and status <> 'recovered';

    -- تحديث الطلب نفسه: شرط status يمنع أي تكرار/حلقة
    update public.recovery_requests
       set status = 'completed'
     where id = new.id
       and status <> 'completed';

    insert into public.notifications
      (user_id, actor_id, type, title, body, link, related_report_id)
    values
      (new.requester_id, auth.uid(), 'report_status',
       'اكتملت الاستعادة', 'تم تأكيد التسليم من الطرفين، مبروك!',
       '/reports/' || new.report_id::text, new.report_id),
      (new.owner_id, auth.uid(), 'report_status',
       'اكتملت الاستعادة', 'تم تأكيد التسليم من الطرفين، مبروك!',
       '/reports/' || new.report_id::text, new.report_id);
  end if;
  return new;
end;
$$;

drop trigger if exists trg_handle_recovery_completion on public.recovery_requests;
create trigger trg_handle_recovery_completion
  after update of requester_confirmed, owner_confirmed on public.recovery_requests
  for each row execute function public.handle_recovery_completion();

-- تغيّر حالة بلاغ -> إشعار من حفظوه (عدا الفاعل نفسه)
create or replace function public.notify_report_status_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.status is distinct from old.status then
    insert into public.notifications
      (user_id, actor_id, type, title, body, link, related_report_id)
    select s.user_id,
           auth.uid(),
           'report_status',
           'تحديث حالة بلاغ محفوظ',
           'تغيّرت حالة «' || new.title || '» إلى: ' ||
             case new.status
               when 'recovered' then 'تمت الاستعادة'
               when 'closed'    then 'مغلق'
               else 'نشط'
             end,
           '/reports/' || new.id::text,
           new.id
      from public.saved_reports s
     where s.report_id = new.id
       and (auth.uid() is null or s.user_id <> auth.uid());
  end if;
  return new;
end;
$$;

drop trigger if exists trg_notify_report_status_change on public.reports;
create trigger trg_notify_report_status_change
  after update of status on public.reports
  for each row execute function public.notify_report_status_change();

-- ----------------------------------------------------------------------------
-- 13) تفعيل RLS على كل الجداول
-- ----------------------------------------------------------------------------
alter table public.profiles          enable row level security;
alter table public.categories        enable row level security;
alter table public.areas             enable row level security;
alter table public.reports           enable row level security;
alter table public.saved_reports     enable row level security;
alter table public.conversations     enable row level security;
alter table public.messages          enable row level security;
alter table public.recovery_requests enable row level security;
alter table public.notifications     enable row level security;
alter table public.success_stories   enable row level security;
alter table public.reports_flags     enable row level security;
alter table public.admin_roles       enable row level security;
alter table public.audit_logs        enable row level security;
alter table public.device_tokens     enable row level security;

-- صلاحيات أساسية (RLS هي الحاكمة فعليًا)
grant select on public.profiles, public.categories, public.areas,
                public.reports, public.success_stories
  to anon, authenticated;
grant select, insert, update, delete on
  public.profiles, public.categories, public.areas, public.reports,
  public.saved_reports, public.conversations, public.messages,
  public.recovery_requests, public.notifications, public.success_stories,
  public.reports_flags, public.admin_roles, public.audit_logs,
  public.device_tokens
  to authenticated;
grant all on
  public.profiles, public.categories, public.areas, public.reports,
  public.saved_reports, public.conversations, public.messages,
  public.recovery_requests, public.notifications, public.success_stories,
  public.reports_flags, public.admin_roles, public.audit_logs,
  public.device_tokens
  to service_role;

-- ----------------------------------------------------------------------------
-- 14) سياسات RLS
-- ----------------------------------------------------------------------------

-- profiles: قراءة عامة، إدراج/تعديل الذات أو admin
drop policy if exists "profiles_select_public" on public.profiles;
create policy "profiles_select_public" on public.profiles
  for select using (true);

drop policy if exists "profiles_insert_self" on public.profiles;
create policy "profiles_insert_self" on public.profiles
  for insert to authenticated
  with check (id = auth.uid());

drop policy if exists "profiles_update_self_or_admin" on public.profiles;
create policy "profiles_update_self_or_admin" on public.profiles
  for update to authenticated
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

-- categories: قراءة عامة، كتابة admin
drop policy if exists "categories_select_public" on public.categories;
create policy "categories_select_public" on public.categories
  for select using (true);

drop policy if exists "categories_insert_admin" on public.categories;
create policy "categories_insert_admin" on public.categories
  for insert to authenticated with check (public.is_admin());

drop policy if exists "categories_update_admin" on public.categories;
create policy "categories_update_admin" on public.categories
  for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "categories_delete_admin" on public.categories;
create policy "categories_delete_admin" on public.categories
  for delete to authenticated using (public.is_admin());

-- areas: قراءة عامة، كتابة admin
drop policy if exists "areas_select_public" on public.areas;
create policy "areas_select_public" on public.areas
  for select using (true);

drop policy if exists "areas_insert_admin" on public.areas;
create policy "areas_insert_admin" on public.areas
  for insert to authenticated with check (public.is_admin());

drop policy if exists "areas_update_admin" on public.areas;
create policy "areas_update_admin" on public.areas
  for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "areas_delete_admin" on public.areas;
create policy "areas_delete_admin" on public.areas
  for delete to authenticated using (public.is_admin());

-- reports: قراءة النشط أو المالك أو admin؛ إدراج مالك غير موقوف؛
-- تعديل/حذف المالك أو admin
drop policy if exists "reports_select_active_owner_admin" on public.reports;
create policy "reports_select_active_owner_admin" on public.reports
  for select
  using (status = 'active' or user_id = auth.uid() or public.is_admin());

drop policy if exists "reports_insert_owner_not_suspended" on public.reports;
create policy "reports_insert_owner_not_suspended" on public.reports
  for insert to authenticated
  with check (user_id = auth.uid() and not public.is_suspended_user());

drop policy if exists "reports_update_owner_or_admin" on public.reports;
create policy "reports_update_owner_or_admin" on public.reports
  for update to authenticated
  using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

drop policy if exists "reports_delete_owner_or_admin" on public.reports;
create policy "reports_delete_owner_or_admin" on public.reports
  for delete to authenticated
  using (user_id = auth.uid() or public.is_admin());

-- saved_reports: المالك فقط
drop policy if exists "saved_reports_owner_all" on public.saved_reports;
create policy "saved_reports_owner_all" on public.saved_reports
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- conversations: قراءة الطرفين أو admin؛ إدراج طرف غير موقوف
-- بشرط أن يكون أحد الطرفين صاحب البلاغ
drop policy if exists "conversations_select_participants_or_admin" on public.conversations;
create policy "conversations_select_participants_or_admin" on public.conversations
  for select to authenticated
  using (auth.uid() in (user_a, user_b) or public.is_admin());

drop policy if exists "conversations_insert_participant_not_suspended" on public.conversations;
create policy "conversations_insert_participant_not_suspended" on public.conversations
  for insert to authenticated
  with check (
    auth.uid() in (user_a, user_b)
    and not public.is_suspended_user()
    and exists (
      select 1 from public.reports r
      where r.id = report_id
        and r.user_id in (user_a, user_b)
    )
  );

-- messages: قراءة/إدراج طرفي المحادثة (المرسِل غير موقوف)،
-- تعديل is_read للمستقبِل فقط (محمي أيضًا بـ trigger الأعمدة)
drop policy if exists "messages_select_participants" on public.messages;
create policy "messages_select_participants" on public.messages
  for select to authenticated
  using (exists (
    select 1 from public.conversations c
    where c.id = conversation_id
      and auth.uid() in (c.user_a, c.user_b)
  ));

drop policy if exists "messages_insert_participant_not_suspended" on public.messages;
create policy "messages_insert_participant_not_suspended" on public.messages
  for insert to authenticated
  with check (
    sender_id = auth.uid()
    and not public.is_suspended_user()
    and exists (
      select 1 from public.conversations c
      where c.id = conversation_id
        and auth.uid() in (c.user_a, c.user_b)
    )
  );

drop policy if exists "messages_update_recipient_read" on public.messages;
create policy "messages_update_recipient_read" on public.messages
  for update to authenticated
  using (
    sender_id <> auth.uid()
    and exists (
      select 1 from public.conversations c
      where c.id = conversation_id
        and auth.uid() in (c.user_a, c.user_b)
    )
  )
  with check (
    sender_id <> auth.uid()
    and exists (
      select 1 from public.conversations c
      where c.id = conversation_id
        and auth.uid() in (c.user_a, c.user_b)
    )
  );

-- recovery_requests: الطرفان أو admin قراءة/تعديل؛ إدراج الطالب غير الموقوف
-- بشرط أن يكون owner_id هو صاحب البلاغ فعلًا
drop policy if exists "recovery_select_parties_or_admin" on public.recovery_requests;
create policy "recovery_select_parties_or_admin" on public.recovery_requests
  for select to authenticated
  using (auth.uid() in (requester_id, owner_id) or public.is_admin());

drop policy if exists "recovery_insert_requester_not_suspended" on public.recovery_requests;
create policy "recovery_insert_requester_not_suspended" on public.recovery_requests
  for insert to authenticated
  with check (
    requester_id = auth.uid()
    and requester_id <> owner_id
    and not public.is_suspended_user()
    and exists (
      select 1 from public.reports r
      where r.id = report_id
        and r.user_id = owner_id
    )
  );

drop policy if exists "recovery_update_parties_or_admin" on public.recovery_requests;
create policy "recovery_update_parties_or_admin" on public.recovery_requests
  for update to authenticated
  using (auth.uid() in (requester_id, owner_id) or public.is_admin())
  with check (auth.uid() in (requester_id, owner_id) or public.is_admin());

-- notifications: صاحبها قراءة/تعديل/حذف؛ إدراج actor=auth.uid() أو admin
-- (يتيح إشعارات المطابقة من العميل؛ إشعارات الـ triggers تتجاوز RLS أصلًا)
drop policy if exists "notifications_select_owner" on public.notifications;
create policy "notifications_select_owner" on public.notifications
  for select to authenticated
  using (user_id = auth.uid());

drop policy if exists "notifications_insert_actor_or_admin" on public.notifications;
create policy "notifications_insert_actor_or_admin" on public.notifications
  for insert to authenticated
  with check (actor_id = auth.uid() or public.is_admin());

drop policy if exists "notifications_update_owner" on public.notifications;
create policy "notifications_update_owner" on public.notifications
  for update to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists "notifications_delete_owner" on public.notifications;
create policy "notifications_delete_owner" on public.notifications
  for delete to authenticated
  using (user_id = auth.uid());

-- success_stories: قراءة published أو المالك أو admin؛ إدراج مالك موافق؛
-- تعديل مالك وهي pending (دون نشر ذاتي) أو admin
drop policy if exists "success_stories_select_published_owner_admin" on public.success_stories;
create policy "success_stories_select_published_owner_admin" on public.success_stories
  for select
  using (status = 'published' or user_id = auth.uid() or public.is_admin());

drop policy if exists "success_stories_insert_owner_consent" on public.success_stories;
create policy "success_stories_insert_owner_consent" on public.success_stories
  for insert to authenticated
  with check (user_id = auth.uid() and consent = true);

drop policy if exists "success_stories_update_owner_pending" on public.success_stories;
create policy "success_stories_update_owner_pending" on public.success_stories
  for update to authenticated
  using (user_id = auth.uid() and status = 'pending')
  with check (user_id = auth.uid() and status = 'pending' and consent = true);

drop policy if exists "success_stories_update_admin" on public.success_stories;
create policy "success_stories_update_admin" on public.success_stories
  for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "success_stories_delete_owner_or_admin" on public.success_stories;
create policy "success_stories_delete_owner_or_admin" on public.success_stories
  for delete to authenticated
  using (user_id = auth.uid() or public.is_admin());

-- reports_flags: إدراج موثّق عن نفسه؛ قراءة المُبلِّغ أو admin؛ تعديل/حذف admin
drop policy if exists "reports_flags_insert_authenticated" on public.reports_flags;
create policy "reports_flags_insert_authenticated" on public.reports_flags
  for insert to authenticated
  with check (reporter_id = auth.uid());

drop policy if exists "reports_flags_select_reporter_or_admin" on public.reports_flags;
create policy "reports_flags_select_reporter_or_admin" on public.reports_flags
  for select to authenticated
  using (reporter_id = auth.uid() or public.is_admin());

drop policy if exists "reports_flags_update_admin" on public.reports_flags;
create policy "reports_flags_update_admin" on public.reports_flags
  for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "reports_flags_delete_admin" on public.reports_flags;
create policy "reports_flags_delete_admin" on public.reports_flags
  for delete to authenticated
  using (public.is_admin());

-- admin_roles: قراءة الذات أو admin؛ كتابة superadmin فقط
drop policy if exists "admin_roles_select_self_or_admin" on public.admin_roles;
create policy "admin_roles_select_self_or_admin" on public.admin_roles
  for select to authenticated
  using (user_id = auth.uid() or public.is_admin());

drop policy if exists "admin_roles_insert_superadmin" on public.admin_roles;
create policy "admin_roles_insert_superadmin" on public.admin_roles
  for insert to authenticated
  with check (public.is_superadmin());

drop policy if exists "admin_roles_update_superadmin" on public.admin_roles;
create policy "admin_roles_update_superadmin" on public.admin_roles
  for update to authenticated
  using (public.is_superadmin()) with check (public.is_superadmin());

drop policy if exists "admin_roles_delete_superadmin" on public.admin_roles;
create policy "admin_roles_delete_superadmin" on public.admin_roles
  for delete to authenticated
  using (public.is_superadmin());

-- audit_logs: قراءة admin؛ إدراج admin عن نفسه فقط؛ لا تعديل/حذف
drop policy if exists "audit_logs_select_admin" on public.audit_logs;
create policy "audit_logs_select_admin" on public.audit_logs
  for select to authenticated
  using (public.is_admin());

drop policy if exists "audit_logs_insert_admin_self" on public.audit_logs;
create policy "audit_logs_insert_admin_self" on public.audit_logs
  for insert to authenticated
  with check (public.is_admin() and admin_id = auth.uid());

-- device_tokens: المالك فقط
drop policy if exists "device_tokens_owner_all" on public.device_tokens;
create policy "device_tokens_owner_all" on public.device_tokens
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- ----------------------------------------------------------------------------
-- 15) Storage buckets وسياساتها
--     المسار المتوقع: <auth.uid()>/<uuid>.<ext>  (المجلد الأول = معرّف المالك)
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('avatars',       'avatars',       true,  5242880,
     array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/heic', 'image/heif']),
  ('report-images', 'report-images', true,  5242880,
     array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/heic', 'image/heif']),
  ('chat-images',   'chat-images',   false, 5242880,
     array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/heic', 'image/heif'])
on conflict (id) do update
  set public             = excluded.public,
      file_size_limit    = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- قراءة عامة للصور الشخصية وصور البلاغات
drop policy if exists "laqi_public_images_read" on storage.objects;
create policy "laqi_public_images_read" on storage.objects
  for select
  using (bucket_id in ('avatars', 'report-images'));

-- رفع/تعديل/حذف في مجلد الذات فقط (الـ buckets الثلاثة)
drop policy if exists "laqi_images_insert_own_folder" on storage.objects;
create policy "laqi_images_insert_own_folder" on storage.objects
  for insert to authenticated
  with check (
    bucket_id in ('avatars', 'report-images', 'chat-images')
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "laqi_images_update_own_folder" on storage.objects;
create policy "laqi_images_update_own_folder" on storage.objects
  for update to authenticated
  using (
    bucket_id in ('avatars', 'report-images', 'chat-images')
    and (storage.foldername(name))[1] = auth.uid()::text
  )
  with check (
    bucket_id in ('avatars', 'report-images', 'chat-images')
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "laqi_images_delete_own_folder" on storage.objects;
create policy "laqi_images_delete_own_folder" on storage.objects
  for delete to authenticated
  using (
    bucket_id in ('avatars', 'report-images', 'chat-images')
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- صور المحادثة (bucket خاص): قراءة لأي مستخدم موثّق، والرفع لمجلد الذات فقط.
-- مقايضة موثّقة: المستقبِل ليس مالك الملف، وسياسة «الطرفين فقط» تتطلب ربط
-- المسار بسجل الرسالة/المحادثة؛ اخترنا قراءة الموثّقين مع مسار UUID غير قابل
-- للتخمين عمليًا (<uid>/<uuid>.<ext>)، والـ bucket غير عام فلا وصول دون جلسة.
-- إن لزم تشديد لاحقًا: توليد signed URL من المرسِل أو دالة تتحقق من طرفي المحادثة.
drop policy if exists "laqi_chat_images_read_authenticated" on storage.objects;
create policy "laqi_chat_images_read_authenticated" on storage.objects
  for select to authenticated
  using (bucket_id = 'chat-images');

-- ----------------------------------------------------------------------------
-- 16) Realtime: إضافة الجداول إلى publication بأمان (دون خطأ عند التكرار)
-- ----------------------------------------------------------------------------
do $$
declare
  t text;
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    foreach t in array array['messages', 'notifications', 'conversations', 'recovery_requests']
    loop
      if not exists (
        select 1 from pg_publication_tables
        where pubname = 'supabase_realtime'
          and schemaname = 'public'
          and tablename = t
      ) then
        begin
          execute format('alter publication supabase_realtime add table public.%I', t);
        exception
          when duplicate_object then null;
        end;
      end if;
    end loop;
  end if;
end;
$$;

-- ----------------------------------------------------------------------------
-- 17) Seed: التصنيفات
-- ----------------------------------------------------------------------------
insert into public.categories (slug, name_ar, name_en, icon, sort_order, is_active)
values
  ('phones',    'الهواتف والإلكترونيات',        'Phones & Electronics', '📱', 1, true),
  ('bags',      'المحافظ والحقائب',             'Wallets & Bags',       '👛', 2, true),
  ('documents', 'الوثائق والأوراق الرسمية',     'Documents',            '📄', 3, true),
  ('keys',      'المفاتيح',                     'Keys',                 '🔑', 4, true),
  ('jewelry',   'المجوهرات والساعات',           'Jewelry & Watches',    '💍', 5, true),
  ('clothes',   'الملابس',                      'Clothing',             '👕', 6, true),
  ('animals',   'الحيوانات',                    'Animals',              '🐾', 7, true),
  ('vehicles',  'المركبات ومستلزماتها',         'Vehicles & Accessories','🚗', 8, true),
  ('misc',      'أغراض متنوعة',                 'Miscellaneous',        '📦', 9, true)
on conflict (slug) do update
  set name_ar    = excluded.name_ar,
      name_en    = excluded.name_en,
      icon       = excluded.icon,
      sort_order = excluded.sort_order,
      is_active  = true;

-- ----------------------------------------------------------------------------
-- 18) Seed: المناطق — إدلب ومناطقها + «المدينة» لكل محافظة سورية
--     الإحداثيات تقريبية للعرض/الفرز القريب فقط.
-- ----------------------------------------------------------------------------
insert into public.areas (country, governorate, name_ar, name_en, lat, lng, is_active)
values
  -- محافظة إدلب
  ('Syria', 'إدلب', 'إدلب المدينة',   'Idlib City',       35.9306, 36.6339, true),
  ('Syria', 'إدلب', 'أريحا',          'Ariha',            35.8167, 36.6000, true),
  ('Syria', 'إدلب', 'جسر الشغور',     'Jisr al-Shughur',  35.8140, 36.3170, true),
  ('Syria', 'إدلب', 'معرة النعمان',   'Maarat al-Numan',  35.6430, 36.6680, true),
  ('Syria', 'إدلب', 'خان شيخون',      'Khan Shaykhun',    35.4390, 36.6520, true),
  ('Syria', 'إدلب', 'سراقب',          'Saraqib',          35.8640, 36.8010, true),
  ('Syria', 'إدلب', 'حارم',           'Harem',            36.2050, 36.5190, true),
  ('Syria', 'إدلب', 'سلقين',          'Salqin',           36.1380, 36.4510, true),
  ('Syria', 'إدلب', 'الدانا',         'Al-Dana',          36.2140, 36.7890, true),
  ('Syria', 'إدلب', 'كفر تخاريم',     'Kafr Takharim',    36.1830, 36.4830, true),
  ('Syria', 'إدلب', 'بنش',            'Binnish',          35.9830, 36.8170, true),
  ('Syria', 'إدلب', 'تفتناز',         'Taftanaz',         35.9670, 36.7830, true),
  ('Syria', 'إدلب', 'معرة مصرين',     'Maarat Misrin',    36.0170, 36.6670, true),
  ('Syria', 'إدلب', 'أطمة',           'Atmeh',            36.3160, 36.6830, true),
  ('Syria', 'إدلب', 'كفرنبل',         'Kafr Nabl',        35.6170, 36.5830, true),
  ('Syria', 'إدلب', 'إحسم',           'Ihsim',            35.7170, 36.5330, true),
  -- بقية المحافظات: منطقة «المدينة» لكل محافظة
  ('Syria', 'حلب',        'المدينة', 'City', 36.2020, 37.1340, true),
  ('Syria', 'حماة',       'المدينة', 'City', 35.1310, 36.7570, true),
  ('Syria', 'حمص',        'المدينة', 'City', 34.7320, 36.7130, true),
  ('Syria', 'دمشق',       'المدينة', 'City', 33.5130, 36.2920, true),
  ('Syria', 'ريف دمشق',   'المدينة', 'City', 33.5730, 36.4040, true),
  ('Syria', 'اللاذقية',   'المدينة', 'City', 35.5310, 35.7910, true),
  ('Syria', 'طرطوس',      'المدينة', 'City', 34.8890, 35.8870, true),
  ('Syria', 'درعا',       'المدينة', 'City', 32.6250, 36.1020, true),
  ('Syria', 'السويداء',   'المدينة', 'City', 32.7090, 36.5690, true),
  ('Syria', 'القنيطرة',   'المدينة', 'City', 33.1260, 35.8240, true),
  ('Syria', 'دير الزور',  'المدينة', 'City', 35.3350, 40.1400, true),
  ('Syria', 'الرقة',      'المدينة', 'City', 35.9500, 39.0070, true),
  ('Syria', 'الحسكة',     'المدينة', 'City', 36.5020, 40.7470, true)
on conflict (country, governorate, name_ar) do update
  set name_en   = excluded.name_en,
      lat       = excluded.lat,
      lng       = excluded.lng,
      is_active = true;

-- ============================================================================
-- إنشاء SuperAdmin (خطوة يدوية لمرة واحدة — لا بيانات دخول حقيقية هنا):
-- 1) سجّل حسابًا عاديًا في التطبيق بالبريد الذي تريده مشرفًا أعلى.
-- 2) في Supabase SQL Editor، استبدل البريد أدناه ثم شغّل (الاستعلام معلّق):
--
-- insert into public.admin_roles (user_id, role)
-- select id, 'superadmin'
--   from auth.users
--  where email = 'admin@example.com'   -- <-- ضع بريد الحساب المسجّل هنا
-- on conflict (user_id) do update set role = 'superadmin';
--
-- بعدها يستطيع الـ SuperAdmin منح أدوار admin/superadmin من داخل التطبيق
-- (سياسات admin_roles تسمح بالكتابة للـ superadmin فقط).
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 19) إضافات: مطابقة ذكية عبر RPC + «راقب منطقتي»
--     آمن لإعادة التشغيل (idempotent). إن كان المشروع منشورًا أصلًا يكفي
--     تشغيل هذا القسم وحده في SQL Editor لتفعيل الميزتين على الخادم؛
--     العميل يعمل بدونهما (مطابقة محلية + رسالة لطيفة للمراقبة).
-- ----------------------------------------------------------------------------

-- فهارس مرشّحي المطابقة (بلاغات نشطة من النوع المقابل)
create index if not exists idx_reports_match_candidates
  on public.reports (type, category_id, area_id, event_date)
  where status = 'active';
create index if not exists idx_reports_match_recent
  on public.reports (type, created_at desc)
  where status = 'active';
create index if not exists idx_reports_color_lower
  on public.reports (lower(btrim(color))) where color is not null;
create index if not exists idx_reports_brand_lower
  on public.reports (lower(btrim(brand))) where brand is not null;

-- المطابقة الذكية على الخادم — الأوزان ثابتة: تصنيف 25، وصف 25، موقع 20،
-- لون 10، تاريخ 10، علامة 10. security invoker: تحترم RLS القائمة
-- (البلاغات مقروءة للعامة أصلًا) ولا تكشف أي بيانات شخصية.
create or replace function public.find_report_matches(
  p_report_id uuid,
  p_limit integer default 6
)
returns table (report jsonb, total integer, parts jsonb)
language plpgsql
stable
security invoker
set search_path = public
as $$
declare
  src public.reports%rowtype;
  src_text text;
begin
  select * into src from public.reports where id = p_report_id;
  if not found then
    return;
  end if;
  src_text := lower(coalesce(src.title, '') || ' ' || coalesce(src.description, ''));

  return query
  with src_words as (
    select distinct w
    from regexp_split_to_table(src_text, '[^[:alnum:]]+') as w
    where length(w) > 2
  ),
  candidates as (
    select r.*
    from public.reports r
    where r.type = case when src.type = 'lost' then 'found' else 'lost' end
      and r.status = 'active'
      and r.user_id <> src.user_id
      and r.id <> src.id
    order by r.created_at desc
    limit 500
  ),
  scored as (
    select
      c,
      (case when src.category_id is not null and c.category_id = src.category_id
            then 25 else 0 end) as p_category,
      round(25 * greatest(
        case when u.uni > 0 then u.inter::numeric / u.uni else 0 end,
        similarity(src_text,
                   lower(coalesce(c.title, '') || ' ' || coalesce(c.description, '')))::numeric
      ))::integer as p_description,
      greatest(
        case
          when src.area_id is not null and c.area_id = src.area_id then 20
          when src.governorate is not null and c.governorate = src.governorate then 12
          else 0
        end,
        case
          when src.approx_lat is null or c.approx_lat is null then 0
          when d.km < 2 then 20
          when d.km < 5 then 16
          when d.km < 10 then 12
          when d.km < 25 then 7
          when d.km < 50 then 3
          else 0
        end
      ) as p_location,
      (case when nullif(btrim(coalesce(src.color, '')), '') is not null
             and lower(btrim(c.color)) = lower(btrim(src.color))
            then 10 else 0 end) as p_color,
      (case
         when src.event_date is null or c.event_date is null then 0
         when abs(c.event_date - src.event_date) <= 1 then 10
         when abs(c.event_date - src.event_date) <= 3 then 8
         when abs(c.event_date - src.event_date) <= 7 then 6
         when abs(c.event_date - src.event_date) <= 14 then 4
         when abs(c.event_date - src.event_date) <= 30 then 2
         else 0
       end) as p_date,
      (case when nullif(btrim(coalesce(src.brand, '')), '') is not null
             and lower(btrim(c.brand)) = lower(btrim(src.brand))
            then 10 else 0 end) as p_brand
    from candidates c
    cross join lateral (
      select
        (select count(*) from (
           select distinct w
           from regexp_split_to_table(
                  lower(coalesce(c.title, '') || ' ' || coalesce(c.description, '')),
                  '[^[:alnum:]]+') as w
           where length(w) > 2
         ) cw join src_words sw on sw.w = cw.w) as inter,
        (select count(*) from (
           select w from src_words
           union
           select distinct w
           from regexp_split_to_table(
                  lower(coalesce(c.title, '') || ' ' || coalesce(c.description, '')),
                  '[^[:alnum:]]+') as w
           where length(w) > 2
         ) uu) as uni
    ) u
    cross join lateral (
      select case
        when src.approx_lat is null or c.approx_lat is null then null
        else 6371 * 2 * asin(sqrt(
               power(sin(radians(c.approx_lat - src.approx_lat) / 2), 2)
               + cos(radians(src.approx_lat)) * cos(radians(c.approx_lat))
                 * power(sin(radians(c.approx_lng - src.approx_lng) / 2), 2)))
      end as km
    ) d
  )
  select
    to_jsonb(s.c),
    (s.p_category + s.p_description + s.p_location
     + s.p_color + s.p_date + s.p_brand)::integer,
    jsonb_build_object(
      'category', s.p_category,
      'description', s.p_description,
      'location', s.p_location,
      'color', s.p_color,
      'date', s.p_date,
      'brand', s.p_brand)
  from scored s
  where (s.p_category + s.p_description + s.p_location
         + s.p_color + s.p_date + s.p_brand) >= 40
  order by 2 desc, (s.c).created_at desc
  limit greatest(1, least(coalesce(p_limit, 6), 20));
end;
$$;

revoke all on function public.find_report_matches(uuid, integer) from public;
grant execute on function public.find_report_matches(uuid, integer) to authenticated;

-- «راقب منطقتي»: اشتراكات تنبيه بمنطقة و/أو تصنيف
create table if not exists public.watch_subscriptions (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles(id) on delete cascade,
  area_id     uuid references public.areas(id) on delete cascade,
  category_id uuid references public.categories(id) on delete cascade,
  created_at  timestamptz not null default now(),
  constraint watch_subscriptions_target
    check (area_id is not null or category_id is not null)
);

create unique index if not exists idx_watch_subscriptions_unique
  on public.watch_subscriptions (
    user_id,
    coalesce(area_id, '00000000-0000-0000-0000-000000000000'::uuid),
    coalesce(category_id, '00000000-0000-0000-0000-000000000000'::uuid));
create index if not exists idx_watch_subscriptions_area
  on public.watch_subscriptions (area_id) where area_id is not null;
create index if not exists idx_watch_subscriptions_category
  on public.watch_subscriptions (category_id) where category_id is not null;
create index if not exists idx_watch_subscriptions_user
  on public.watch_subscriptions (user_id, created_at desc);

alter table public.watch_subscriptions enable row level security;
grant select, insert, update, delete on public.watch_subscriptions to authenticated;
grant all on public.watch_subscriptions to service_role;

drop policy if exists "watch_subscriptions_select_own" on public.watch_subscriptions;
create policy "watch_subscriptions_select_own" on public.watch_subscriptions
  for select to authenticated using (user_id = auth.uid());
drop policy if exists "watch_subscriptions_insert_own" on public.watch_subscriptions;
create policy "watch_subscriptions_insert_own" on public.watch_subscriptions
  for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "watch_subscriptions_update_own" on public.watch_subscriptions;
create policy "watch_subscriptions_update_own" on public.watch_subscriptions
  for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "watch_subscriptions_delete_own" on public.watch_subscriptions;
create policy "watch_subscriptions_delete_own" on public.watch_subscriptions
  for delete to authenticated using (user_id = auth.uid());

-- نوع إشعار جديد لتنبيهات المراقبة
alter table public.notifications
  drop constraint if exists notifications_type_check;
alter table public.notifications
  add constraint notifications_type_check check (type in (
    'match', 'message', 'recovery_request', 'recovery_accepted',
    'recovery_rejected', 'report_status', 'system', 'watch'));

-- بلاغ جديد مطابق لاشتراك مراقبة -> إشعار داخل التطبيق
-- (security definer للإدراج الداخلي؛ لا إشعار لصاحب البلاغ نفسه،
--  وإشعار واحد فقط لكل مستخدم مهما تعددت اشتراكاته المطابقة)
create or replace function public.notify_watch_subscribers()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.status <> 'active' then
    return new;
  end if;
  insert into public.notifications
    (user_id, actor_id, type, title, body, link, related_report_id)
  select distinct on (w.user_id)
    w.user_id,
    new.user_id,
    'watch',
    'بلاغ جديد يطابق مراقبتك',
    left(new.title, 200),
    '#/report/' || new.id::text,
    new.id
  from public.watch_subscriptions w
  where w.user_id <> new.user_id
    and (w.area_id is null or w.area_id = new.area_id)
    and (w.category_id is null or w.category_id = new.category_id)
  order by w.user_id, w.created_at;
  return new;
end;
$$;

drop trigger if exists trg_notify_watch_subscribers on public.reports;
create trigger trg_notify_watch_subscribers
  after insert on public.reports
  for each row execute function public.notify_watch_subscribers();
