# Decisões do projeto

1. Projeto original; usar jogos de referência apenas para inspiração de gênero, qualidade e funcionalidades.
2. Three.js + TypeScript + Vite permanecem como base atual.
3. 1 unidade = 1 metro; Y para cima; X leste; -Z norte.
4. CRS de trabalho EPSG:31982 e origem atual definida em `src/core/config.json`.
5. Dados OSM sob ODbL-1.0 com atribuição visível.
6. MDT só será tratado como real quando fonte, licença, CRS e resolução forem confirmados.
7. Personagem final deverá ser um humanoide rigado, com mochila e animações; não usar primitivas como modelo final.
8. Primeiro veículo: Fiat Uno com exterior e interior detalhados, direção, rodas e suspensão.
9. HUD mobile: direção à esquerda; acelerador e freio/ré à direita ao dirigir.
10. Câmeras a pé: primeira pessoa, terceira pessoa e superior. No carro: interior, exterior e superior.
11. Preservar o workflow `publicar.yml` do usuário; este pacote não leva `.github/`.
12. Rapier, GPS avançado, tráfego e áudio serão adicionados em fases, com dependências e testes explícitos.
