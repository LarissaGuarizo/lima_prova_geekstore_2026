const express = require("express")
const cors = require("cors")
const mysql = require("mysql2")

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_geekstore"
})

db.connect((erro) => {
    if (erro) {
        console.error("Erro ao conectar ao banco de dados:", erro)
    } else {
        console.log("Conectado ao banco de dados")
    }

})
const mostrarProdutos = (req, res) => {
    const sql = "select id, nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque, data_cadastro from produtos"
    db.query(sql, (erro, resultados) => {
        if (erro) {
            return res.status(500).send("Erro ao consultar banco de dados")
        }
        res.send(resultados)
    })
}
const novoProduto = (req, res) => {
    const { nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque } = req.body
    if (nome && categoria && descricao && marca && preco && quantidade && imagem_url && data_lancamento && condicao && destaque !==undefined) {
        const sql = "INSERT INTO produtos (nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque)VALUES(?,?,?,?,?,?,?,?,?,?)"
        const valores = [nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque]

        db.query(sql, valores, (erro, resultados) => {
            if (erro) {
                return res.status(500).send("Erro ao criar produto")
            }
            res.send("Produto cadastrado com sucesso")
        })
    } else{
        res.status(400).send("Erro: Preencha todos os campos")
}
    }

 const atualizarProduto = (req, res) => {
    const { id } = req.params
    const { nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque } = req.body
    if (nome && categoria && descricao && marca && preco && quantidade && imagem_url && data_lancamento && condicao && destaque !==undefined ) {
        const sql = "UPDATE produtos SET nome = ?, categoria = ?, descricao = ?, marca = ?, preco = ?, quantidade = ?, imagem_url = ?, data_lancamento = ?, condicao = ?, destaque = ? WHERE id = ?"
        const valores = [nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque, id]
        db.query(sql, valores, (erro, resultado) => {
            if (erro) {
                return res.status(500).send("Erro ao atualizar produto")
            }
            res.send("Produto atualizado com sucesso")
        })
    } else {
        res.status(400).send("Erro: Preencha todos os campos")
    }
}
const excluirProduto = (req, res) => {
    const { id } = req.params
    const sql = "DELETE FROM produtos WHERE id = ?"

    db.query(sql, [id], (erro, resultado) => {
        if (erro) {
            return res.status(500).send("Erro ao deletar produtos")
        }
        res.send("Produto deletado com sucesso")
    })
}
const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const porta = 3000

app.get("/listar", mostrarProdutos)
app.post("/cadastrar", novoProduto)
app.put("/atualizar/:id", atualizarProduto)
app.delete("/deletar", excluirProduto)

app.listen(porta, () => {
    console.log(`Servidor rodando (alegria) porta ${porta}`)
})