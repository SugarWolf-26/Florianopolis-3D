import type { GameMode, Vec3 } from './common';
import type { CharacterSnapshot } from './character';
import type { VehicleSnapshot } from './vehicle';
import type { RouteSnapshot } from './gps';
export interface HudSnapshot { mode: GameMode; player?: CharacterSnapshot; vehicle?: VehicleSnapshot; route?: RouteSnapshot; locationLabel: string; isOffRoad: boolean; worldTimeLabel?: string; weatherLabel?: string }
export interface NearbyInteraction { id: string; label: string; action: string; distanceMeters: number; position: Vec3 }
export interface UiPreferences { hudScale: number; minimapNorthFixed: boolean; steeringSensitivity: number; cameraSensitivity: number; reducedMotion: boolean }
