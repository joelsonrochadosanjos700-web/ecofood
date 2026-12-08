
// Selecionar os elementos
const formulario = document.getElementById("formLogin");
const senha = document.getElementById("senha");
const mostrarSenha = document.getElementById("mostrarSenha");
const mensagem = document.getElementById("mensagem");

// Mostrar ou ocultar senha
mostrarSenha.addEventListener("click", function() {

    if (senha.type === "password") {
        senha.type = "text";
        mostrarSenha.textContent = "Ocultar";
    } else {
        senha.type = "password";
        mostrarSenha.textContent = "Mostrar";
    }

});

// Ação do botão Entrar
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const nome = document.getElementById("nome").value.trim();

    if (!email || !nome || senha.value.length < 6) {
        mensagem.textContent = "Preencha os campos corretamente!";
        return;
    }

    // Salvar dados do usuário
    localStorage.setItem("nomeUsuario", nome);
    localStorage.setItem("emailUsuario", email);

    mensagem.textContent =
        "Bem-vindo(a), " + nome + "! Entrando...";

    console.log("E-mail:", email);
    console.log("Nome:", nome);

    // Abrir dashboard
    setTimeout(function() {
        window.location.href = "dashboard.html";
    }, 800);

});
