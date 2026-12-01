function atualizarAcessibilidadeValidacao(formulario, campos) {
    queueMicrotask(() => {
        Object.keys(campos).forEach((seletor) => {
            const campo = formulario.querySelector(seletor);
            if (!campo) return;

            const grupo = campo.closest(".campo-formulario, .form-check");
            const mensagem = grupo?.querySelector(".just-validate-error-label");
            const descricoesBase = (campo.dataset.descricoesBase || campo.getAttribute("aria-describedby") || "")
                .split(/\s+/).filter((id) => id && !id.startsWith("mensagem-"));
            campo.dataset.descricoesBase = descricoesBase.join(" ");
            campo.setAttribute("aria-invalid", String(campo.classList.contains("campo-invalido")));

            if (mensagem) {
                mensagem.id = `mensagem-${campo.id}`;
                mensagem.setAttribute("role", "alert");
                campo.setAttribute("aria-describedby", [...descricoesBase, mensagem.id].join(" "));
            } else if (descricoesBase.length) {
                campo.setAttribute("aria-describedby", descricoesBase.join(" "));
            }
        });
    });
}
