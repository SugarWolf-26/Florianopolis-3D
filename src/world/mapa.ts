export interface ViaOSM {
  id: number; name: string; class: string; points: [number, number][];
  oneway: boolean; lanes: number; width: number; bridge: boolean; tunnel: boolean;
  surface: string; maxspeed: string;
}
export interface EdificioOSM { id: number; name: string; height: number; points: [number, number][] }
export interface MapaOSM { schemaVersion: number; source: string; license: string; roads: ViaOSM[]; buildings: EdificioOSM[]; pois: {id:number;name:string;type:string;x:number;z:number}[] }

export async function carregarMapaOSM(): Promise<MapaOSM | null> {
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}data/mapa.json`);
    if (!response.ok) return null;
    return await response.json() as MapaOSM;
  } catch { return null; }
}
