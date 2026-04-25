import './App.css'
import type { PokemonListItem } from './types/pokemon';
import { useEffect, useState } from 'react';
import { PokemonList } from './components/PokemonList';

function App() {
  
  const [pokemonList, setPokemonList] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedPokemon, setSelectedPokemon] = useState<string | null>(null);

  useEffect(() => {
    const fetchPokemonList = async () => {
      setLoading(true);
      try {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');
        const data = await response.json();
        setPokemonList(data.results);
      } catch (error) {
        setError(error instanceof Error ? error.message : 'Error desconocido');
      } finally {
        setLoading(false);
      }
    };

    fetchPokemonList();
  }, []);

  return (
    <div className="App">
      <h1>Pokédex</h1>
      {
        error && <p style={{color: 'red'}}>Error: {error}</p>
      }
      {
        loading && <p>Cargando...</p>
      }
      {
        pokemonList.length > 0 && 
        <PokemonList pokemonList={pokemonList} selectedPokemon={selectedPokemon} onSelectPokemon={setSelectedPokemon} />
      }
    </div>
  )
}

export default App
