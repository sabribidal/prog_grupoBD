const fs = require('fs').promises;

const agregarPersonaje = async (personaje) => {

    try {

        const datos = await fs.readFile('./personajes.json', 'utf-8');
        const personajes = JSON.parse(datos);

        personajes.push(personaje);

        await fs.writeFile(
            './personajes.json',
            JSON.stringify(personajes, null, 2)
        );

        console.log("Personaje agregado al final");

    } catch (error) {

        console.log("Error:", error);
    }
};

const agregar2PersonajesAlPrincipio = async (p1, p2) => {

    try {

        const datos = await fs.readFile('./personajes.json', 'utf-8');
        const personajes = JSON.parse(datos);

        personajes.unshift(p1, p2);

        await fs.writeFile(
            './personajes.json',
            JSON.stringify(personajes, null, 2)
        );

        console.log("Personajes agregados al inicio");

    } catch (error) {

        console.log("Error:", error);
    }
};

const eliminarPrimerPersonaje = async () => {

    try {

        const datos = await fs.readFile('./personajes.json', 'utf-8');
        const personajes = JSON.parse(datos);

        const eliminado = personajes.shift();

        console.log("Personaje eliminado:");
        console.log(eliminado);

        await fs.writeFile(
            './personajes.json',
            JSON.stringify(personajes, null, 2)
        );

    } catch (error) {

        console.log("Error:", error);
    }
};

module.exports = {
    agregarPersonaje,
    agregar2PersonajesAlPrincipio,
    eliminarPrimerPersonaje
};