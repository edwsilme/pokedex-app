import React, { useState, useEffect } from "react";
import PokemonList from "./components/PokemonList";
import { getPokemonByGeneration } from "./services/pokemonService";

const generations = [1, 2, 3, 4, 5, 6, 7, 8, 9]; // Total de generaciones
const displayOptions = [50, 100, "Todos"];

export default function App() {
    const [pokemonList, setPokemonList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentGeneration, setCurrentGeneration] = useState(1);
    const [displayLimit, setDisplayLimit] = useState(50);

    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            const pokemons = await getPokemonByGeneration(currentGeneration);
            setPokemonList(pokemons);
            setLoading(false);
        }
        fetchData();
    }, [currentGeneration]); // Se ejecuta cada vez que 'currentGeneration' cambia

    const pokemonsToDisplay =
        displayLimit === "Todos" ? pokemonList : pokemonList.slice(0, displayLimit);

    return (
        <div className="bg-gray-900 min-h-screen w-full text-white p-4">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-center text-5xl font-bold text-yellow-400 py-6 tracking-wide">
                    Pokédex
                </h1>

                {/* Controles de Generación y Límite */}
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 my-6">
                    {/* Botones de Generación */}
                    <div className="flex flex-wrap justify-center gap-2">
                        {generations.map((gen) => (
                            <button
                                key={gen}
                                onClick={() => setCurrentGeneration(gen)}
                                className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${currentGeneration === gen
                                    ? 'bg-yellow-400 text-gray-900'
                                    : 'bg-gray-700 hover:bg-gray-600'
                                    }`}
                            >
                                Gen {gen}
                            </button>
                        ))}
                    </div>

                    {/* Botones de Límite de Visualización */}
                    <div className="flex gap-2">
                        {displayOptions.map((option) => (
                            <button
                                key={option}
                                onClick={() => setDisplayLimit(option)}
                                className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${displayLimit === option
                                    ? 'bg-blue-500 text-white'
                                    : 'bg-gray-700 hover:bg-gray-600'
                                    }`}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                </div>

                <PokemonList pokemons={pokemonsToDisplay} loading={loading} />
            </div>
        </div>
    );
}

