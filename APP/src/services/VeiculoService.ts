import type { Veiculo } from "../types/veiculo";

const API_URL = "https://scaling-chainsaw-r469gjpgqgpp2wqj7-3000.app.github.dev/veiculos";

export async function getVeiculos(): Promise<Veiculo[]> {
  const response = await fetch(API_URL);
  return response.json();
}
