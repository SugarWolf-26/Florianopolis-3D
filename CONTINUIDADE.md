# Continuidade — Floripa 3D

## Entrega deste pacote
- Preservado o protótipo Three.js anterior.
- Preservado `public/data/mapa.json` derivado do OSM.
- Incluído o XML original do OSM em `pipeline/input/map.osm.xml` para reprocessamento.
- Criada a especificação mestra detalhada de interface, gameplay, câmera, personagem, Uno, cidade, terreno, GPS, tráfego, áudio, persistência e performance.
- Criada arquitetura-alvo e roadmap de implementação.
- Criados contratos TypeScript para estado, personagem, veículo, mundo, câmera, input, UI e GPS.
- Criadas pastas/documentos para os módulos futuros e inventário de assets.
- O diretório `.github` foi omitido intencionalmente: preservar o `publicar.yml` atual do repositório.

## O que este ZIP NÃO faz ainda
- Não substitui o relevo fictício por MDT.
- Não refaz ainda a arte de ruas e fachadas.
- Não inclui modelos GLB finais do estudante e do Fiat Uno.
- Não inclui animações esqueléticas.
- Não instala Rapier nem implementa física completa.
- Não implementa o novo layout final de controles/HUD.
- Não implementa GPS roteável, tráfego NPC, pedestres ou áudio final.

## Estado do código
A cena executável atual continua sendo um protótipo. A partir desta base, migrar gradualmente o `src/core/main.ts` para os módulos da arquitetura; evitar substituir tudo de uma vez.

## Próximo passo recomendado
Fase 1 do roadmap: criar o sistema central de ações/input e reorganizar os controles mobile para que, dirigindo, direção fique à esquerda e acelerador/freio à direita; a pé, joystick à esquerda e ações contextuais à direita. Depois, começar a substituir os modelos provisórios por assets GLB licenciados/originais.

## Dados OSM presentes
- 355 vias dirigíveis filtradas pelo conversor atual.
- 243 edifícios em elementos `way`.
- 53 POIs derivados de elementos `way`.
- O conversor atual ainda precisa evoluir para interpretar multipolígonos e restrições de conversão por relations.

## Testes executados nesta preparação
- Inventário e inspeção dos arquivos do ZIP anterior.
- Validação do JSON do mapa e contagens.
- `npm test` não pôde ser executado neste ambiente porque as dependências não estavam instaladas; a tentativa de instalação expirou por limite de tempo/rede. O workflow GitHub Actions deve executar `npm test` e `npm run build` após o upload. Não declarar o build validado até ele ficar verde.
