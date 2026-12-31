# Dados do mapa

## OpenStreetMap
- Origem: extrato XML fornecido pelo usuário em 31/12/2026.
- Entrada: `pipeline/input/map.osm.xml`.
- Saída atual: `public/data/mapa.json`.
- Projeção métrica: EPSG:31982.
- Licença: ODbL-1.0.
- Atribuição na interface: `© OpenStreetMap contributors` com link para https://www.openstreetmap.org/copyright.

## Contagens do JSON atual
- 355 vias classificadas pelo conversor atual para tráfego de veículos.
- 243 edifícios representados em elementos OSM do tipo `way`.
- 53 POIs derivados de elementos `way`.

Essas contagens descrevem o extrato/conversor atual; não significam que a região esteja completa ou que todas as interseções, relações, calçadas e acessos já tenham sido processados.

## Terreno
O terreno do protótipo ainda usa uma função matemática fictícia. É obrigatório substituí-la por MDT licenciado antes de representar altitudes como reais.
