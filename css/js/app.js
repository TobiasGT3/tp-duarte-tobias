const API_URL = "https://rickandmortyapi.com/api/character";

const contenedorPersonajes = document.getElementById("personajes");
const estadoTexto = document.getElementById("estado");
const buscador = document.getElementById("buscador");
const btnCargar = document.getElementById("btn-cargar");

let personajesActuales = [];

async function obtenerPersonajes(nombre = "") {
  estadoTexto.textContent = "Cargando personajes...";
  contenedorPersonajes.innerHTML = "";

  try {
    const url = nombre.trim()
      ? `${API_URL}?name=${encodeURIComponent(nombre.trim())}`
      : API_URL;

    const respuesta = await fetch(url);
    if (!respuesta.ok) {
      throw new Error("No se encontraron personajes");
    }

    const datos = await respuesta.json();
    personajesActuales = datos.results || [];
    renderizarPersonajes(personajesActuales);
    estadoTexto.textContent = `Mostrando ${personajesActuales.length} personajes`;
  } catch (error) {
    contenedorPersonajes.innerHTML = "";
    estadoTexto.textContent = "No hay resultados o hubo un error al consultar la API.";
  }
}

function renderizarPersonajes(lista) {
  contenedorPersonajes.innerHTML = "";

  lista.forEach((personaje) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";
    tarjeta.innerHTML = `
      <img src="${personaje.image}" alt="${personaje.name}" />
      <div class="tarjeta-cuerpo">
        <h2>${personaje.name}</h2>
        <p>Estado: ${personaje.status}</p>
        <p>Especie: ${personaje.species}</p>
      </div>
    `;
    contenedorPersonajes.appendChild(tarjeta);
  });
}

btnCargar.addEventListener("click", () => {
  obtenerPersonajes(buscador.value);
});

buscador.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    obtenerPersonajes(buscador.value);
  }
});

obtenerPersonajes();