import type { Vec3 } from './common';
export type OnFootCameraMode = 'first-person' | 'third-person' | 'top-down';
export type VehicleCameraMode = 'interior' | 'exterior' | 'top-down';
export interface CameraSnapshot { mode: OnFootCameraMode | VehicleCameraMode; position: Vec3; target: Vec3; fov: number; isVehicleCamera: boolean }
export interface CameraTuning { followSmoothness: number; minDistance: number; maxDistance: number; collisionRadius: number; lookSensitivity: number }
