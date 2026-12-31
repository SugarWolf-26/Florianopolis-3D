# Floripa 3D

Jogo original de exploração urbana e direção ambientado na Grande Florianópolis.

## Estado atual
Este pacote é a **base mestre de arquitetura e especificação**. Ele preserva o protótipo funcional atual e os dados OSM já convertidos, adiciona contratos tipados e organiza os sistemas para a evolução modular. Ele **não significa que a renovação visual, animações, física Rapier, GPS ou tráfego já estejam concluídos**.

## Executar localmente
Requer Node.js 22 ou compatível:

```bash
npm install
npm run dev
```

Verificação:

```bash
npm test
npm run build
```

## Documentos obrigatórios
- `docs/ESPECIFICACAO-MESTRE.md` — visão completa de interface, gameplay, mundo e sistemas.
- `docs/ARQUITETURA.md` — separação dos módulos e fluxo de dependências.
- `docs/ROADMAP.md` — ordem de implementação.
- `docs/CRITERIOS-DE-ACEITE.md` — como provar que cada etapa funciona.
- `docs/ASSETS-E-LICENCAS.md` — assets faltantes e regras de licença.
- `CONTINUIDADE.md` — estado real e próximo passo.

## Dados geográficos
- Fonte: OpenStreetMap.
- CRS: EPSG:31982.
- JSON pronto para o protótipo: `public/data/mapa.json`.
- XML original recebido: `pipeline/input/map.osm.xml`.
- Gerar novamente: `python -m pip install pyproj && python pipeline/converter_osm.py pipeline/input/map.osm.xml --output public/data/mapa.json`.
- Atribuição obrigatória: © OpenStreetMap contributors — https://www.openstreetmap.org/copyright.
- Dados derivados são disponibilizados sob ODbL-1.0.

## GitHub Pages
O ZIP foi preparado para o workflow atual que extrai o ZIP e copia o conteúdo de `floripa-3d/` para a raiz. A pasta `.github/` foi intencionalmente omitida para **não sobrescrever o `publicar.yml` já configurado no seu repositório**.

## Limitações atuais
O terreno ainda é provisório; o protótipo ainda usa modelos simplificados para personagem e veículo; não há ainda animação esquelética completa, física de veículo baseada em Rapier, GPS roteável ou tráfego. Consulte o roadmap antes de considerar qualquer sistema concluído.
