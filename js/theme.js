const toggleBtn = document.getElementById("themeToggle");
const html = document.documentElement;

// Cargar tema guardado
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    html.classList.add("dark");
}

// Alternar tema
if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        html.classList.toggle("dark");

        if (html.classList.contains("dark")) {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.setItem("theme", "light");
        }
    });
}
