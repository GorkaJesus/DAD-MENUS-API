export async function obtenerMenus(url) {
    try {
        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error('Error al cargar los datos');
        }

        const datos = await respuesta.json();
       
        if (!datos.meals) {
            throw new Error('No hay platos en esta categoria');
        }
        
        return datos.meals;
        
    } catch (error) {
        throw error;
    }
}