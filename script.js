// Lista base de iconos (cada uno aparece dos veces)
const iconos = ["🐕", "🍎", "🥐", "🐕", "🍎", "🥐"];

// Referencias al DOM
const grid = document.querySelector(".container-grid");
const newGameBtn = document.getElementById("newGame");
const movimientosEl = document.querySelectorAll(".dato")[0];
const paresEl = document.querySelectorAll(".dato")[1];

let primeraCarta = null;
let segundaCarta = null;
let bloquear = false;
let movimientos = 0;
let pares = 0;

/**
 * Función para mezclar un array usando Math.random()
 */
function mezclar(array) {
  return array.sort(() => Math.random() - 0.5);
}

/**
 * Generar las tarjetas en el DOM a partir del array de iconos
 */
function generarTablero() {
  grid.innerHTML = ""; // limpiar tablero

  const mezclados = mezclar([...iconos]); // clonar + mezclar
  mezclados.forEach(icono => {
    // crear la estructura de la tarjeta
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjeta");

    const contenido = document.createElement("div");
    contenido.classList.add("tarjeta-contenido");

    const frente = document.createElement("div");
    frente.classList.add("tarjeta-frente");
    frente.innerHTML = "<p>?</p>";

    const dorso = document.createElement("div");
    dorso.classList.add("tarjeta-dorso");
    dorso.innerHTML = `<p>${icono}</p>`;

    contenido.appendChild(frente);
    contenido.appendChild(dorso);
    tarjeta.appendChild(contenido);

    tarjeta.addEventListener("click", girarCarta);

    grid.appendChild(tarjeta);
  });
}

/**
 * Lógica al hacer click en una carta
 */
function girarCarta() {
  if (bloquear) return;
  if (this.classList.contains("girada")) return;

  this.classList.add("girada");

  if (!primeraCarta) {
    primeraCarta = this;
  } else if (!segundaCarta) {
    segundaCarta = this;
    movimientos++;
    movimientosEl.textContent = movimientos;

    const icono1 = primeraCarta.querySelector(".tarjeta-dorso p").textContent;
    const icono2 = segundaCarta.querySelector(".tarjeta-dorso p").textContent;

    if (icono1 === icono2) {
      // Par encontrado
      pares++;
      paresEl.textContent = pares;
      primeraCarta = null;
      segundaCarta = null;

      // Condición de victoria
      if (pares === iconos.length / 2) {
        setTimeout(() => alert("🎉 ¡Ganaste!"), 200);
      }
    } else {
      // No coinciden → voltearlas de nuevo
      bloquear = true;
      setTimeout(() => {
        primeraCarta.classList.remove("girada");
        segundaCarta.classList.remove("girada");
        primeraCarta = null;
        segundaCarta = null;
        bloquear = false;
      }, 1000);
    }
  }
}

/**
 * Reiniciar el juego
 */
function iniciarJuego() {
  movimientos = 0;
  pares = 0;
  movimientosEl.textContent = movimientos;
  paresEl.textContent = pares;
  primeraCarta = null;
  segundaCarta = null;
  bloquear = false;

  generarTablero();
}

// Eventos
newGameBtn.addEventListener("click", iniciarJuego);

// Arrancar la primera partida
iniciarJuego();
