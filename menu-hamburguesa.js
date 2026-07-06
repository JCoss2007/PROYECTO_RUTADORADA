const menuToggle = document.querySelector(".menu-toggle");
const menuHorizontal = document.querySelector(".Menu-horizontal");

menuToggle.addEventListener("click", function () {
  menuHorizontal.classList.toggle("active");
});

function cerrarSesion() {
  alert("Sesión cerrada correctamente.");
  window.location.href = "index.html";
}
