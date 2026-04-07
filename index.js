const { obtenerTodos } = require("./parte1");

const {
    agregarNuevoPersonaje,
    buscarPersonajePorId
} = require("./parte2");

const { persistirDatos } = require("./parte3");

const {
    agregarPersonaje,
    agregar2PersonajesAlPrincipio,
    eliminarPrimerPersonaje
} = require("./parte4");

const {
    crearArchivoPersonajes,
    ordenarDecreciente
} = require("./parte5");


const personaje1 = {
    id: 99,
    firstName: "Nuevo",
    lastName: "Personaje",
    fullName: "Nuevo Personaje",
    title: "Test",
    family: "Test",
    image: "test.jpg",
    imageUrl: "test.jpg"
};

const personaje2 = {
    id: 100,
    firstName: "Primer",
    lastName: "Inicio",
    fullName: "Primer Inicio",
    title: "Test",
    family: "Test",
    image: "test.jpg",
    imageUrl: "test.jpg"
};

const personaje3 = {
    id: 101,
    firstName: "Segundo",
    lastName: "Inicio",
    fullName: "Segundo Inicio",
    title: "Test",
    family: "Test",
    image: "test.jpg",
    imageUrl: "test.jpg"
};


async function main() {

    const personajes = await obtenerTodos();

    await agregarNuevoPersonaje();

    await buscarPersonajePorId(1);

    await persistirDatos(personajes);

    // Parte 4
    await agregarPersonaje(personaje1);

    await agregar2PersonajesAlPrincipio(personaje2, personaje3);

    await eliminarPrimerPersonaje();

    // Parte 5
    await crearArchivoPersonajes();

    await ordenarDecreciente();
}

main();