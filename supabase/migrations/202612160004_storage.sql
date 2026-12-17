begin;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values ('clothing-images','clothing-images',false,5242880,array['image/jpeg','image/png','image/webp']);
create policy styloai_images_read on storage.objects for select to authenticated using (bucket_id='clothing-images' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy styloai_images_insert on storage.objects for insert to authenticated with check (bucket_id='clothing-images' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy styloai_images_update on storage.objects for update to authenticated using (bucket_id='clothing-images' and (storage.foldername(name))[1]=(select auth.uid())::text) with check (bucket_id='clothing-images' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy styloai_images_delete on storage.objects for delete to authenticated using (bucket_id='clothing-images' and (storage.foldername(name))[1]=(select auth.uid())::text);
commit;
