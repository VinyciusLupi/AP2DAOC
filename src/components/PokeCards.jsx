import { useState } from "react";
import SearchBar from "./SearchBar.jsx";
import usePoke from "../hooks/usePoke.jsx";

export default function PokeCards() {
  const { pokemons, loading, error } = usePoke();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPokemons = pokemons.results
    ? pokemons.results.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    : [];

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Pokémons
      </h1>

      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      {loading && <p className="text-center text-gray-500">Carregando...</p>}
      {error && (
        <p className="text-center text-red-500">
          Ocorreu um erro ao carregar os pokémons.
        </p>
      )}

      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filteredPokemons.map((pokemon) => (
          <li
            key={pokemon.name}
            className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 text-center capitalize font-medium text-gray-700 hover:shadow-md hover:border-blue-300 transition-all cursor-pointer"
          >
            {pokemon.name}
          </li>
        ))}
      </ul>
    </div>
  );
}