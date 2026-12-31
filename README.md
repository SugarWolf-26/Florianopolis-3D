# Floripa 3D
Jogo original de direção no navegador, na Grande Florianópolis.

- Instalar e rodar (Node 22): `npm install && npm run dev`
- Testar: `npm test`
- Gerar dados: pipeline ainda não escrito (etapa 2).
- Publicar: GitHub → Settings → Pages → Source: "GitHub Actions". Cada envio à `main` publica.

Os blocos derivados do OpenStreetMap são publicados sob ODbL.

## Dados geográficos da primeira área

O projeto carrega `public/data/mapa.json`, gerado a partir de um extrato XML do OpenStreetMap. Para regenerar o arquivo com outro extrato:

```bash
python -m pip install pyproj
python pipeline/converter_osm.py map.osm.xml
```

Atribuição: © OpenStreetMap contributors — https://www.openstreetmap.org/copyright. Dados derivados sob ODbL-1.0. As alturas estimadas de edifícios e o relevo continuam provisórios; o terreno atual é fictício até a integração de um MDT.
