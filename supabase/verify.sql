select tablename, rowsecurity from pg_tables where schemaname='public' and tablename in ('profiles','categories','occasions','clothing_items','clothing_occasions','outfits','outfit_items','outfit_history','favorites') order by tablename;
select 'categories' as entity,count(*) from public.categories union all select 'occasions',count(*) from public.occasions;
select id,public,file_size_limit,allowed_mime_types from storage.buckets where id='clothing-images';
select schemaname,tablename,policyname,cmd from pg_policies where schemaname='public' or (schemaname='storage' and policyname like 'styloai_images_%') order by schemaname,tablename,policyname;
