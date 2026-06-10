// Banco de dados em formato de Array de Strings (Inicia com 3 itens cadastrados)
const listaCompras = ["Arroz 5kg", "Feijão Carioca", "Leite Integral"];

// --- FUNÇÕES DE CONTROLE DE TELA (LOGIN) ---

function processarLogin() {
    const usuarioInput = document.getElementById("usuario").value.trim();
    const senhaInput = document.getElementById("senha").value.trim();
    const erroLogin = document.getElementById("erro-login");

    erroLogin.textContent = "";

    // Validação de campos vazios
    if (usuarioInput === "" || senhaInput === "") {
        erroLogin.textContent = "Por favor, preencha todos os campos.";
        return;
    }

    // Novas credenciais solicitadas: aluno / fiap2025
    if (usuarioInput === "aluno" && senhaInput === "fiap2025") {
        TrocarParaTelaCrud();
    } else {
        erroLogin.textContent = "Usuário ou senha incorretos.";
    }
}

function TrocarParaTelaCrud() {
    document.getElementById("tela-login").classList.add("oculto");
    document.getElementById("tela-crud").classList.remove("oculto");
    
    // Limpa campos de login para segurança
    document.getElementById("usuario").value = "";
    document.getElementById("senha").value = "";
    
    // Inicializa a exibição da lista de compras
    atualizarTela();
}

function fazerLogout() {
    document.getElementById("tela-crud").classList.add("oculto");
    document.getElementById("tela-login").classList.remove("oculto");
}


// --- FUNÇÕES DO CRUD ---

function atualizarTela() {
    const containerLista = document.getElementById("lista-compras");
    containerLista.innerHTML = ""; // Limpa a tela antes de renderizar novamente

    // Percorre o array e monta o HTML dinamicamente usando o índice
    for (let i = 0; i < listaCompras.length; i++) {
        const itemLista = document.createElement("li");
        itemLista.className = "item-compra";

        // Nome do item
        const spanNome = document.createElement("span");
        spanNome.className = "item-nome";
        spanNome.textContent = listaCompras[i];

        // Container de botões de ação
        const divAcoes = document.createElement("span");
        divAcoes.className = "item-acoes";

        // Botão Editar
        const btnEditar = document.createElement("button");
        btnEditar.className = "btn-editar";
        btnEditar.textContent = "Editar";
        btnEditar.setAttribute("onclick", `editarItem(${i})`);

        // Botão Remover
        const btnRemover = document.createElement("button");
        btnRemover.className = "btn-remover";
        btnRemover.textContent = "Remover";
        btnRemover.setAttribute("onclick", `removerItem(${i})`);

        // Montagem da estrutura HTML do item
        divAcoes.appendChild(btnEditar);
        divAcoes.appendChild(btnRemover);
        itemLista.appendChild(spanNome);
        itemLista.appendChild(divAcoes);

        containerLista.appendChild(itemLista);
    }
}

function obterEValidarEntrada() {
    const inputItem = document.getElementById("item-compra");
    const erroCrud = document.getElementById("erro-crud");
    const valor = inputItem.value.trim();

    erroCrud.textContent = "";

    // Validação obrigatória: não aceita campo vazio
    if (valor === "") {
        erroCrud.textContent = "O nome do item não pode estar vazio.";
        return null;
    }

    inputItem.value = ""; // Limpa o input após capturar o valor válido
    return valor;
}

function adicionarNoInicio() {
    const novoItem = obterEValidarEntrada();
    if (novoItem !== null) {
        listaCompras.unshift(novoItem); // Adiciona no início da lista (posição [0])
        atualizarTela();
    }
}

function adicionarNoFinal() {
    const novoItem = obterEValidarEntrada();
    if (novoItem !== null) {
        listaCompras.push(novoItem); // Adiciona no final da lista
        atualizarTela();
    }
}

function editarItem(index) {
    const erroCrud = document.getElementById("erro-crud");
    erroCrud.textContent = "";

    const valorAtual = listaCompras[index];
    const novoValor = prompt(`Editar item "${valorAtual}" para:`, valorAtual);

    // Validação obrigatória: se cancelar ou deixar em branco, mantém o original
    if (novoValor === null || novoValor.trim() === "") {
        return; 
    }

    listaCompras[index] = novoValor.trim();
    atualizarTela();
}

function removerItem(index) {
    document.getElementById("erro-crud").textContent = "";
    
    // Remoção baseada estritamente no índice da posição
    listaCompras.splice(index, 1);
    atualizarTela();
}