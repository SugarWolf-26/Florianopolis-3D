import cfg from './config.json';
/** Mundo: 1 unidade = 1 m; X = leste, Y = cima, -Z = norte. */
export const utmParaMundo = (e: number, n: number) => ({ x: e - cfg.origem.e, z: cfg.origem.n - n });
export const indiceBloco = (x: number, z: number) => ({
  i: Math.floor(x / cfg.tamanhoBloco),
  j: Math.floor(z / cfg.tamanhoBloco),
});
