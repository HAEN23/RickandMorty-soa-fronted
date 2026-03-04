"use client";

import { useState } from "react";
import { PokemonData } from "@/interfaces/pokemon";
import { fetchPokemonFromGateway } from "@/services/api";
import Spinner from "@/components/Spinner";
import ErrorAlert from "@/components/ErrorAlert";
import PokemonCard from "@/components/PokemonCard";

export default function Home() {
  const [searchInput, setSearchInput] = useState("");
  const [pokemon, setPokemon] = useState<PokemonData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchInput.trim()) return;

    setLoading(true);
    setError(null);
    setPokemon(null);

    try {
      // Llamamos al servicio, delegando la lógica de red
      const data = await fetchPokemonFromGateway(searchInput);
      setPokemon(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-md p-8">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Buscador SOA Pokémon
        </h1>

        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            placeholder="Ej. pikachu o 25"
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-black"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
          >
            Buscar
          </button>
        </form>

        {/* Renderizado condicional de los estados de UI */}
        {loading && <Spinner />}
        {error && <ErrorAlert message={error} />}
        {pokemon && !loading && !error && <PokemonCard pokemon={pokemon} />}
      </div>
    </main>
  );
}