import type { Vec3 } from './common';
export type RoadClass = 'motorway' | 'trunk' | 'primary' | 'secondary' | 'tertiary' | 'residential' | 'service' | 'living_street' | 'other';
export type SurfaceKind = 'asphalt' | 'sidewalk' | 'grass' | 'soil' | 'water' | 'unknown';
export interface RoadSegment { id: string; name: string; roadClass: RoadClass; points: Vec3[]; widthMeters: number; oneWay: boolean; lanes: number; bridge: boolean; tunnel: boolean; layer: number }
export interface BuildingFeature { id: string; name: string; footprint: Vec3[]; heightMeters: number; heightIsEstimated: boolean; buildingType: string; levels?: number }
export interface WorldBlockManifest { id: string; minX: number; maxX: number; minZ: number; maxZ: number; terrainUrl?: string; vectorDataUrl?: string; lod: 0 | 1 | 2; sourceDate: string; schemaVersion: number }
export interface SurfaceSample { heightMeters: number; surface: SurfaceKind; normal: Vec3; isRealElevation: boolean }
