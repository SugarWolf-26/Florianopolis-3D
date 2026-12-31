export type Ponto = [x: number, y: number, z: number];
export interface No { id: number; x: number; y: number; z: number; sinalizado: boolean }
export interface Aresta {
  id: number; origem: number; destino: number; pontos: Ponto[];
  comprimento: number; /** km/h */ velocidade: number; faixas: number;
  mao: 'unica' | 'dupla'; nome: string; classe: string; ponte: boolean; tunel: boolean;
}
export interface Restricao { de: number; via: number; para: number }
export interface Grafo { nos: No[]; arestas: Aresta[]; proibidas: Restricao[] }
export interface ItemBusca {
  nome: string; apelidos: string[]; tipo: string; bairro: string;
  numero?: string; x: number; y: number; z: number; aresta: number;
}
export interface Manifest {
  versao: number; dataExtrato: string; creditos: string[];
  blocos: { i: number; j: number; arquivo: string; bytes: number }[];
}
