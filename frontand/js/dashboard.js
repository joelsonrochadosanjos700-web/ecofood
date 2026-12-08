
// ==========================================
// ECOFOOD - DASHBOARD ESCOLAR
// ==========================================

const formulario = document.getElementById("formRegistro");

const tabela = document.getElementById("tabelaRegistros");

const mensagem = document.getElementById("mensagem");

const campoNome = document.getElementById("nomeAluno");

const campoData = document.getElementById("dataRegistro");

const campoDesperdicio = document.getElementById("desperdicado");

const campoReciclado = document.getElementById("reciclado");


// ==========================================
// DADOS SALVOS NO NAVEGADOR
// ==========================================

let registros = JSON.parse(
    localStorage.getItem("registrosEcoFood") || "[]"
);


// Nome salvo na tela de login

const nomeSalvo = localStorage.getItem("nomeUsuario");

if (nomeSalvo) {
    document.getElementById("nomeUsuario").textContent = nomeSalvo;
    campoNome.value = nomeSalvo;
}


// Data atual

campoData.value = new Date().toLocaleDateString("en-CA");


// ==========================================
// FUNÇÕES AUXILIARES
// ==========================================

function formatarKg(valor) {
    return valor.toFixed(2).replace(".", ",") + " kg";
}

function salvarDados() {

    localStorage.setItem(
        "registrosEcoFood",
        JSON.stringify(registros)
    );

}


// ==========================================
// ATUALIZAR INDICADORES DA ESCOLA
// ==========================================

function atualizarIndicadores() {

    const totalDesperdicio = registros.reduce(
        (soma, registro) => soma + registro.desperdicio,
        0
    );

    const totalReciclado = registros.reduce(
        (soma, registro) => soma + registro.reciclado,
        0
    );

    const total = totalDesperdicio + totalReciclado;

    const taxa = total > 0
        ? (totalReciclado / total) * 100
        : 0;


    document.getElementById("totalRegistros").textContent =
        registros.length;

    document.getElementById("totalDesperdicio").textContent =
        formatarKg(totalDesperdicio).replace(" kg", "");

    document.getElementById("totalReciclado").textContent =
        formatarKg(totalReciclado).replace(" kg", "");

    document.getElementById("taxaReciclagem").textContent =
        taxa.toFixed(1).replace(".", ",");


    // Atualizar gráficos

    const maiorValor = Math.max(
        totalDesperdicio,
        totalReciclado,
        1
    );

    const larguraDesperdicio =
        (totalDesperdicio / maiorValor) * 100;

    const larguraReciclado =
        (totalReciclado / maiorValor) * 100;


    document.getElementById("barraDesperdicio").style.width =
        larguraDesperdicio + "%";

    document.getElementById("barraReciclado").style.width =
        larguraReciclado + "%";


    document.getElementById("textoDesperdicio").textContent =
        formatarKg(totalDesperdicio);

    document.getElementById("textoReciclado").textContent =
        formatarKg(totalReciclado);


    // Mensagem educativa

    const mensagemEscola =
        document.getElementById("mensagemEscola");

    if (registros.length === 0) {

        mensagemEscola.textContent =
            "🌱 Comece registrando seus dados para acompanhar o impacto da comunidade escolar!";

    } else if (totalDesperdicio === 0 && totalReciclado === 0) {

        mensagemEscola.textContent =
            "🌱 Nenhuma quantidade foi registrada ainda. Continue acompanhando os resultados!";

    } else if (taxa >= 50) {

        mensagemEscola.textContent =
            "🌟 Muito bem! A escola está destinando uma boa parte dos resíduos registrados à compostagem. Continue assim!";

    } else {

        mensagemEscola.textContent =
            "💚 Vamos melhorar! Incentive a separação dos resíduos orgânicos e procure reduzir o desperdício de alimentos.";

    }

}


// ==========================================
// ATUALIZAR RESULTADOS INDIVIDUAIS
// ==========================================

function atualizarResultadosPessoais() {

    const nomeAtual = campoNome.value.trim() || nomeSalvo || "";

    const meusRegistros = registros.filter(
        registro =>
            registro.nome.toLowerCase() === nomeAtual.toLowerCase()
    );

    const meuDesperdicio = meusRegistros.reduce(
        (soma, registro) => soma + registro.desperdicio,
        0
    );

    const minhaReciclagem = meusRegistros.reduce(
        (soma, registro) => soma + registro.reciclado,
        0
    );


    document.getElementById("meuDesperdicio").textContent =
        formatarKg(meuDesperdicio);

    document.getElementById("minhaReciclagem").textContent =
        formatarKg(minhaReciclagem);

}


// ==========================================
// MOSTRAR REGISTROS NA TABELA
// ==========================================

function mostrarRegistros() {

    tabela.innerHTML = "";

    if (registros.length === 0) {

        const linha = document.createElement("tr");

        const coluna = document.createElement("td");

        coluna.colSpan = 4;
        coluna.className = "empty";
        coluna.textContent = "Nenhum registro realizado.";

        linha.appendChild(coluna);

        tabela.appendChild(linha);

        return;
    }


    // Mostrar os 15 registros mais recentes

    registros.slice(0, 15).forEach(function(registro) {

        const linha = document.createElement("tr");

        const dados = [
            registro.nome,
            registro.data,
            formatarKg(registro.desperdicio),
            formatarKg(registro.reciclado)
        ];

        dados.forEach(function(valor) {

            const coluna = document.createElement("td");

            coluna.textContent = valor;

            linha.appendChild(coluna);

        });

        tabela.appendChild(linha);

    });

}


// ==========================================
// CADASTRAR REGISTRO
// ==========================================

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = campoNome.value.trim();

    const data = campoData.value;

    const desperdicio = Number(campoDesperdicio.value);

    const reciclado = Number(campoReciclado.value);


    if (
        !nome ||
        !data ||
        !Number.isFinite(desperdicio) ||
        !Number.isFinite(reciclado) ||
        desperdicio < 0 ||
        reciclado < 0 ||
        desperdicio > 1000 ||
        reciclado > 1000
    ) {

        mensagem.textContent =
            "Preencha todos os campos com valores válidos.";

        return;
    }


    const novoRegistro = {

        nome: nome,

        data: data.split("-").reverse().join("/"),

        desperdicio: desperdicio,

        reciclado: reciclado

    };


    // Adicionar registro

    registros.unshift(novoRegistro);

    // Salvar no navegador

    salvarDados();

    // Atualizar a tela

    atualizarIndicadores();

    atualizarResultadosPessoais();

    mostrarRegistros();


    // Guardar nome do usuário

    localStorage.setItem("nomeUsuario", nome);

    document.getElementById("nomeUsuario").textContent = nome;


    // Mensagem de sucesso

    mensagem.textContent =
        "✅ Registro realizado com sucesso! Obrigado por ajudar o planeta.";


    // Limpar somente os campos de quantidade

    campoDesperdicio.value = "";

    campoReciclado.value = "";

});


// Atualizar resultado pessoal quando mudar o nome

campoNome.addEventListener("input", function() {
    atualizarResultadosPessoais();
});


// ==========================================
// MENU LATERAL
// ==========================================

const links = document.querySelectorAll(".menu-link");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        links.forEach(function(item) {
            item.classList.remove("ativo");
        });

        link.classList.add("ativo");

    });

});


// ==========================================
// INICIAR DASHBOARD
// ==========================================

atualizarIndicadores();

atualizarResultadosPessoais();

mostrarRegistros();
