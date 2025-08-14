import React, { useEffect, useState } from "react";
import { getPokemonList } from "../services/pokemonService";
import PokemonCard from "./PokemonCard";

export default function PokemonList({ pokemons, loading }) {
    if (loading) {
        return <p className="text-center text-white mt-10 text-2xl">Cargando Pokémon...</p>;
    }

    if (pokemons.length === 0) {
        return <p className="text-center text-white mt-10 text-2xl">No se encontraron Pokémon.</p>;
    }

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 p-6">
            {pokemons.map((pokemon) => (
                <PokemonCard
                    key={pokemon.id}
                    name={pokemon.name}
                    image={pokemon.sprites.front_default}
                    types={pokemon.types}
                />
            ))}
        </div>
    );
}