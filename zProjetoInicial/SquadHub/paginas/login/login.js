// Dados demonstrativos para o acesso local.
const emailCorreto = "admin@squadhub.com.br";
const senhaCorreta = "SquadHub123!";

// Inicializacao do formulario de acesso.
const formulario = document.querySelector(".formulario");

formulario.addEventListener("login-validado", function () {
    const email = document.querySelector("#email").value;
    const senha = document.querySelector("#senha").value;

    if (email === emailCorreto && senha === senhaCorreta) {
        window.location.href = "../../index.html";
    } else {
        Swal.fire({
            icon: "error",
            title: "Não foi possível entrar",
            text: "E-mail ou senha incorretos.",
            confirmButtonText: "Tentar novamente",
            confirmButtonColor: "#A020F0",
            background: "#17171e",
            color: "#ffffff",
            customClass: {
                popup: "squadhub-popup",
                confirmButton: "squadhub-confirmar"
            }
        });
    }
});
