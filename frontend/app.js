const API = "http://localhost:8080/api";

const $ = id => document.getElementById(id);

async function requisicao(url, opcoes = {}) {
    const resposta = await fetch(API + url, {
        headers: { "Content-Type": "application/json" },
        ...opcoes
    });

    if (!resposta.ok) {
        let mensagem = "Erro ao realizar operação.";

        try {
            const erro = await resposta.json();
            mensagem = erro.message || erro.erro || mensagem;
        } catch {}

        throw new Error(mensagem);
    }

    return resposta.status === 204 ? null : resposta.json();
}

function mostrar(tela) {
    document.querySelectorAll("main section").forEach(secao => {
        secao.classList.add("oculto");
    });

    $(tela).classList.remove("oculto");

    if (tela === "inicio") carregarDashboard();
    if (tela === "animais") carregarAnimais();
    if (tela === "servicos") carregarAnimais();
}

async function carregarDashboard() {
    try {
        const dados = await requisicao("/dashboard");

        $("totalAnimais").textContent = dados.totalAnimais;
        $("totalServicos").textContent = dados.totalServicos;
    } catch (erro) {
        alert(erro.message);
    }
}

let animais = [];

async function carregarAnimais() {
    try {
        animais = await requisicao("/animais");

        const lista = $("listaAnimais");

        lista.innerHTML = "";

        animais.forEach(animal => {
            const item = document.createElement("div");
            item.className = "item";

            item.innerHTML = `
                <strong>${animal.nome}</strong>
                <p>Espécie: ${animal.especie}</p>
                <p>Raça: ${animal.raca || "Não informada"}</p>
                <p>Tutor: ${animal.nomeTutor}</p>
                <button onclick="editarAnimal(${animal.id})">Editar</button>
                <button onclick="excluirAnimal(${animal.id})">Excluir</button>
            `;

            lista.appendChild(item);
        });

        atualizarSeletores();

    } catch (erro) {
        alert(erro.message);
    }
}

function atualizarSeletores() {
    const opcoes = '<option value="">Selecione um animal</option>' +
        animais.map(a =>
            `<option value="${a.id}">${a.nome} - ${a.nomeTutor}</option>`
        ).join("");

    $("animalServico").innerHTML = opcoes;
    $("filtroHistorico").innerHTML = opcoes;
}

$("formAnimal").addEventListener("submit", async evento => {
    evento.preventDefault();

    const id = $("animalId").value;

    const animal = {
        nome: $("nome").value,
        especie: $("especie").value,
        raca: $("raca").value,
        dataNascimento: $("dataNascimento").value,
        nomeTutor: $("nomeTutor").value,
        telefoneTutor: $("telefoneTutor").value
    };

    try {
        await requisicao("/animais" + (id ? "/" + id : ""), {
            method: id ? "PUT" : "POST",
            body: JSON.stringify(animal)
        });

        alert("Animal salvo com sucesso!");

        $("formAnimal").reset();
        $("animalId").value = "";

        await carregarAnimais();
        carregarDashboard();

    } catch (erro) {
        alert(erro.message);
    }
});

function editarAnimal(id) {
    const animal = animais.find(a => a.id === id);

    if (!animal) return;

    $("animalId").value = animal.id;
    $("nome").value = animal.nome;
    $("especie").value = animal.especie;
    $("raca").value = animal.raca || "";
    $("dataNascimento").value = animal.dataNascimento;
    $("nomeTutor").value = animal.nomeTutor;
    $("telefoneTutor").value = animal.telefoneTutor;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function excluirAnimal(id) {
    if (!confirm("Deseja excluir este animal e seu histórico de serviços?")) {
        return;
    }

    try {
        await requisicao("/animais/" + id, { method: "DELETE" });

        alert("Animal excluído!");

        await carregarAnimais();
        carregarDashboard();

    } catch (erro) {
        alert(erro.message);
    }
}

$("formServico").addEventListener("submit", async evento => {
    evento.preventDefault();

    const servico = {
        animalId: Number($("animalServico").value),
        tipo: $("tipo").value,
        descricao: $("descricao").value,
        dataServico: $("dataServico").value,
        veterinario: $("veterinario").value,
        valor: $("valor").value
            ? Number($("valor").value)
            : null
    };

    try {
        await requisicao("/servicos", {
            method: "POST",
            body: JSON.stringify(servico)
        });

        alert("Serviço registrado com sucesso!");

        $("formServico").reset();
        carregarDashboard();

        if ($("filtroHistorico").value) {
            carregarHistorico();
        }

    } catch (erro) {
        alert(erro.message);
    }
});

$("filtroHistorico").addEventListener("change", carregarHistorico);

async function carregarHistorico() {
    const id = $("filtroHistorico").value;

    if (!id) {
        $("historico").innerHTML = "";
        return;
    }

    try {
        const servicos = await requisicao("/servicos/animal/" + id);

        $("historico").innerHTML = "";

        if (servicos.length === 0) {
            $("historico").innerHTML =
                "<p>Nenhum serviço registrado para este animal.</p>";
            return;
        }

        servicos.forEach(servico => {
            const item = document.createElement("div");
            item.className = "item";

            item.innerHTML = `
                <strong>${servico.tipo}</strong>
                <p>${servico.descricao}</p>
                <p>Data: ${servico.dataServico}</p>
                <p>Veterinário: ${servico.veterinario || "Não informado"}</p>
                <p>Valor: ${
                    servico.valor == null
                        ? "Não informado"
                        : "R$ " + Number(servico.valor).toFixed(2)
                }</p>
            `;

            $("historico").appendChild(item);
        });

    } catch (erro) {
        alert(erro.message);
    }
}

carregarDashboard();