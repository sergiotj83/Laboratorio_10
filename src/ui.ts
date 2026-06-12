import { Personaje } from "./modelo";

const contenedor = document.getElementById("contenedor-personajes");

export const renderizarPersonajes = (personajes: Personaje[]): void => {
  if (!contenedor) {
    console.error("No se encontró el contenedor de personajes");
    return;
  }

  contenedor.innerHTML = ""; // Limpiar contenido anterior

  personajes.forEach((personaje) => {
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjeta");

    const imagen = document.createElement("img");
    imagen.src = `http://localhost:3000/${personaje.imagen}`;
    imagen.alt = personaje.nombre;

    const nombre = document.createElement("p");
    nombre.innerHTML = `<strong>Nombre:</strong> ${personaje.nombre}`;

    const especialidad = document.createElement("p");
    especialidad.innerHTML = `<strong>Especialidad:</strong> ${personaje.especialidad}`;

    const habilidades = document.createElement("p");
    habilidades.innerHTML = `<strong>Habilidades:</strong> ${personaje.habilidades.join(
      ", "
    )}`;

    tarjeta.appendChild(imagen);
    tarjeta.appendChild(nombre);
    tarjeta.appendChild(especialidad);
    tarjeta.appendChild(habilidades);

    contenedor.appendChild(tarjeta);
  });
};
