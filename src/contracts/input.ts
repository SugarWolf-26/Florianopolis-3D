export type InputAction = 'move-forward' | 'move-backward' | 'move-left' | 'move-right' | 'run' | 'jump' | 'interact' | 'accelerate' | 'brake' | 'steer-left' | 'steer-right' | 'handbrake' | 'camera-next' | 'pause' | 'map' | 'look';
export interface ActionValue { value: number; pressed: boolean; held: boolean }
export type ActionFrame = Readonly<Record<InputAction, ActionValue>>;
export interface InputBinding { action: InputAction; device: 'keyboard' | 'touch' | 'gamepad'; control: string }
