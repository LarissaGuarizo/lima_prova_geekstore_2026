 GeekStore

Projeto de uma loja virtual de produtos geek, desenvolvido como atividade acadêmica de desenvolvimento web.

A GeekStore tem como objetivo oferecer uma plataforma para visualização e gerenciamento de produtos do universo geek, com informações organizadas e uma interface intuitiva.

 Wireframe do Projeto

O wireframe abaixo representa o planejamento visual e a estrutura da aplicação.

<p align="center">
<img src="./wireframe.png" alt="Wireframe original do projeto GeekStore" width="800">
</p>

 Funcionalidades
Cadastro de produtos.
Listagem de produtos.
Edição de produtos.
Exclusão de produtos.
Visualização das informações dos produtos.
Organização de produtos por categoria.
Exibição de imagens.
Identificação de produtos em destaque.
Integração com banco de dados MySQL.
 Tecnologias utilizadas
HTML5
CSS3
JavaScript
Node.js
Express
MySQL
MySQL2
 Estrutura do projeto
text
lima_prova_geekstore_2026/
│
├── index.html
├── style.css
├── script.js
├── server.js
├── schema.sql
├── wireframe.png
├── package.json
└── README.md

 Como executar o projeto
1. Clonar o repositório
bash
git clone https://github.com/LarissaGuarizo/lima_prova_geekstore_2026.git

2. Acessar a pasta
bash
cd lima_prova_geekstore_2026

3. Instalar as dependências
bash
npm install

4. Configurar o banco de dados
Abrir o MySQL.
Executar o arquivo schema.sql.
Verificar as configurações de conexão no arquivo server.js.
5. Iniciar o servidor
bash
npm run dev

6. Abrir a aplicação

Utilize o Live Server do VS Code para abrir o arquivo index.html no navegador.

Banco de dados

O projeto utiliza o MySQL para armazenar os dados dos produtos.

As informações cadastradas incluem:

ID do produto;
Nome;
Categoria;
Descrição;
Marca;
Preço;
Quantidade em estoque;
URL da imagem;
Data de lançamento;
Condição;
Destaque;
Data de cadastro.
Desenvolvedora

Larissa Guarizo

Projeto desenvolvido como atividade acadêmica, com o objetivo de aplicar conhecimentos de desenvolvimento web, operações CRUD, integração com banco de dados e construção de interfaces.

 GeekStore — O universo geek em um só lugar!
