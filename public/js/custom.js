[".row > div.wow"].forEach((selector) => {
  document.querySelectorAll(selector).forEach((tarjeta, index) => {
    const delay = (0.1 + (index % 3) * 0.2).toFixed(1) + "s";
    tarjeta.setAttribute("data-wow-delay", delay);
    tarjeta.style.animationDelay = delay;
  });
});

// 0. Efecto oleaje en las tarjetas de Services y Team (antes de que arranque WOW.js)
["#services .row > div", "#team .row > div"].forEach((selector) => {
  document.querySelectorAll(selector).forEach((tarjeta, index) => {
    const delay = (0.1 + (index % 3) * 0.2).toFixed(1) + "s";
    tarjeta.setAttribute("data-wow-delay", delay);
    tarjeta.style.animationDelay = delay;
  });
});

document.addEventListener("DOMContentLoaded", () => {
  // 1. Toggle del desplegable superior izquierdo con el navbar de Haircut
  const toggleBtn = document.getElementById("ld-menu-toggle");
  const topNavbar = document.getElementById("ld-top-navbar");

  if (toggleBtn && topNavbar) {
    toggleBtn.addEventListener("click", () => {
      toggleBtn.classList.toggle("open");
      topNavbar.classList.toggle("active");
    });
  }

  // 2. Rotador de texto en el Hero
  const rotatorEl = document.getElementById("rotator-text");
  if (rotatorEl) {
    const frases = [
      "DESARROLLO WEB FULL-STACK",
      "CIBERSEGURIDAD & PRIVACIDAD",
      "CREADORES DE NEBRITINDER"
    ];
    let index = 0;

    setInterval(() => {
      rotatorEl.style.opacity = 0;
      setTimeout(() => {
        index = (index + 1) % frases.length;
        rotatorEl.textContent = frases[index];
        rotatorEl.style.opacity = 1;
      }, 400);
    }, 3200);
  }
});