const formularioLogin = document.querySelector("#formulario-login");

const validacaoLogin = new JustValidate(formularioLogin, {
    errorFieldCssClass: "campo-invalido",
    errorLabelCssClass: "mensagem-validacao",
    focusInvalidField: true,
    validateBeforeSubmitting: true
});

validacaoLogin
    .addField("#email", [
        { rule: "required", errorMessage: "Informe seu e-mail." },
        { rule: "email", errorMessage: "Digite um e-mail válido." }
    ])
    .addField("#senha", [
        { rule: "required", errorMessage: "Informe sua senha." }
    ])
    .onValidate(({ fields }) => atualizarAcessibilidadeValidacao(formularioLogin, fields))
    .onSuccess((evento) => {
        evento.preventDefault();
        formularioLogin.dispatchEvent(new CustomEvent("login-validado"));
    });

