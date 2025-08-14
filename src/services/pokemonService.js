const API_URL = "https://pokeapi.co/api/v2/";
const API_URLU = "https://pokeapi.co/api/v2/pokemon";

/**
 * Obtiene la lista de Pokémon desde la PokéAPI.
 * @param {number} limit - Cantidad de Pokémon a obtener.
 * @param {number} offset - Desde qué posición empezar.
 * @returns {Promise<Object[]>} Lista de Pokémon.
 */
export async function getPokemonList(limit = 1000, offset = 0) {
    try {
        const response = await fetch(`${API_URLU}?limit=${limit}&offset=${offset}`);
        if (!response.ok) {
            throw new Error(`Error al obtener los Pokémon: ${response.status}`);
        }
        const data = await response.json();
        const detailedPokemon = await Promise.all(
            data.results.map(async (pokemon) => {
                const res = await fetch(pokemon.url);
                return await res.json();
            })
        );

        return detailedPokemon;
    } catch (error) {
        console.error(error);
        return [];
    }
}

/**
 * Obtiene todos los Pokémon de una generación específica.
 * @param {number} generationId - El número de la generación (1, 2, 3, etc.).
 * @returns {Promise<Object[]>} Lista de Pokémon detallados de esa generación.
 */
export async function getPokemonByGeneration(generationId = 1) {
    try {
        const response = await fetch(`${API_URL}/generation/${generationId}`);
        if (!response.ok) {
            throw new Error(`Error al obtener la generación: ${response.status}`);
        }
        const data = await response.json();
        const pokemonSpecies = data.pokemon_species.sort((a, b) => {
            const idA = parseInt(a.url.split('/').slice(-2, -1)[0]);
            const idB = parseInt(b.url.split('/').slice(-2, -1)[0]);
            return idA - idB;
        });

        const detailedPokemonPromises = pokemonSpecies.map(async (species) => {
            try {
                const res = await fetch(`${API_URL}/pokemon/${species.name}`);
                if (!res.ok) {
                    console.error(`No se pudo obtener ${species.name}: ${res.status}`);
                    return null;
                }
                return await res.json();
            } catch (error) {
                console.error(`Error procesando ${species.name}:`, error);
                return null;
            }
        });

        const detailedPokemonList = await Promise.all(detailedPokemonPromises);
        const validPokemon = detailedPokemonList.filter(pokemon => pokemon !== null);

        return validPokemon;

    } catch (error) {
        console.error("Error crítico al obtener la generación:", error);
        return [];
    }
}
