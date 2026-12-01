drop database if exists db_geekstore;
CREATE DATABASE db_geekstore;
USE db_geekstore;
CREATE TABLE produtos(
id int primary key auto_increment,
nome varchar(100) not null,
categoria varchar(50) not null,
descricao text not null,
marca varchar(100) not null,
preco decimal(10,2) not null,
quantidade int not null,
imagem_url text not null,
data_lancamento date,
condicao varchar(10) not null,
destaque boolean default false,
data_cadastro timestamp default current_timestamp
);
describe produtos;

insert into produtos(nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque, data_cadastro) values
('Action Figure Darth Vader', 'Colecionáveis', 'Estátua articulada', 'Hot Toys', 115.90, 5, 'https://cdn.awsli.com.br/2500x2500/2437/2437567/produto/399828624/d_nq_np_2x_707098-mlb106681343634_022026-f-j5062z9a4t.webp', '2024-05-04', 'Novo', TRUE),

('Funko Pop! Homem-Aranha', 'Colecionáveis', 'Boneco colecionável em vinil edição especial Traje Simbionte.', 'Funko', 149.90, 25, 'https://rihappy.vtexassets.com/arquivos/ids/9932098/17771048036068.jpg?v=639136731854430000', '2023-10-15', 'Novo', FALSE),

('HQ Batman: O Cavaleiro das Trevas', 'Quadrinhos', 'Edição definitiva em capa dura escrita e ilustrada por Frank Miller.', 'Panini Comics', 119.50, 14, 'https://upload.wikimedia.org/wikipedia/pt/5/53/Batman_%28revista_em_quadrinhos%29.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original', '2022-08-20', 'Novo', TRUE),

('Teclado Mecânico RGB Switch Blue', 'Periféricos Gamer', 'Teclado mecânico compacto com iluminação personalizável', 'Redragon', 289.00, 18, 'https://m.media-amazon.com/images/I/61Tn5a431IL.jpg', '2025-01-10', 'Novo', FALSE),

('Console Super Nintendo (SNES)', 'Retro Games', 'Console clássico original revisado, acompanha 2 controles e cabos.', 'Nintendo', 650.00, 2, 'https://upload.wikimedia.org/wikipedia/commons/3/31/SNES-Mod1-Console-Set.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original', '1990-11-21', 'Usado', TRUE);

select * from produtos;
