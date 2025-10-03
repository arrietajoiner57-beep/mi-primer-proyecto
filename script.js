const btnDarkMode = document.getElementById("btnDarkMode");
btnDarkMode.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

function mostrarSeccion(id) {
  document.querySelectorAll(".contenido").forEach(sec => {
    sec.classList.add("oculto");
  });
  document.getElementById(id).classList.remove("oculto");
}
