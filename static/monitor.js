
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

const listaUsuarios = document.querySelector(".list-users-card");

function agregarUsuarioAPagina(user) {
    const card = document.createElement("div");
    card.className = "user-card";

    const info = document.createElement("div");
    info.className = "info-user";
    info.id = user.id;

    const time = document.createElement("p");
    time.className = "eyebrow time-stamp";
    time.textContent = user.time;

    const username = document.createElement("p");
    username.className = "username";
    username.textContent = user.userName;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "x";

    btn.addEventListener("click", () => {
        card.remove();
        console.log("DELETED: " + user);
    });

    info.append(time, username);
    card.append(info, btn);
    listaUsuarios.appendChild(card);
}

async function pollingUsuarios() {
    const response = await fetch("/usuarios");
    const usuarios = await response.json();

    if (!usuarios) {
        return
    }

    usuarios.forEach(user => { agregarUsuarioAPagina(user) });
}

setInterval(pollingUsuarios, 2000);