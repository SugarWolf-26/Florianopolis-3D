# Roadmap de implementação

Este roadmap define a ordem recomendada. É uma fila de trabalho, não uma promessa de que todos os recursos já estão implementados.

| Fase | Entrega | Dependências | Critério de saída |
|---|---|---|---|
| 0 | Base mestre, contratos, dados e estrutura | ZIP atual + OSM já recebido | Build/testes continuam funcionando; especificação e módulos documentados |
| 1 | Input e HUD mobile reorganizados | Fase 0 | Direção esquerda; acelerador/freio direita; pointercancel seguro |
| 2 | Personagem 3D rigado e animações | Modelo GLB e clips | Idle/walk/run/turn; virar parado; colisão básica |
| 3 | Fiat Uno detalhado e condução | Modelo GLB, física Rapier | Interior/exterior, rodas, suspensão, acelerador/freio/ré |
| 4 | Câmeras e entrada/saída | Character + vehicle | 3 câmeras a pé e 3 no carro; transições sem clipping |
| 5 | Cidade visual | OSM + kit de assets | Asfalto, faixas, calçadas, fachadas, lojas, props |
| 6 | MDT e streaming | GeoTIFF licenciado | Relevo real, blocos contíguos, sem emendas |
| 7 | GPS e busca | Grafo OSM e restrições | Rota A*, minimapa, manobras e recálculo |
| 8 | Tráfego e semáforos | Grafo e física | NPCs seguindo regras de via |
| 9 | Mundo vivo | Assets/áudio/licenças | Pedestres, ambiente, dia/noite e clima |
| 10 | Sistemas adicionais | Base estável | Combustível, dano, oficina, missões e salvamento |
| 11 | Otimização e polimento | Medição em aparelhos | Metas de performance medidas e testes de regressão |

## Prioridade imediata
1. Separar o sistema de input do código monolítico.
2. Refazer o layout touch de condução e caminhada.
3. Introduzir um estado de jogo único para controlar HUD/câmera/input.
4. Preparar o personagem para animações skinned.
5. Preparar o Uno para malha GLB e física real.
6. Só então elevar a densidade visual das fachadas e ruas, garantindo que o celular continue performando.

## Regra de bloqueio
Não começar tráfego pesado, economia, multiplayer ou milhares de objetos antes de validar personagem, carro, mapa e desempenho no celular real.
