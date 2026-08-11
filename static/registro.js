
const btnThemeToggle = document.querySelector(".theme-toggle");
const root = document.documentElement;
const onMoon = '<i class="ti ti-moon"></i>';
const offMoon = '<i class="ti ti-moon-off"></i>';

function aplicarTema(tema) {
    root.setAttribute("data-theme", tema);
    btnThemeToggle.innerHTML = tema === "dark" ? offMoon : onMoon;
    localStorage.setItem("tema", tema);
}

const temaGuardado = localStorage.getItem("tema") || "light"; // si no hay tema, guarda como light
aplicarTema(temaGuardado); // esto aplica tema apenas carga la pagina

btnThemeToggle.addEventListener("click", () => {
    const temaActual = root.getAttribute("data-theme");
    aplicarTema(temaActual === "dark" ? "light" : "dark");
})


