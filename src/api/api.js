// Importamos la función para obtener menús desde la API
export async function obtenerMenus(url) {
    try {
        // Hacemos la petición a la API usando fetch
        const res = await fetch(url);

        // Verificamos si la respuesta es exitosa (status 200-299)
        if (!res.ok) {
            // Si hay error, lanzamos una excepción con el código de estado
            throw new Error(`No se han podido cargar los datos de la API (${res.status})`);
        }

        // Convertimos la respuesta a formato JSON
        const data = await res.json();
        
        // Retornamos solo el array de comidas (meals)
        return data.meals;
    } catch (error) {
        // Capturamos y mostramos cualquier error en la consola
        console.error('Error al obtener los menus:', error);
        
        // Relanzamos el error para que lo maneje el componente
        throw error;
    }
}