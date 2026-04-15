import type { Veiculo } from "../types/veiculo";

const API_URL = "/veiculos";

export async function getVeiculos(): Promise<Veiculo[]> {
  try {
    console.log("Buscando veículos de:", API_URL);
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    console.log("Veículos recebidos:", data);
    return data;
  } catch (error) {
    console.error("Erro ao buscar veículos:", error);
    return [];
  }
}
