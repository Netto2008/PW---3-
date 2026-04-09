import { useEffect, useState } from "react";
import { getVeiculos } from "../services/VeiculoService";
import type { Veiculo } from "../types/veiculo";
import { VeiculoCard } from "../components/veiculoCard";
import { ListaVazia } from "../components/ListaVazia";

export function VeiculosList() {
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);

  useEffect(() => {
    getVeiculos().then(setVeiculos);
  }, []);

  return (
    <div>
      <h1>Lista de Veículos</h1>

      {veiculos.length === 0 ? (
        <ListaVazia />
      ) : (
        veiculos.map((veiculo) => (
          <VeiculoCard key={veiculo.id} veiculo={veiculo} />
        ))
      )}
    </div>
  );
}