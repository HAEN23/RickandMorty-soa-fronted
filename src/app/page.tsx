"use client";

import { useState } from "react";
import { CharacterData } from "@/interfaces/character";
import { fetchCharacterFromAPI } from "@/services/api";
import Spinner from "@/components/Spinner";
import ErrorAlert from "@/components/ErrorAlert";
import CharacterCard from "@/components/CharacterCard.";

export default function Home() {
  const [searchInput, setSearchInput] = useState("");
  const [character, setCharacter] = useState<CharacterData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchInput.trim()) return;

    setLoading(true);
    setError(null);
    setCharacter(null);

    try {
      const data = await fetchCharacterFromAPI(searchInput);
      setCharacter(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-900 to-purple-900 flex flex-col items-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-md p-8">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          🛸 Rick and Morty Buscador
        </h1>

        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            placeholder="Ej. Rick o ID (1-826)"
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500 text-black"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:bg-green-300 transition-colors"
          >
            Buscar
          </button>
        </form>

        {loading && <Spinner />}
        {error && <ErrorAlert message={error} />}
        {character && !loading && !error && <CharacterCard character={character} />}
      </div>
    </main>
  );
}