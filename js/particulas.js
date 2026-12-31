/* Crea los corazones y estrellas del inicio (estilos en css/particulas.css).
   Las figuras van quietas dentro de unas pocas columnas; solo se anima
   cada columna, no cada figura. */
(function(){
  if (document.querySelector(".particulas")) return;   // nunca duplicar
  const capa = document.createElement("div");
  capa.className = "particulas";
  capa.setAttribute("aria-hidden", "true");

  /* Columnas angostas: el navegador pinta y mueve muy poca superficie */
  const columnas = window.innerWidth <= 620 ? 8 : 14;
  const porColumna = 5;
  /* Reparto parejo y repetible (sin Math.random) */
  const mezcla = (i, paso) => (i * paso) % 1;

  for (let c = 0; c < columnas; c++){
    const col = document.createElement("div");
    col.className = "columna";
    col.style.left = ((c + mezcla(c + 1, 0.618)) / columnas * 100).toFixed(2) + "%";
    const hoja = document.createElement("div");
    hoja.className = "hoja";
    const duracion = 18 + mezcla(c, 0.618) * 10;       // 18–28 s
    hoja.style.animationDuration = duracion.toFixed(1) + "s";
    hoja.style.animationDelay = (-mezcla(c, 0.4142) * duracion).toFixed(1) + "s";
    for (let n = 0; n < porColumna; n++){
      const i = c * porColumna + n;
      const izq = (mezcla(i, 0.7549) * 28).toFixed(0) + "px";
      const alto = (n + mezcla(i, 0.5698)) / porColumna * 50;   // % de la hoja
      const lado = (6 + mezcla(i, 0.3247) * 5).toFixed(1) + "px";
      const opacidad = (0.55 + mezcla(i, 0.4142) * 0.4).toFixed(2);
      /* Dos copias (una por mitad) para que la caída no tenga cortes */
      for (const mitad of [0, 50]){
        const p = document.createElement("i");
        p.className = i % 2 ? "estrella" : "corazon";
        p.style.cssText = `left:${izq};top:${(alto + mitad).toFixed(2)}%;width:${lado};height:${lado};opacity:${opacidad}`;
        hoja.appendChild(p);
      }
    }
    col.appendChild(hoja);
    capa.appendChild(col);
  }
  document.body.appendChild(capa);
})();
