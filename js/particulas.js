/* Crea los corazones y estrellas del inicio (estilos en css/particulas.css).
   Solo se generan una vez; la animación la hace el navegador con CSS. */
(function(){
  const capa = document.createElement("div");
  capa.className = "particulas";
  capa.setAttribute("aria-hidden", "true");

  const total = window.innerWidth <= 620 ? 40 : 70;
  /* Reparto parejo y repetible (sin Math.random) */
  const mezcla = (i, paso) => (i * paso) % 1;

  for (let i = 0; i < total; i++){
    const p = document.createElement("i");
    p.className = i % 2 ? "estrella" : "corazon";
    const duracion = 16 + mezcla(i, 0.618) * 10;       // 16–26 s
    const altura = mezcla(i, 0.5698);                  // 0 arriba, 1 abajo
    const opacidad = 0.55 + mezcla(i, 0.4142) * 0.4;
    p.style.left = (mezcla(i, 0.7549) * 98).toFixed(2) + "%";
    p.style.setProperty("--t", (6 + mezcla(i, 0.3247) * 5).toFixed(1) + "px");
    p.style.setProperty("--d", duracion.toFixed(1) + "s");
    p.style.setProperty("--r", (-altura * duracion).toFixed(1) + "s"); // ya repartidas al abrir
    p.style.setProperty("--x", ((mezcla(i, 0.2361) - 0.5) * 40).toFixed(0) + "px");
    p.style.setProperty("--o", opacidad.toFixed(2));
    p.style.setProperty("--y", (altura * 100).toFixed(1) + "vh");
    p.style.setProperty("--q", (opacidad * (1 - altura * 0.8)).toFixed(2));
    capa.appendChild(p);
  }
  document.body.appendChild(capa);
})();
