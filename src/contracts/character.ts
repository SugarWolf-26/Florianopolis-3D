import type { Vec3 } from './common';
export type CharacterLocomotion = 'idle' | 'walk' | 'run' | 'turn' | 'jump' | 'fall' | 'entering-vehicle' | 'exiting-vehicle' | 'driving' | 'interacting';
export interface CharacterInput { moveX: number; moveY: number; run: boolean; jump: boolean; interact: boolean }
export interface CharacterSnapshot { position: Vec3; headingRadians: number; speed: number; locomotion: CharacterLocomotion; grounded: boolean; inVehicleId: string | null }
export interface CharacterTuning { walkSpeed: number; runSpeed: number; acceleration: number; turnRate: number; capsuleRadius: number; capsuleHeight: number }
