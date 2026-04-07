const fs = require('fs/promises');

async function crearArchivoPersonajes() {

    try {

        const data = await fs.readFile('personajes.json', 'utf-8');

        const personajes = JSON.parse(data);

        const pers = personajes.map(({ id, fullName }) => ({
            id,
            fullName
        }));

        const nuevaLista = JSON.stringify(pers, null, 2);

        await fs.writeFile('nuevosPersonajes.json', nuevaLista);

        console.log("Archivo nuevosPersonajes.json creado");

    } catch (err) {

        console.log('Error al leer archivo:', err);
    }
}

async function ordenarDecreciente() {

    try {

        const data = await fs.readFile('nuevosPersonajes.json', 'utf-8');

        const personajes = JSON.parse(data);

        const ordenados = personajes.sort((a, b) =>
            b.fullName.localeCompare(a.fullName)
        );

        console.log("Personajes ordenados:");
        console.log(ordenados);

    } catch (err) {

        console.log('Error al leer archivo:', err);
    }
}

module.exports = {
    crearArchivoPersonajes,
    ordenarDecreciente
};