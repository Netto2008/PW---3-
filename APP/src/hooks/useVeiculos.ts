import { useEffect, useState } from "react";
import { getVeiculos } from "../services/VeiculoService";
import type { Veiculo } from "../types/veiculo";


export function useVeiculos(){
    const [veiculos, setVeiculos ] = useState<Veiculo[]>([]);
    const [loading, setLoading ] = useState(true);
    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        async function fetchData() {
            try {
                const data = await getVeiculos();
                setVeiculos(data);
            } catch (error) {
                setError('Erro ao carregar os veículos:${error instanceof Error ? error.message : "Erro desconhecido " }');

            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    return { veiculos, loading, error};

}
