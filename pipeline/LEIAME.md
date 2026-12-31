# Pipeline geográfico

Converter um extrato XML do OpenStreetMap para `public/data/mapa.json`:

```bash
python -m pip install pyproj
python pipeline/converter_osm.py caminho/para/map.osm.xml
```

O conversor reprojeta WGS84 para SIRGAS 2000 / UTM 22S (EPSG:31982), usa a origem definida em `src/core/config.json` e exporta vias destinadas a veículos, edifícios e alguns POIs. Calçadas, escadas e caminhos de pedestres ficam fora da camada de ruas dirigíveis.

Os dados derivados do OpenStreetMap são disponibilizados sob ODbL. Atribuição: © OpenStreetMap contributors — https://www.openstreetmap.org/copyright.

Alturas sem `height` ou `building:levels` recebem estimativa provisória de 6 m; isso não representa medição real. O terreno continua fictício até integrar um MDT licenciado.
