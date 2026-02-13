document.addEventListener("DOMContentLoaded", () => {
    const seletor = document.getElementById("seletorTema");
    if (!seletor) return;

    const STORAGE_KEY = "tema_escolhido";
    const DEFAULT_THEME = "nord";

    function aplicarTema(tema) {
        document.body.setAttribute("data-theme", tema);
        localStorage.setItem(STORAGE_KEY, tema);
    }

    // Aplica tema salvo ou padrão
    const temaInicial = localStorage.getItem(STORAGE_KEY) || DEFAULT_THEME;
    aplicarTema(temaInicial);
    seletor.value = temaInicial;

    // Troca ao selecionar
    seletor.addEventListener("change", () => {
        aplicarTema(seletor.value);
    });
});