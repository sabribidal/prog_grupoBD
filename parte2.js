const API_URL = "https://thronesapi.com/api/v2/Characters";
module.exports = {
    agregarNuevoPersonaje,
    buscarPersonajePorId
};

async function agregarNuevoPersonaje() {
    try {

        console.log("Intentando agregar personaje...");

        const nuevoPersonaje = {
            firstName: "Sabrina",
            lastName: "Stark",
            fullName: "Sabrina Stark",
            title: "Queen of the North",
            family: "Stark",
            imageUrl: ""
        };

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(nuevoPersonaje)
        });

        console.log("Status POST:", response.status);

        const text = await response.text();

        if (text) {
            console.log("Respuesta:", JSON.parse(text));
        } else {
            console.log("La API no permite agregar personajes (POST)");
        }

    } catch (error) {
        console.log("Error al agregar personaje:", error);
    }
}

async function buscarPersonajePorId(id) {
    try {

        console.log("Buscando personaje con ID:", id);

        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error("No se encontró el personaje");
        }

        const data = await response.json();

        console.log("Personaje encontrado:");
        console.log(data);

        return data;

    } catch (error) {
        console.log("Error al buscar personaje:", error);
    }
}

module.exports = {
    agregarNuevoPersonaje,
    buscarPersonajePorId
};