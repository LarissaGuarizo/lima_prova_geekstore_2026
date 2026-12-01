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
            return res.status(500).send("Erro ao consultar banco de dados", erro)
        }
        res.send(resultados)
    })
}
// const novoJogo = (req, res) => {
//     const { nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque, data_cadastro } = req.body
//     if (nome && categoria && descricao && marca && preco && quantidade && imagem_url && data_lancamento && condicao && destaque && data_cadastro) {
//         const sql = "INSERT INTO produtos (nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque, data_cadastro)VALUES(?,?,?,?,?,?,?,?,?,?,?)"
//         const valores = [nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque, data_cadastro]

//         db.query(sql, valores, (erro, resultados) => {
//             if (erro) {
//                 return res.status(500).send("Erro ao criar produto", erro)
//             }
//             res.send("Produto cadastrado com sucesso")
//         })
//     } else {
//         res.status(400).send("Erro: Preencha todos os campos")
//     }
// }
// const atualizarJogo = (req, res) => {
//     const { id } = req.params
//     const { nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque, data_cadastro } = req.body
//     if (nome && categoria && descricao && marca && preco && quantidade && imagem_url && data_lancamento && condicao && destaque && data_cadastro) {
//         const sql = "UPDATE produtos SET album = ?, artista = ?, genero = ?, imagem_url = ?, preco = ? WHERE id = ?"
//         const valores = [album, artista, genero, imagem, preco, id]
//         db.query(sql, valores, (erro, resultado) => {
//             if (erro) {
//                 return res.status(500).send("Erro ao atualizar jogo")
//             }
//             res.send("Jogo atualizado com sucesso")
//         })
//     } else {
//         res.status(400).send("Erro: Preencha todos os campos")
//     }
// }
// const excluirJogo = (req, res) => {
//     const { id } = req.params
//     const sql = "DELETE FROM jogos WHERE id = ?"

//     db.query(sql, [id], (erro, resultado) => {
//         if (erro) {
//             return res.status(500).send("Erro ao deletar jogo")
//         }
//         res.send("Jogo deletado com sucesso")
//     })
// }
const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const porta = 3000

app.get("/listar", mostrarProdutos)
// app.post("/cadastrar", novoJogo)
// app.put("/atualizar", atualizarJogo)
// app.delete("/excluir", excluirJogo)

app.listen(porta, () => {
    console.log(`Servidor rodando (alegria) porta ${porta}`)
})