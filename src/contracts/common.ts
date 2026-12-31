export type GameMode = 'loading' | 'main-menu' | 'playing-on-foot' | 'playing-driving' | 'paused' | 'map-open' | 'garage' | 'settings' | 'photo-mode' | 'error';
export type DeviceClass = 'mobile' | 'desktop' | 'tablet' | 'unknown';
export interface Vec2 { x: number; y: number }
export interface Vec3 { x: number; y: number; z: number }
export interface WorldPosition { x: number; y: number; z: number }
export interface WorldHeading { radians: number }
export interface TimeStep { fixedDeltaSeconds: number; interpolationAlpha: number }
export interface Identified { id: string }
