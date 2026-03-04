import { CharacterData } from "../interfaces/character";

export const fetchCharacterFromAPI = async (nameOrId: string): Promise<CharacterData> => {
  const apiUrl = "https://rickandmortyapi.com/api/character";
  
  // Try to fetch by ID first if it's a number
  const isNumeric = /^\d+$/.test(nameOrId);
  let response;
  
  if (isNumeric) {
    // Fetch by ID
    response = await fetch(`${apiUrl}/${nameOrId}`);
  } else {
    // Fetch by name - need to use the filter endpoint
    response = await fetch(`${apiUrl}/?name=${encodeURIComponent(nameOrId)}`);
    
    if (!response.ok) {
      throw new Error("No pudimos encontrar ese personaje.");
    }
    
    const data = await response.json();
    
    // The API returns an object with a results array when searching by name
    if (data.results && data.results.length > 0) {
      return data.results[0]; // Return the first match
    } else {
      throw new Error("No se encontraron personajes con ese nombre.");
    }
  }

  if (!response.ok) {
    throw new Error("No pudimos encontrar ese personaje.");
  }

  return response.json();
};