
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

const URLRegitrar = "/registrar"
const btnRegistro = document.getElementById("btn-register-user");
const inputUsername = document.getElementById("input-username");
let idNum = 0;

async function registrarUsuario(id, userName, time) {
    try {
        const response = await fetch(URLRegitrar, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: id, userName: userName, time: time })
        })
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const result = await response.json();
        console.log('Success:', result);
        idNum++;
        inputUsername.value = "";
        // inputUsername.focus();
    } catch (error) {
        console.error('Post creation failed:', error);
    }
}

btnRegistro.addEventListener("click", () => {
    let username = inputUsername.value;
    if (!username) {
        return
    }
    const time = new Date().toLocaleTimeString('es-AR');
    registrarUsuario(idNum, username, time)
})