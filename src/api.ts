import { Personaje } from "./modelo";

const personajesUrl = "http://localhost:3000/personajes";

export const getPersonajes = async (): Promise<Personaje[]> => {
  const response = await fetch(personajesUrl);
  if (!response.ok) {
    throw new Error("Error al obtener los personajes");
  }
  return await response.json();
};

export const buscarPersonajesPorNombre = async (
  nombre: string
): Promise<Personaje[]> => {
  const url = `${personajesUrl}?nombre_like=${encodeURIComponent(nombre)}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Error al buscar personajes por nombre");
  }
  return await response.json();
};
