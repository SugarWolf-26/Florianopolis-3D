import { expect, test } from 'vitest';
import cfg from '../src/core/config.json';
import { indiceBloco, utmParaMundo } from '../src/core/coords';

test('origem em (0,0) e norte é -Z', () => {
  expect(utmParaMundo(cfg.origem.e, cfg.origem.n)).toEqual({ x: 0, z: 0 });
  expect(utmParaMundo(cfg.origem.e, cfg.origem.n + 10).z).toBeCloseTo(-10);
});
test('índice de bloco com valores negativos', () => {
  expect(indiceBloco(-1, 256)).toEqual({ i: -1, j: 1 });
});
