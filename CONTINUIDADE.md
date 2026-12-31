# Continuidade — Floripa 3D

## Estado desta atualização
- O workflow `.github/workflows/publicar.yml` existente deve ser preservado.
- Adicionado `pipeline/converter_osm.py`, que converte XML OSM para `public/data/mapa.json` em EPSG:31982 relativo à origem do projeto.
- Adicionado `src/world/mapa.ts` para carregar o JSON.
- `src/core/main.ts` agora desenha vias dirigíveis e edifícios do OSM e enquadra a área carregada.
- O terreno continua explicitamente fictício; ainda falta o MDT licenciado.
- O conversor exporta vias destinadas a veículos, edifícios e POIs. Calçadas, escadas e caminhos não são tratados como vias de tráfego.

## Dados do extrato usado
- 355 vias destinadas a veículos após filtragem de tags `highway`.
- 243 edifícios em elementos `way`.
- 53 POIs derivados de elementos `way`.
- Extrato original: bbox lon -48.548 a -48.532, lat -27.587 a -27.573.

## Regenerar
`python -m pip install pyproj && python pipeline/converter_osm.py map.osm.xml`

## Próximas etapas
1. Validar visualmente a escala, orientação e enquadramento no navegador.
2. Tratar relações OSM, restrições de conversão e conectividade de cruzamentos para o grafo de GPS.
3. Integrar MDT real com licença confirmada e substituir `getHeight` fictício.
4. Melhorar geometrias de ruas (curvas, junções, calçadas) e bases de edifícios em terreno inclinado.

## Licença e atribuição
Dados derivados do OpenStreetMap: ODbL-1.0. Exibir `© OpenStreetMap contributors` e link para https://www.openstreetmap.org/copyright.
