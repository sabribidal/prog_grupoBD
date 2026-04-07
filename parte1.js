// TP UNO - API THRONES - Parte 1 (Emy) 1.A

const url = "https://thronesapi.com/api/v2/Characters";

async function obtenerTodos() {

    try {
        const response = await fetch(url);

        if (!response.ok) {
            console.log("Error en la respuesta");
        }

        const personajes = await response.json();

        console.log("Cantidad de personajes:", personajes.length);
        console.log(personajes);

        return personajes;
    } catch (error) {
        console.log("Error al obtener los datos:", error);
    }
}

module.exports = { obtenerTodos };