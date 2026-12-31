# Pipeline geográfico

1. Entrada OSM: `pipeline/input/map.osm.xml`.
2. Conversor atual: `pipeline/converter_osm.py`.
3. Saída consumida pelo jogo: `public/data/mapa.json`.
4. Manifesto: `public/data/manifest.json`.

Comando de regeneração:

```bash
python -m pip install pyproj
python pipeline/converter_osm.py pipeline/input/map.osm.xml --output public/data/mapa.json
```

O conversor atual é inicial. Próximas melhorias: relações multipolygon, restrições de conversão, grafo viário, classificação mais fina de vias, validação geométrica e processamento em worker/fora do navegador. Não substituir dados por aproximações sem marcar a origem.
