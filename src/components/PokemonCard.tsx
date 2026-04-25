import type { PokemonDetail } from "../types/pokemon";
import { useEffect, useState } from "react";

type Props = {
    name: string;
    isSelected: boolean;
    onSelect: (name: string) => void;
}

export const PokemonCard = ({name, isSelected, onSelect}: Props) => {

    const [details, setDetails] = useState<PokemonDetail | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                setLoading(true);
                const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
                if (!response.ok) throw new Error('No se pudo obtener el detalle');
                const data: PokemonDetail = await response.json();
                setDetails(data);
            } catch (error) {
                setError(error instanceof Error ? error.message : 'Error desconocido');
            } finally {
                setLoading(false);
            }
        };
        fetchDetails();
    }, [name]);

    if (loading) return <div className="p-4 border rounded animate-pulse bg-gray-100 h-32">Cargando...</div>

    if (error) return <div className="p-4 border border-red-200 text-red-500 text-xs">{error}</div>

    return (
        <div 
            onClick={() => onSelect(name)}
            className={`p-4 border-2 rounded-xl transition-all cursor-pointer ${
            isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:shadow-md'
            }`}
        >
        <img 
            src={details?.sprites.front_default || 'https://via.placeholder.com/150'} 
            alt={name} 
            className="w-24 h-24 mx-auto" 
        />
        <h3 className="text-center font-bold capitalize">{name}</h3>

        {isSelected && details && (
            <div className="mt-4 text-xs border-t pt-2">
            {details.stats.map(s => (
                <div key={s.stat.name} className="flex justify-between">
                <span className="text-gray-500">{s.stat.name}</span>
                <span className="font-bold">{s.base_stat}</span>
                </div>
            ))}
            </div>
        )}
        </div>
    )
}