# Arquitetura-alvo do Floripa 3D

## Objetivo
Evitar que o projeto volte a concentrar mapa, personagem, carro, câmera e interface em `src/core/main.ts`. O `main.ts` atual permanece como ponto de entrada do protótipo enquanto os sistemas são migrados gradualmente.

## Regra de dependência
- `core` coordena o ciclo do jogo, mas não implementa detalhes de veículos ou HUD.
- `contracts` define os tipos compartilhados.
- `world` publica consultas de terreno, vias, superfícies e blocos.
- `character` e `vehicle` usam os serviços de `input`, `physics`, `world` e `camera`.
- `ui` lê snapshots do estado e envia ações; não move diretamente o jogador nem altera corpos físicos.
- `gps` consome grafo e localização; não desenha diretamente a cena.
- `traffic` consome o grafo e os serviços de física.
- `workers` processam tarefas pesadas, sem manipular objetos Three.js diretamente.

## Ciclo recomendado por frame
1. Coletar input.
2. Atualizar estado da sessão.
3. Atualizar personagem/veículo em timestep fixo.
4. Executar passo de física.
5. Aplicar resultados de colisão e consultas de terreno.
6. Atualizar tráfego e interações.
7. Atualizar GPS e minimapa.
8. Atualizar câmeras.
9. Atualizar HUD a partir de snapshots.
10. Renderizar.

## Estrutura

```text
src/
  core/          bootstrap, game-loop, clock, session, events
  contracts/     tipos públicos de todos os módulos
  world/         terrain, roads, buildings, props, blocks, streaming
  character/     rig, animation, locomotion, controller, interaction
  vehicle/       specs, vehicle-controller, physics, wheels, damage, models
  camera/        camera-manager, on-foot, vehicle, collision, transitions
  input/         action-map, keyboard, touch, gamepad
  physics/       world, colliders, queries, contacts
  ui/            HUD, minimap, touch-controls, pause, settings, garage
  gps/           graph, search-index, pathfinder, navigation, worker
  traffic/       traffic-manager, vehicle-ai, signals, pedestrian-ai
  audio/         audio-manager, vehicle-audio, footsteps, ambience
  persistence/   save-store, migrations
  interactions/  proximity, enter-exit, POI, service stations
  quality/       quality-profile, metrics, adaptive-resolution
  workers/       osm-worker, pathfinding-worker, block-worker
```

## Interfaces e contratos
Os tipos de `src/contracts/` são contratos entre sistemas. Alterações nesses tipos devem ser refletidas nos módulos consumidores e em testes. Evitar que módulos importem diretamente detalhes internos de outro módulo.

## Renderização
Three.js cuida da renderização. A simulação de direção/física deve usar timestep fixo. A câmera e a UI consomem estado interpolado para não tremer entre passos de física.

## Dados
- Dados estáticos compactados ficam em `public/data/`.
- Fontes brutas reprocessáveis ficam em `pipeline/input/` ou armazenamento de desenvolvimento; nunca incluir credenciais.
- Manifestos sempre declaram CRS, origem, bbox, data, licença e versão do esquema.
- Nenhuma textura de satélite ou modelo externo entra sem prova de licença.

## Migração do protótipo atual
1. Preservar `src/core/main.ts` funcional durante a refatoração.
2. Extrair input e controles sem alterar a experiência visual na mesma mudança.
3. Extrair personagem e suas animações.
4. Extrair veículo e física.
5. Extrair câmera e HUD.
6. Extrair mundo, ruas e edifícios.
7. Remover funções antigas somente quando os testes e a versão nova passarem.

## Política de atualização
Uma atualização deve tocar o menor número de módulos possível, incluir testes e atualizar `CONTINUIDADE.md`. Alterações em contratos devem ser explicitadas. Não usar um arquivo novo para duplicar função já existente sem plano de migração.
