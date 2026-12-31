import type { Vec3 } from './common';
export interface RoadGraphNode { id: string; position: Vec3; signalized: boolean; level: number }
export interface RoadGraphEdge { id: string; from: string; to: string; points: Vec3[]; lengthMeters: number; speedKmh: number; oneWay: boolean; roadName: string; roadClass: string; allowedTurnsOut: string[] }
export interface NavigationInstruction { type: 'continue' | 'left' | 'right' | 'u-turn' | 'arrive'; streetName: string; distanceMeters: number }
export interface RouteSnapshot { destinationName: string; distanceRemainingMeters: number; etaSeconds: number; nextInstruction: NavigationInstruction | null; edgeIds: string[]; offRoute: boolean }
