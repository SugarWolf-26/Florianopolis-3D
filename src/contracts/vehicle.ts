import type { Vec3 } from './common';
export type VehicleGear = 'P' | 'R' | 'N' | 'D';
export type VehicleMode = 'parked' | 'idle' | 'accelerating' | 'cruising' | 'braking' | 'reverse' | 'handbrake' | 'colliding' | 'disabled';
export interface VehicleInput { throttle: number; brake: number; steering: number; handbrake: boolean; interact: boolean }
export interface WheelSpec { id: string; localPosition: Vec3; radius: number; suspensionRestLength: number; steering: boolean; driven: boolean }
export interface VehicleSpec { id: string; displayName: string; massKg: number; maxSpeedKmh: number; acceleration: number; braking: number; steeringRate: number; wheelbase: number; trackWidth: number; wheels: WheelSpec[]; modelUrl: string; interiorCameraAnchor: string }
export interface VehicleSnapshot { id: string; position: Vec3; headingRadians: number; speedMps: number; speedKmh: number; gear: VehicleGear; mode: VehicleMode; throttle: number; brake: number; steering: number; damage: number }
