import { PokemonData } from "../interfaces/pokemon";

export const fetchPokemonFromGateway = async (nameOrId: string): Promise<PokemonData> => {
  const gatewayUrl = process.env.NEXT_PUBLIC_GATEWAY_URL || "http://localhost:3000/api/pokemon";
  
  const response = await fetch(`${gatewayUrl}/${nameOrId.toLowerCase()}`);

  if (!response.ok) {
    throw new Error("No pudimos encontrar ese Pokémon o el Gateway falló.");
  }

  return response.json();
};