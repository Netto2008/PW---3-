// import { useEffect, useState } from "react";
// import { getVeiculos } from "../services/VeiculoService";
// import type { Veiculo } from "../types/veiculo";
import { VeiculoCard } from "../components/veiculoCard";
import { useVeiculos } from "../hooks/useVeiculos"; 

export function VeiculosList() {
  const { veiculos, loading, error } = useVeiculos();
  // const [veiculos, setVeiculos] = useState<Veiculo[]>([]);
  // useEffect(() => {
  //   getVeiculos().then(setVeiculos);
  // }, []);

  if (loading){
 return <p>Carregando veículos...</p>
}
if (error){
  return <p>{error}</p>
}
  return (
    <div>
      <h1>Lista de Veículos</h1>

      {veiculos.map((veiculo) => (
        <div key={veiculo.id}>
          <h2>{veiculo.modelo}</h2>
          <p>{veiculo.descricao}</p>
          <strong>R$ {veiculo.valor}</strong>
        </div>
      ))}
    </div>
  );
}