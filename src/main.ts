let puntuacion: number = 0;
let partidaFinalizada: boolean = false;

type EstadoFinal =
  | "conservador"
  | "canguelo"
  | "casi"
  | "perfecto"
  | "derrota"
  | "error";

const obtenerUrlCarta = (carta: number): string => {
  const base: string =
    "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas";
  switch (carta) {
    case 1:
      return `${base}/1_as-copas.jpg`;
    case 2:
      return `${base}/2_dos-copas.jpg`;
    case 3:
      return `${base}/3_tres-copas.jpg`;
    case 4:
      return `${base}/4_cuatro-copas.jpg`;
    case 5:
      return `${base}/5_cinco-copas.jpg`;
    case 6:
      return `${base}/6_seis-copas.jpg`;
    case 7:
      return `${base}/7_siete-copas.jpg`;
    case 10:
      return `${base}/10_sota-copas.jpg`;
    case 11:
      return `${base}/11_caballo-copas.jpg`;
    case 12:
      return `${base}/12_rey-copas.jpg`;
    default:
      return `${base}/back.jpg`;
  }
};

const generarNumeroCarta = (): number => {
  let carta: number = Math.floor(Math.random() * 10) + 1;
  if (carta > 7) {
    carta += 2;
  }
  return carta;
};

const calcularValorCarta = (carta: number): number => {
  return carta >= 10 ? 0.5 : carta;
};

const calcularEstadoFinal = (puntuacion: number): EstadoFinal => {
  if (puntuacion > 7.5) return "derrota";
  if (puntuacion < 4) return "conservador";
  if (puntuacion === 5) return "canguelo";
  if (puntuacion >= 6 && puntuacion < 7.5) return "casi";
  if (puntuacion === 7.5) return "perfecto";
  return "error";
};

const mostrarMensajeEstado = (estado: EstadoFinal): void => {
  switch (estado) {
    case "conservador":
      mostrarMensaje("Has sido muy conservador.");
      break;
    case "canguelo":
      mostrarMensaje("Te ha entrado el canguelo eh?");
      break;
    case "casi":
      mostrarMensaje("Casi casi...");
      break;
    case "perfecto":
      mostrarMensaje("¡Lo has clavado! ¡Enhorabuena!");
      break;
    case "derrota":
      mostrarMensaje("Game Over. Te has pasado de 7 y media.");
      break;
    case "error":
      mostrarMensaje("Error inesperado.");
      break;
  }
};

const mostrarPuntuacion = (): void => {
  const elemento = document.getElementById("puntuacion");
  if (elemento && elemento instanceof HTMLElement) {
    elemento.textContent = puntuacion.toString();
  }
};

const mostrarCarta = (carta: number): void => {
  const imagen = document.getElementById("imagen-carta");
  if (imagen && imagen instanceof HTMLImageElement) {
    imagen.src = obtenerUrlCarta(carta);
  }
};

const mostrarMensaje = (mensaje: string): void => {
  const elemento = document.getElementById("mensaje");
  if (elemento && elemento instanceof HTMLElement) {
    elemento.textContent = mensaje;
  }
};

const finalizarPartida = (): void => {
  partidaFinalizada = true;

  const pedir = document.getElementById("pedir-carta");
  if (pedir && pedir instanceof HTMLButtonElement) pedir.disabled = true;

  const plantarse = document.getElementById("plantarse");
  if (plantarse && plantarse instanceof HTMLButtonElement)
    plantarse.disabled = true;

  const nueva = document.getElementById("nueva-partida");
  if (nueva && nueva instanceof HTMLButtonElement) {
    nueva.style.display = "inline-block";
  }
};

const handlePedirCartaClick = (): void => {
  if (partidaFinalizada) return;

  const carta = generarNumeroCarta();
  const valor = calcularValorCarta(carta);
  puntuacion += valor;

  mostrarCarta(carta);
  mostrarPuntuacion();

  const estado = calcularEstadoFinal(puntuacion);
  if (estado === "derrota") {
    mostrarMensajeEstado(estado);
    finalizarPartida();
  }
};

const handlePlantarseClick = (): void => {
  if (partidaFinalizada) return;

  const estado = calcularEstadoFinal(puntuacion);
  mostrarMensajeEstado(estado);
  finalizarPartida();
};

const handleNuevaPartidaClick = (): void => {
  partidaFinalizada = false;

  mostrarPuntuacion();
  mostrarCarta(0); // Mostrar carta boca abajo al reiniciar
  mostrarMensaje("");

  const pedir = document.getElementById("pedir-carta");
  if (pedir && pedir instanceof HTMLButtonElement) pedir.disabled = false;

  const plantarse = document.getElementById("plantarse");
  if (plantarse && plantarse instanceof HTMLButtonElement)
    plantarse.disabled = false;

  const nueva = document.getElementById("nueva-partida");
  if (nueva && nueva instanceof HTMLButtonElement) {
    nueva.style.display = "none";
  }
};

document.addEventListener("DOMContentLoaded", () => {
  mostrarPuntuacion();
  mostrarCarta(0); // Mostrar carta boca abajo al iniciar

  const pedir = document.getElementById("pedir-carta");
  if (pedir && pedir instanceof HTMLButtonElement) {
    pedir.addEventListener("click", handlePedirCartaClick);
  }

  const plantarse = document.getElementById("plantarse");
  if (plantarse && plantarse instanceof HTMLButtonElement) {
    plantarse.addEventListener("click", handlePlantarseClick);
  }

  const nueva = document.getElementById("nueva-partida");
  if (nueva && nueva instanceof HTMLButtonElement) {
    nueva.addEventListener("click", handleNuevaPartidaClick);
  }
});
