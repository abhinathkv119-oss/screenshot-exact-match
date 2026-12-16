alter table public.contact_messages add column flagged_spam boolean not null default false;
drop policy "Anyone can send a contact message" on public.contact_messages;
create policy "Anyone can send a contact message" on public.contact_messages
  for insert to anon, authenticated with check (is_read = false and flagged_spam = false);