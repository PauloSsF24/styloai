begin;
insert into public.categories(slug,name,slot) values
('tshirt','Camiseta','top'),('shirt','Camisa','top'),('blouse','Blusa','top'),('pants','Calça','bottom'),('shorts','Shorts / Bermuda','bottom'),('skirt','Saia','bottom'),('coat','Casaco','outerwear'),('hoodie','Moletom','outerwear'),('dress','Vestido','full_body'),('jumpsuit','Macacão','full_body'),('shoes','Calçado','footwear'),('accessory','Acessório','accessory') on conflict(slug) do nothing;
insert into public.occasions(slug,name) values ('casual','Casual'),('work','Trabalho'),('party','Festa'),('sport','Esporte'),('formal','Formal'),('outing','Passeio') on conflict(slug) do nothing;
commit;
