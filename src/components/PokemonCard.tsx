import { PokemonData } from "../interfaces/pokemon";

interface PokemonCardProps {
  pokemon: PokemonData;
}

export default function PokemonCard({ pokemon }: PokemonCardProps) {
  return (
    <div className="flex flex-col items-center bg-gray-50 rounded-lg p-6 border border-gray-200 mt-6 shadow-sm">
      <img
        src={pokemon.image}
        alt={`Imagen de ${pokemon.name}`}
        className="w-48 h-48 object-contain drop-shadow-lg"
      />
      <h2 className="text-3xl font-bold capitalize mt-4 text-gray-800">
        {pokemon.name}
      </h2>
      <div className="flex gap-2 mt-4">
        {pokemon.types.map((type, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm font-semibold capitalize"
          >
            {type}
          </span>
        ))}
      </div>
    </div>
  );
}