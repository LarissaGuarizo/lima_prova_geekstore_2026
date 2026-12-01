CREATE DATABASE db_geekstore

CREATE TABLE produtos;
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


