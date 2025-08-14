import React from "react";
import { typeStyles } from "../utils/pokemonTypes";

/**
 * Tarjeta para mostrar un Pokémon.
 * @param {Object} props - Propiedades del Pokémon.
 */
export default function PokemonCard({ name, image, types }) {
    const mainType = types[0].type.name;
    const style = typeStyles[mainType] || { color: "#777", icon: "" };

    return (
        <div
            className="relative shadow-lg rounded-xl p-4 flex flex-col items-center hover:scale-105 transition-transform overflow-hidden"
            style={{ backgroundColor: style.color }}
        >
            {/* Fondo del ícono */}
            {style.icon && (
                <img
                    src={style.icon}
                    alt={mainType}
                    className="absolute opacity-10 w-32 h-32 -right-6 -top-6"
                />
            )}

            <img src={image} alt={name} className="w-24 h-24 z-10" />
            <h2 className="text-lg font-bold capitalize mt-2 text-white z-10">{name}</h2>

            <div className="flex gap-2 mt-1 z-10">
                {types.map((type) => (
                    <span
                        key={type.type.name}
                        className="px-2 py-1 text-xs rounded-full bg-white/30 text-white capitalize"
                    >
                        {type.type.name}
                    </span>
                ))}
            </div>
        </div>
    );
}
