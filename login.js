const formLogin = document.getElementById("formLogin");
const mensajeError = document.getElementById("mensaje-error");

formLogin.addEventListener("submit", function (event) {
  event.preventDefault();

  const correo = document.getElementById("correo").value;
  const password = document.getElementById("password").value;

  if (correo === "" || password === "") {
    mensajeError.textContent = "Completa todos los campos.";
    return;
  }

  if (correo === "admin@rutadorada.com" && password === "123456") {
    window.location.href = "Inicio.html";
  } else {
    mensajeError.textContent = "Correo o contraseña incorrectos.";
  }
});
