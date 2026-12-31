# Critérios de aceite e testes

## Obrigatórios em toda atualização
- `npm test` deve terminar com código 0.
- `npm run build` deve terminar com código 0.
- Nenhum arquivo de workflow publicado pelo usuário deve ser sobrescrito sem autorização.
- Nenhum dado ou asset sem licença definida pode ser incluído.
- `CONTINUIDADE.md` deve indicar os itens realmente implementados e os testes executados.

## Testes funcionais por sistema

### Input
- Pressionar e soltar cada botão touch altera apenas a ação correspondente.
- `pointercancel`, troca de aba e perda de foco limpam ações pressionadas.
- Acelerador e freio não permanecem ativos depois de soltar o dedo.
- Joystick pode voltar ao centro e gerar valor zero.
- Direção do personagem pode mudar com movimento zero.

### Personagem
- Não atravessa paredes, edifícios ou veículos.
- Não afunda no terreno em rampa.
- Idle não desliza os pés de forma evidente.
- Walk/run acompanham velocidade real.
- A câmera não atravessa o modelo.
- Entrar/sair não deixa o personagem preso dentro do carro.

### Veículo
- Acelera progressivamente.
- Freia sem inverter para ré de modo instantâneo.
- Ré funciona apenas segundo regras de transmissão definidas.
- Esterçamento parado e em movimento é estável.
- As rodas giram e esterçam visualmente.
- O carro colide e não atravessa a malha de cenário.
- A câmera interior mostra o painel e a pista.
- O carro não perde estabilidade por `deltaTime` variável.

### Mundo
- Nenhuma emenda visível entre tiles vizinhos.
- Vias não apresentam buracos nas junções prioritárias.
- Edifícios têm fachada, janela/porta ou material/variação coerente.
- Colisores correspondem ao volume visual.
- Área sem dados é identificada; não existe borda abrupta falsa.

### GPS
- A rota respeita mão única e restrições conhecidas.
- Pontes e vias em níveis distintos não se conectam indevidamente.
- Fora da via é detectado sem inventar nome.
- Desvio gera recálculo de forma controlada.

### Performance
- Medir FPS, draw calls, triângulos e tempo de carregamento em celular e desktop.
- Não declarar meta atingida sem medição.
- Qualidade baixa mantém controles e gameplay funcionais.

## Relatório por atualização
Registrar: ambiente de teste, aparelho/navegador, `npm test`, `npm run build`, comportamento observado, falhas conhecidas, tamanho do ZIP e arquivos externos ainda necessários.
