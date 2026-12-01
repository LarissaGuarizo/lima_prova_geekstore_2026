const API_URL = "http://localhost:3000"

const btnCadastrar = document.getElementById('btnCadastrar')
const btnCancelar = document.getElementById('btnCancelar')
const modal = document.getElementById('modalCadastro')
const form = document.getElementById('formProduto')
const lista = document.getElementById('listarProdutos')
const mensagemVazia = document.getElementById('mensagemVazia')

let idEditando = null

btnCadastrar.addEventListener("click", () => {
    modal.showModal();
})

btnCancelar.addEventListener("click", () => {
    modal.close();
})
modal.addEventListener("close",()=>{
    idEditando = null
    form.reset()
})
//Carregando as informações do BD (GET)
async function carregarProdutos() {
    try {
        const resposta = await fetch(API_URL + '/listar')
        const produtos = await resposta.json()

        lista.innerHTML = ""

        if (produtos.length === 0) {
            mensagemVazia.hidden = false
            lista.appendChild(mensagemVazia)
            return
        }
        mensagemVazia.hidden = true
        //Renderizar
        produtos.forEach(produto => {
            criarCard(produto.nome, produto.categoria, produto.descricao, produto.marca, produto.preco, produto.quantidade, produto.imagem_url, produto.data_lancamento, produto.condicao, produto.destaque, produto.data_cadastro)
        })
    } catch (erro) {
        console.error("Erro ao carregar produtos:", erro)
        alert("Não foi possivel conectar ao servidor")
    }
}


//Escolhe o que o submit vai fazer
form.addEventListener("submit", async (evento) => {
    evento.preventDefault()
    if(idEditando){
        await atualizarProduto(idEditando)
    }else{
        await cadastrarProduto()
    }
})

//Cadastrar novo disco (post)
async function cadastrarProduto() {
    const novoProduto = {
        nome: document.getElementById("produto").value.trim(),
        categoria: document.getElementById("categoria").value.trim(),
        descricao: document.getElementById("descricao").value.trim(),
        marca: document.getElementById("marca").value.trim(),
        preco: Number(document.getElementById("preco").value),
        quantidade: Number(document.getElementById("quantidade").value),
        imagem: document.getElementById("imagem").value.trim(),
        data_lancamento: Number(document.getElementById("data_lancamento").value),
        condicao: document.getElementById("condicao").value.trim(),
        destaque: document.getElementById("destaque").value.trim(),
        data_cadastro: Number(document.getElementById("data_cadastro").value)
    }
    try {
        const resposta = await fetch(API_URL + '/cadastrar', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(novoProduto)
        })
        if (resposta.ok) {
            modal.close()
            carregarProdutos()
        }else{
            alert("Erro ao salvar jogo. Verificar database")
        }
    }catch (erro){
        console.error("Erro na requisição:", erro)
        alert("Erro de conexão com o servidor")
    }
  
}

async function atualizarProduto(id) {
    const produtoAtualizado = {
        nome: document.getElementById("produto").value.trim(),
        categoria: document.getElementById("categoria").value.trim(),
        descricao: document.getElementById("descricao").value.trim(),
        marca: document.getElementById("marca").value.trim(),
        preco: Number(document.getElementById("preco").value),
        quantidade: Number(document.getElementById("quantidade").value),
        imagem: document.getElementById("imagem").value.trim(),
        data_lancamento: Number(document.getElementById("data_lancamento").value),
        condicao: document.getElementById("condicao").value.trim(),
        destaque: document.getElementById("destaque").value.trim(),
        data_cadastro: Number(document.getElementById("data_cadastro").value)
    }
    try{
        const resposta = await fetch(API_URL + '/atualizar/'+ id,{
            method:"PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(produtoAtualizado)
        })
        if(resposta.ok){
            modal.close()
            carregarProdutos()
        }else {
            alert("Erro ao atualizar produto. Verificar BD")
        }
    }catch (erro){
        console.error("Erro na requisição:", erro)
        alert("Erro de conexão com o servidor")
    }
}
async function deletarProduto(id) {
    try{
        const resposta = await fetch(API_URL + '/deletar/' + id,{
            method:"DELETE"
        })
        if(resposta.ok){
            carregarProdutos()
        }else{
            alert("Erro ao deletar produto")
        }
    }catch (erro){
        console.error("Erro na requisição:",erro)
        alert("Erro de conexão com o servidor")
    }
    
}
function criarCard(id, nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque, data_cadastro){
    const card = document.createElement("article")
    card.classList.add("card-produto")

    const capa = document.createElement("div")
    capa.classList.add("capa")
    const imagemCapa = document.createElement("img")
    imagemCapa.src = imagem_url
    capa.appendChild(imagemCapa)

    const info = document.createElement("div")
    info.classList.add("info-produto")

    const nomeProduto = document.createElement("h3")
    nomeProduto.textContent = nome

    const nomeCategoria = document.createElement("p")
    nomeCategoria.textContent = "categoria: " + categoria

    const nomeDescricao = document.createElement("p")
    nomeDescricao.textContent = "descricao: " + descricao;

    const nomeMarca = document.createElement("p")
    nomeMarca.textContent = "marca: " + marca;

    const valor = document.createElement("strong")
    valor.classList.add("preco")
    valor.textContent = Number(preco).toLocaleString("pt-BR",{style: "currency",currency:"BRL"})

    const qtd = document.createElement("strong")
    qtd.classList.add("quantidade")
    qtd.textContent = "Quantidade: " + quantidade

    const nomeCondicao = document.createElement("p")
    nomeCondicao.textContent = "condicao: " + condicao;

    //Botões para editar e excluir
    const acoesCard = document.createElement("div")
    acoesCard.classList.add("acoes-card")

    //Editar
    const btnEditar = document.createElement("button")
    btnEditar.type = "button"
    btnEditar.classList.add("btn-editar")
    btnEditar.textContent = "Editar"

    //Função ao clicar
    btnEditar.addEventListener("click",() => {
        idEditando = id
        document.getElementById("produto").value = nome
        document.getElementById("categoria").value = categoria
        document.getElementById("descricao").value = descricao
        document.getElementById("marca").value = marca
        document.getElementById("preco").value = preco
        document.getElementById("quantidade").value = quantidade
        document.getElementById("imagem").value = imagem_url
        document.getElementById("data_lancamento").value = data_lancamento
        document.getElementById("condicao").value = condicao
        document.getElementById("destaque").value = destaque
        document.getElementById("data_cadastro").value = data_cadastro
        modal.showModal()
    })

    const btnExcluir = document.createElement("button")
    btnExcluir.type = "button"
    btnExcluir.classList.add("btn-excluir")
    btnExcluir.textContent = "Excluir"

    btnExcluir.addEventListener("click",()=>deletarProduto(id))

    acoesCard.append(btnEditar, btnExcluir)
    info.append(nomeProduto, nomeCategoria, nomeDescricao, nomeMarca, nomeCondicao, valor, qtd, acoesCard)
    card.append(capa, info)
    lista.append(card)
}

carregarProdutos()