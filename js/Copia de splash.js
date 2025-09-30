function ocultarPantallaInicial() {
  const splash = document.getElementById("pantalla-inicial");
  splash.classList.add("hidden");
  document.querySelector(".contenedor").style.opacity = 1;

  // Guardar en localStorage que ya se vio el splash
  localStorage.setItem("splashVisto", "true");
}

document.addEventListener("DOMContentLoaded", () => {
  const splashVisto = localStorage.getItem("splashVisto");

  if (splashVisto === "true") {
    // Si ya vio el splash, mostrar directamente el contenido
    const splash = document.getElementById("pantalla-inicial");
    if (splash) splash.style.display = "none";
    document.querySelector(".contenedor").style.opacity = 1;
  } else {
    // Mostrar splash normalmente
    document.querySelector(".contenedor").style.opacity = 0;
  }
});
