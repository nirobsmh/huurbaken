-- Local development data, loaded by `supabase start` (first run) and `supabase db reset`.
-- Never runs against your cloud project.
--
-- Local admin for /admin (the username "admin" is stored as admin@huurbaken.test):
--   username: admin
--   password: local-6v4uAAlBBOx9

-- The admin user, created the way Supabase Auth stores email + password users.
insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, recovery_token, email_change_token_new, email_change
) values (
  '00000000-0000-0000-0000-000000000000',
  '6f1d7a38-2c55-4c3e-9d1a-0b8e4b9a1f01',
  'authenticated', 'authenticated', 'admin@huurbaken.test',
  extensions.crypt('local-6v4uAAlBBOx9', extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{}', now(), now(),
  '', '', '', ''
);

insert into auth.identities (id, user_id, provider_id, provider, identity_data, created_at, updated_at, last_sign_in_at)
values (
  gen_random_uuid(),
  '6f1d7a38-2c55-4c3e-9d1a-0b8e4b9a1f01',
  '6f1d7a38-2c55-4c3e-9d1a-0b8e4b9a1f01',
  'email',
  '{"sub":"6f1d7a38-2c55-4c3e-9d1a-0b8e4b9a1f01","email":"admin@huurbaken.test","email_verified":true}',
  now(), now(), now()
);

insert into public.admins (user_id) values ('6f1d7a38-2c55-4c3e-9d1a-0b8e4b9a1f01');

-- A few fictional leads, so /admin isn't empty.
insert into public.leads
  (created_at, locale, type, units, location, occupancy, timeline, rent, message, name, email, phone, status)
values
  (now() - interval '2 hours', 'nl', 'building', 12, '10437 Berlin', 'full', '3months', 9400,
   'Bouwjaar 1908, dak in 2019 vernieuwd. Twee huurders betalen al jaren onder de markthuur.',
   'Marieke Jansen', 'marieke.jansen@example.test', '+31 6 1234 5678', 'new'),
  (now() - interval '1 day', 'en', 'apartment', null, '80331 München', 'full', 'asap', 1150,
   null, 'Thomas Becker', 'thomas.becker@example.test', '+49 171 2345678', 'contacted'),
  (now() - interval '3 days', 'nl', 'portfolio', 27, 'Leipzig en Halle', 'partial', '6months', 15800,
   'Drie panden, waarvan één met leegstand op de begane grond (winkel).',
   'Pieter de Vries', 'pieter.devries@example.test', '+31 20 765 4321', 'offer_sent'),
  (now() - interval '9 days', 'en', 'house', 1, '50667 Köln', 'vacant', 'exploring', null,
   'Inherited from my aunt. Not sure yet whether to sell or rent it out again.',
   'Sarah Klein', 'sarah.klein@example.test', '0221 9876543', 'closed');
