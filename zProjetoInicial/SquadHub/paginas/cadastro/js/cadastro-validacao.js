const formularioCadastro = document.querySelector("#formulario-cadastro");
const campoSenhaCadastro = document.querySelector("#senha");

const validacaoCadastro = new JustValidate(formularioCadastro, {
    errorFieldCssClass: "campo-invalido",
    errorLabelCssClass: "mensagem-validacao",
    focusInvalidField: true,
    validateBeforeSubmitting: true
});

validacaoCadastro
    .addField("#usuario", [
        { rule: "required", errorMessage: "Informe seu nome de usuário." }
    ])
    .addField("#email", [
        { rule: "required", errorMessage: "Informe seu e-mail." },
        { rule: "email", errorMessage: "Digite um e-mail válido." }
    ])
    .addField("#senha", [
        { rule: "required", errorMessage: "Informe uma senha." },
        { rule: "minLength", value: 8, errorMessage: "Use pelo menos 8 caracteres." },
        { rule: "customRegexp", value: /[A-Z]/, errorMessage: "Inclua uma letra maiúscula." },
        { rule: "customRegexp", value: /[a-z]/, errorMessage: "Inclua uma letra minúscula." },
        { rule: "customRegexp", value: /[0-9]/, errorMessage: "Inclua um número." },
        { rule: "customRegexp", value: /[^A-Za-z0-9]/, errorMessage: "Inclua um caractere especial." }
    ])
    .addField("#confirmacao-senha", [
        { rule: "required", errorMessage: "Confirme sua senha." },
        {
            validator: (valor, campos) => valor === campos["#senha"].elem.value,
            errorMessage: "As senhas não coincidem."
        }
    ])
    .addField("#termos", [
        { rule: "required", errorMessage: "Aceite os termos para continuar." }
    ], { errorsContainer: "#erro-termos" })
    .onValidate(({ fields }) => atualizarAcessibilidadeValidacao(formularioCadastro, fields))
    .onSuccess((evento) => {
        evento.preventDefault();
        formularioCadastro.dispatchEvent(new CustomEvent("cadastro-validado"));
    });

campoSenhaCadastro.addEventListener("input", () => {
    validacaoCadastro.revalidateField("#confirmacao-senha");
});

