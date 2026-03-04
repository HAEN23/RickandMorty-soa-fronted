import { CharacterData } from "../interfaces/character";

interface CharacterCardProps {
  character: CharacterData;
}

export default function CharacterCard({ character }: CharacterCardProps) {
  return (
    <div className="flex flex-col items-center bg-gray-50 rounded-lg p-6 border border-gray-200 mt-6 shadow-sm">
      <img
        src={character.image}
        alt={`Imagen de ${character.name}`}
        className="w-48 h-48 object-cover rounded-full drop-shadow-lg"
      />
      <h2 className="text-3xl font-bold mt-4 text-gray-800">
        {character.name}
      </h2>
      <div className="flex flex-col gap-2 mt-4 w-full">
        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">Estado:</span>
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
            character.status === 'Alive' ? 'bg-green-200 text-green-800' :
            character.status === 'Dead' ? 'bg-red-200 text-red-800' :
            'bg-gray-200 text-gray-800'
          }`}>
            {character.status}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">Especie:</span>
          <span className="text-gray-700">{character.species}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">Género:</span>
          <span className="text-gray-700">{character.gender}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">Origen:</span>
          <span className="text-gray-700 text-right">{character.origin.name}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">Ubicación:</span>
          <span className="text-gray-700 text-right">{character.location.name}</span>
        </div>
        {character.type && (
          <div className="flex justify-between">
            <span className="font-semibold text-gray-600">Tipo:</span>
            <span className="text-gray-700">{character.type}</span>
          </div>
        )}
      </div>
    </div>
  );
}