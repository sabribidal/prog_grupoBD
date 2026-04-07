/* import fs from 'fs/promises'; */
const fs = require('fs/promises');
// debería estar al principio del archivo completo (lo pongo acá por las dudas)


//PARTE 3

async function persistirDatos(listaPersonajes) {
    try {
        const dataJson = JSON.stringify(listaPersonajes, null, 2);
        await fs.writeFile('personajes.json', dataJson);
        console.log("Datos guardados en personajes.json");
    } catch (error) {
        console.error("Error al guardar los datos:", error.message);
    }
}

module.exports = { persistirDatos };