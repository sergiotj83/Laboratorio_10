import { getPersonajes, buscarPersonajesPorNombre } from "./api";
import { renderizarPersonajes } from "./ui";

const inputNombre = document.getElementById("input-nombre") as HTMLInputElement;
const formFiltro = document.getElementById("form-filtro");
const mensajeFiltro = document.getElementById("mensaje-filtro");

const inicializar = async () => {
  try {
    const personajes = await getPersonajes();
    renderizarPersonajes(personajes);
  } catch (error) {
    console.error("Error al cargar personajes:", error);
  }
};

const manejarFiltro = async () => {
  const nombre = inputNombre.value.trim();

  try {
    if (nombre === "") {
      if (mensajeFiltro) {
        mensajeFiltro.textContent = "";
      }
      const personajes = await getPersonajes();
      renderizarPersonajes(personajes);
    } else {
      if (mensajeFiltro) {
        mensajeFiltro.textContent = `Personajes que contengan la palabra ${nombre} en su nombre`;
      }
      const personajesFiltrados = await buscarPersonajesPorNombre(nombre);
      renderizarPersonajes(personajesFiltrados);
    }
  } catch (error) {
    console.error("Error al filtrar personajes:", error);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  inicializar();

  if (formFiltro) {
    formFiltro.addEventListener("submit", (event) => {
      event.preventDefault();
      manejarFiltro();
    });
  }
});
