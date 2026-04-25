import type { PokemonListItem } from '../types/pokemon';
import { PokemonCard } from './PokemonCard';

type Props = {
    pokemonList: PokemonListItem[];
    selectedPokemon: string | null;
    onSelectPokemon: (name: string) => void;
}

export const PokemonList = ({pokemonList, selectedPokemon, onSelectPokemon}:Props) => {
    return (
        <div>
            <h2>Lista de Pokémon</h2>
                {pokemonList.map((pokemon) => (
                    <PokemonCard 
                    key={pokemon.name}
                    name={pokemon.name}
                    isSelected={pokemon.name === selectedPokemon} 
                    onSelect={onSelectPokemon} />
                ))}
        </div>
    )
}