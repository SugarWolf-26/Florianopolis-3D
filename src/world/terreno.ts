export type Superficie = 'asfalto' | 'calcada' | 'terra' | 'agua';
/** DADO FALSO, só para testar o motor. Será trocado pelo MDT. */
export const getHeight = (x: number, z: number): number =>
  12 * Math.sin(x / 140) * Math.cos(z / 170) + 12;
export const getSurface = (_x: number, _z: number): Superficie => 'terra';
