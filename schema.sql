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

INSERT INTO produtos (nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque) VALUES
('Action Figure Darth Vader', 'Colecionáveis', 'Estátua articulada', 'Hot Toys', 115.90, 5, 'https://awsli.com.br', '2024-05-04', 'Novo', TRUE),
('Funko Pop! Homem-Aranha', 'Colecionáveis', 'Boneco colecionável em vinil edição especial Traje Simbionte.', 'Funko', 149.90, 25, 'https://vtexassets.com', '2023-10-15', 'Novo', FALSE),
('HQ Batman: O Cavaleiro das Trevas', 'Quadrinhos', 'Edição definitiva em capa dura escrita e ilustrada por Frank Miller.', 'Panini Comics', 119.50, 14, 'https://wikimedia.org', '2022-08-20', 'Novo', TRUE),
('Teclado Mecânico RGB Switch Blue', 'Periféricos Gamer', 'Teclado mecânico compacto com iluminação personalizável', 'Redragon', 289.00, 18, 'https://media-amazon.com', '2025-01-10', 'Novo', FALSE),
('Console Super Nintendo (SNES)', 'Retro Games', 'Console clássico original revisado, acompanha 2 controles e cabos.', 'Nintendo', 650.00, 2, 'https://wikimedia.org', '1990-11-21', 'Usado', TRUE);

select * from produtos;
