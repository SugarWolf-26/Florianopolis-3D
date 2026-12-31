# FLORIPA 3D — ESPECIFICAÇÃO MESTRA DO JOGO

**Versão do documento:** 1.0 — 31/12/2026  
**Projeto:** Floripa 3D  
**Plataforma principal:** navegador, Android e computador  
**Motor visual:** Three.js / WebGL2  
**Linguagem:** TypeScript  
**Dados cartográficos iniciais:** OpenStreetMap (ODbL-1.0)  
**Estado:** especificação-alvo; os itens ainda não implementados estão identificados no roadmap.

---

## 0. Visão e regra principal

Floripa 3D será um jogo 3D de exploração urbana e direção ambientado na Grande Florianópolis. O jogador poderá caminhar, entrar em veículos, dirigir por ruas baseadas na malha geográfica real, explorar bairros, usar GPS, encontrar pontos de interesse e interagir com o ambiente.

A experiência de referência é a de um simulador urbano mobile de mundo aberto com visual 3D estilizado e detalhado. As imagens e vídeos enviados pelo usuário definem o **patamar visual e funcional desejado**, não material para copiar. O projeto terá modelos, texturas, interface, nomes internos, código e composição visual próprios.

### Princípios inegociáveis

1. **Não usar primitivos como resultado artístico final.** Caixas, cilindros e esferas podem ser usados em protótipos técnicos ou colisores invisíveis, nunca para representar o personagem, o carro ou prédios finais.
2. **Geografia verdadeira, claramente identificada.** Dados reais do OSM e MDT devem ser separados de conteúdo estimado, provisório ou fictício. Nenhum relevo artificial poderá ser apresentado como relevo real.
3. **Jogo primeiro, não apenas visualizador.** O usuário precisa poder caminhar, dirigir, trocar câmeras e testar ruas e construções em primeira mão.
4. **Interface projetada para celular desde o início.** Os controles não podem ser apenas botões de teclado encolhidos para uma tela touch.
5. **Módulos independentes.** Personagem, veículos, câmera, interface, mapa, GPS, tráfego e áudio não devem ficar todos dentro de `main.ts`.
6. **Desempenho escalável.** A quantidade de detalhes, sombras, tráfego e distância de visão deve depender da capacidade do aparelho.
7. **Sem cópia de outro jogo.** É permitido buscar inspiração no gênero e nas funções gerais, mas não copiar modelos, texturas, marca visual, interface exata, mapas proprietários ou código.
8. **Licenças documentadas.** Cada dado, modelo, textura, fonte e áudio de terceiros precisa ter origem, licença e atribuição registradas.

## 1. Escopo geográfico e mundo

### 1.1 Área inicial

A primeira área jogável é o setor urbano de Florianópolis próximo ao Centro, Agronômica, Beira-Mar Norte e ruas conectadas ao extrato OSM já recebido. A expansão posterior deverá conectar Trindade, Santa Mônica, Itacorubi e outras áreas, e depois avançar para São José, Palhoça e Biguaçu.

O recorte OSM atual tem aproximadamente 1,7 km por 1,6 km no retângulo geográfico baixado. O alcance útil do mapa deve ser medido pelos dados efetivamente presentes, não presumido como cobertura contínua de toda a cidade.

### 1.2 Sistema de coordenadas

- Sistema geográfico de origem: WGS84 para entrada OSM.
- Projeção métrica de trabalho: SIRGAS 2000 / UTM 22S, EPSG:31982.
- Origem atual de mundo: E=741822.77, N=6945042.64, próxima de latitude -27.597 e longitude -48.550.
- 1 unidade Three.js = 1 metro.
- X positivo = leste; Y positivo = altitude; Z negativo = norte.
- Blocos planejados: 256 × 256 m.
- Amostragem-alvo inicial do MDT: 2 m, condicionada à resolução e qualidade da fonte licenciada.

### 1.3 Continuidade e limites do mundo

- O jogador nunca deve enxergar uma borda abrupta do terreno, um plano infinito vazio ou um corte vertical no limite dos dados.
- O sistema deve carregar blocos adjacentes antes que o jogador chegue à borda do bloco atual.
- Quando uma área ainda não possuir dados reais, mostrar uma transição temporária coerente e identificada como área em construção, ou limitar a exploração com uma borda diegética discreta. Não fingir que a área é cartografada.
- O carregamento deve ocorrer por proximidade e prioridade: bloco atual, blocos à frente, laterais e depois os atrás.
- A troca de LOD deve evitar saltos de geometria, diferença de altitude e rachaduras entre blocos.

## 2. Fluxo principal do jogo

### 2.1 Inicialização

1. Abrir a página em tela cheia, sem rolagem do navegador.
2. Mostrar tela de carregamento com progresso real de inicialização dos dados e recursos.
3. Validar WebGL2, resolução, memória aproximada e suporte a toque.
4. Carregar configurações, manifesto de dados, bloco inicial e assets necessários.
5. Mostrar créditos/atribuições quando os dados forem carregados.
6. Entrar no mundo no ponto inicial definido pelo projeto ou no último local salvo.

### 2.2 Ciclo de jogo

- O jogador aparece a pé perto de um ponto seguro.
- Pode caminhar ou correr, observar o cenário e aproximar-se de um veículo.
- Ao ficar próximo de um veículo utilizável, aparece uma ação contextual “Entrar”.
- Ao entrar, o controle muda para direção, câmeras e HUD do veículo.
- Ao sair, o personagem aparece ao lado da porta, sem ficar dentro da carroceria ou sobre o asfalto em local inseguro.
- O jogador pode alternar entre exploração livre, mapa/GPS, menus, garagem e atividades futuras.
- Pausar suspende a simulação de gameplay, mas permite abrir configurações.

### 2.3 Estados globais

`loading`, `main-menu`, `playing-on-foot`, `playing-driving`, `paused`, `map-open`, `garage`, `settings`, `photo-mode`, `error`.

A mudança de estado deve ser centralizada no gerenciador de sessão. A interface, os controles ativos, a câmera e o HUD observam o estado em vez de criar regras independentes e conflitantes.

## 3. Interface — especificação detalhada

A interface deve ter linguagem visual original. Direção proposta: painéis grafite/azul-marinho translúcidos, texto claro, ícones simples e um acento luminoso verde-lima ou ciano. O contraste deve permanecer legível sobre cenários claros e escuros. Não replicar exatamente o desenho dos botões, ícones, minimapa ou distribuição de qualquer jogo de referência.

### 3.1 Regras gerais de layout

- A experiência de jogo ocupa toda a área útil da tela.
- Em celular, respeitar recortes, barra de status, navegação do sistema e áreas seguras.
- A interface deve funcionar em paisagem como orientação principal de gameplay; se o aparelho estiver em retrato, exibir uma orientação recomendada ou um layout adaptado sem esconder controles essenciais.
- Botões touch com área recomendada de pelo menos 48 × 48 CSS px; controles de condução devem ser maiores.
- Nenhum botão essencial pode ficar sobre o minimapa, instrução de GPS, velocímetro ou outro controle.
- Textos de status curtos; informação detalhada fica em painéis que podem ser abertos.
- A interface deve ocultar-se parcialmente em modo foto e reaparecer com toque.
- Animações de HUD devem ser curtas e não bloquear ações.

### 3.2 Barra superior do mundo

Elementos possíveis, da esquerda para a direita:
- Relógio do mundo e indicador de clima, quando esses sistemas existirem.
- Indicador de estado de conexão/dados locais, apenas quando relevante.
- Botão de centralizar câmera ou voltar ao enquadramento padrão.
- Botão de alternar câmera.
- Botão de mapa/foto, se ativado.
- Botão de relatar problema visual para o modo de desenvolvimento.
- Botão de pausa.

Os botões devem usar ícones próprios ou de biblioteca compatível, com rótulos acessíveis. Funções ainda não implementadas não devem aparecer como se estivessem funcionando.

### 3.3 Minimapa

- Posição padrão: canto superior esquerdo.
- Formato circular ou quadrado arredondado, com tamanho ajustável.
- Mostrar ruas próximas, posição do jogador, seta de direção e norte.
- Quando em rota, desenhar caminho, próxima manobra e destino.
- Quando fora da via, exibir estado “Fora da via” e não inventar um nome de rua.
- Permitir alternar norte fixo e mapa giratório.
- Toque abre mapa ampliado.
- Orientação e posição devem vir do mundo/GPS do jogo, não de uma animação decorativa.
- Elementos de mapa devem ter simplificação própria para leitura em escala pequena.

### 3.4 Cartão de navegação

Quando houver rota ativa, mostrar:
- Ícone da próxima manobra.
- Nome da rua/avenida seguinte.
- Distância até a manobra.
- Distância restante até o destino.
- Tempo estimado calculado pela simulação do jogo.
- Botão para cancelar/fechar a rota.

A instrução deve atualizar em função da posição real do veículo/personagem e do grafo viário. Não pode apresentar instruções de GPS falsas quando o módulo estiver desligado.

### 3.5 HUD a pé

- Minimapa no alto.
- Localização ou nome da via, quando conhecido.
- Joystick virtual à esquerda, preferencialmente no quadrante inferior esquerdo.
- Botão de câmera e interação em posição acessível sem cobrir o joystick.
- No lado direito: correr e, opcionalmente, pular quando o mundo tiver obstáculos que justifiquem isso.
- Botão “Entrar” contextual aparece próximo ao veículo elegível, sem ficar permanentemente visível.
- Indicador discreto de interação ou mensagem curta.
- Não mostrar velocímetro de carro quando o jogador está a pé.

### 3.6 HUD dirigindo

- Minimapa no alto à esquerda.
- Cartão de navegação na parte superior central quando houver rota.
- Ações gerais no alto à direita: câmera, recenter/olhar, pausa e funções adicionais que realmente existam.
- Velocímetro em posição inferior esquerda: km/h, marcha ou posição do câmbio, limite da via quando disponível.
- Indicadores de combustível, dano e estado do motor podem ser adicionados após os sistemas serem implementados.
- Indicador de localização/rua e aviso de contramão.
- Acelerador e freio/ré no lado direito.
- Direção à esquerda.
- Botão de sair do veículo aparece à direita, em área diferente dos pedais e com confirmação contextual se o carro estiver em movimento.

### 3.7 Controles touch dirigindo — regra obrigatória

A disposição não deve repetir o protótipo anterior, que colocou todos os botões direcionais do lado direito.

**Lado esquerdo:**
- Direção para esquerda e direita por joystick horizontal ou dois botões grandes.
- A direção deve ter resposta proporcional/analógica se o usuário arrastar um joystick.
- Se usar botões, o tempo pressionado controla a intensidade de esterçamento, com retorno gradual ao centro.

**Lado direito:**
- Acelerador grande e vertical, com resposta gradual enquanto pressionado.
- Freio/ré separado do acelerador.
- Freio de mão opcional em botão menor, não confundido com freio normal.
- Botão de câmera e sair do veículo fora da área dos pedais.

**Comportamento:**
- Acelerador e freio são controles de pressão contínua (`pointerdown`/`pointerup`), não simples cliques.
- Soltar o botão encerra o comando imediatamente.
- `pointercancel`, perda de foco e troca de aba devem limpar todos os estados de toque.
- Não aceitar acelerador e freio simultâneos como aceleração e frenagem impossíveis; o veículo deve priorizar o freio ou tratar a combinação de forma definida.
- Ré só entra quando a velocidade estiver próxima de zero e o freio/reverso for acionado conforme a transmissão definida.
- Os controles devem manter posição estável; não mover os pedais de lugar entre câmeras.

### 3.8 Controles touch a pé

- Joystick no lado esquerdo para direção e intensidade do movimento.
- Arrastar o lado direito da tela controla a rotação da câmera, com sensibilidade configurável.
- Botão de correr no lado direito inferior.
- Botão de pular apenas quando aplicável.
- Botão de interação contextual para porta, veículo, ponto de interesse ou objeto interativo.
- A personagem deve poder girar no próprio eixo quando o joystick indicar direção, mesmo sem avançar.
- A câmera não deve girar o corpo automaticamente de maneira imprevisível.

### 3.9 Teclado e controle físico

- A pé: WASD ou setas para movimento; Shift para correr; Espaço para pular quando habilitado; E para interagir/entrar/sair; C para próxima câmera; Esc para pausa.
- Dirigindo: W/seta cima acelera; S/seta baixo freia e habilita ré segundo a velocidade; A/D ou setas esterçam; Espaço freio de mão; E sair/entrar; C câmera; Esc pausa.
- Mapeamento remapeável em configurações futuras.
- Gamepad deve ser suportado quando reconhecido, usando eixos analógicos para direção e movimento e gatilhos para acelerar/frear.

### 3.10 Tela de pausa

Opções:
- Continuar.
- Reiniciar no último ponto seguro.
- Mapa.
- Garagem/veículos, quando habilitado.
- Configurações.
- Qualidade gráfica.
- Créditos e licenças.
- Voltar ao menu inicial.

Pausa deve parar física, tráfego, animações de gameplay e relógio de missão, mas não interromper a renderização de menus.

### 3.11 Configurações

- Qualidade: automática, baixa, média, alta.
- Escala de resolução.
- Som geral, música, ambiente e efeitos.
- Sensibilidade do joystick, câmera e direção.
- Inversão horizontal da câmera.
- Norte fixo/giratório no minimapa.
- Vibração, se o dispositivo suportar.
- Redução de movimento de interface.
- Tamanho da interface.
- Idioma: português brasileiro como padrão.

### 3.12 Garagem e seleção de veículos

- Cartões com nome do veículo, categoria, imagem 3D, características e estado.
- Rotação de exibição do veículo.
- Detalhes de desempenho: velocidade, aceleração, aderência, massa e tração, sem prometer dados reais se forem valores de jogo.
- Seleção do Fiat Uno como primeiro veículo.
- Futuras categorias: hatch, sedã, esportivo, utilitário, moto, táxi e ônibus, mediante assets e implementação.

### 3.13 Mapa ampliado e busca

- Mapa 2D com ruas, nomes, posição, orientação e destino.
- Busca sem distinção de maiúsculas, acentos ou erros simples de digitação.
- Categorias de POI: posto, mercado, restaurante, estacionamento, hospital, escola, universidade, praça e outros itens com dados válidos.
- Seleção de origem/destino por busca ou toque.
- Rota detalhada e botão para iniciar/cancelar.
- A busca deve identificar quando não há dados suficientes, sem inventar endereço ou ponto.

### 3.14 Acessibilidade e legibilidade

- Contraste mínimo adequado entre texto e fundo.
- Não transmitir aviso apenas por cor: usar ícone/texto.
- Alvos touch grandes e espaçados.
- Configurar sensibilidade e escala.
- Opção de reduzir vibração/animação.
- HUD não pode depender de detalhes minúsculos.

## 4. Personagem jogável

### 4.1 Identidade visual

Personagem humanoide estilizado de estudante universitário/jovem adulto, com proporções humanas coerentes, rosto, cabelo, roupa em camadas, mochila, calça e tênis. Deve parecer um personagem 3D completo, não um conjunto de formas geométricas soltas.

Direção artística:
- Estilizado e semi-realista, compatível com mobile.
- Silhueta legível a distância.
- Roupa com dobras e materiais diferentes.
- Mochila com alças visíveis e volume correto.
- Mãos e pés definidos.
- Rosto simplificado, mas com olhos, nariz e boca coerentes quando a câmera estiver próxima.
- Rig esquelético humano, preferencialmente glTF 2.0 com skinning.

### 4.2 Animações necessárias

- Idle: postura natural, pequenas mudanças de peso e respiração.
- Walk: ciclo de caminhada com contato dos pés no chão.
- Jog/run: corrida mais rápida com braços e mochila reagindo.
- Start/stop: transição suave entre parado e movimento.
- Turn-in-place: virar para esquerda/direita sem andar.
- Look/aim: virar cabeça e tronco para a direção da câmera/interação, se houver rig.
- Jump/land: opcional, somente se a mecânica de pulo for mantida.
- Enter-vehicle: aproximar-se, abrir/atravessar a porta e sentar; pode começar com animação simplificada sincronizada.
- Exit-vehicle: descer e posicionar-se ao lado da porta.
- Sit/drive: pose de condução ao ocupar o assento.
- Interact: animação curta para objetos/pontos de interesse.

Usar AnimationMixer/ações com fade entre estados. Evitar troca instantânea de pose. A velocidade do ciclo deve acompanhar a velocidade real de deslocamento.

### 4.3 Locomoção e controle

- Movimento relativo à câmera na terceira pessoa quando configurado.
- A direção de movimento vem do joystick/teclas.
- Personagem gira para a direção pretendida, inclusive parado.
- Aceleração/desaceleração de movimento suave.
- Colisão com prédios, muros, carros, postes e limites físicos.
- Gravidade e alinhamento ao terreno.
- Prevenção de atravessar a calçada/parede sem interação.
- Corrida com stamina opcional futura, não necessária na primeira etapa.
- Posicionamento de pés próximo ao chão em rampas e calçadas inclinadas.

### 4.4 Interação e proximidade

- Detectar veículos próximos e exibíveis.
- Mostrar “Entrar” apenas se porta e posição permitirem.
- Não permitir entrada se o carro estiver muito longe, em movimento ou bloqueado.
- Ao sair, testar um ponto livre ao lado da porta; se bloqueado, procurar ponto próximo seguro.
- Interações futuras com portas, lojas, postos, bancos, caixas eletrônicos, mobiliário e pontos turísticos.

## 5. Veículos e condução

### 5.1 Primeiro veículo: Fiat Uno

O primeiro veículo deve representar um hatch compacto inspirado no Fiat Uno, com modelo 3D externo e interior coerente. Não usar apenas dois blocos retangulares.

Detalhes externos obrigatórios:
- Silhueta característica de hatch compacto e proporções corretas.
- Capô, teto, laterais, portas, porta-malas e para-choques com superfícies modeladas.
- Para-brisa, vidros laterais e traseiro.
- Faróis, lanternas, grade, retrovisores e maçanetas.
- Rodas, pneus, calotas/rodas e eixos.
- Placas genéricas fictícias, sem reproduzir placa real.
- Materiais diferentes para pintura, vidro, borracha, metal e plástico.
- Sombras e reflexos limitados ao perfil de desempenho.

Interior obrigatório:
- Painel, volante, bancos, portas, retrovisor interno e vidro.
- Câmera interna posicionada no ponto do motorista.
- Volante acompanha esterçamento.
- Painel mostra velocidade e marcha/estado do veículo.
- Vidros não podem esconder totalmente a visão externa.
- O interior não deve ser uma câmera dentro de uma caixa fechada.

### 5.2 Câmeras

**A pé:**
1. Primeira pessoa: posição na altura dos olhos, sem mostrar corpo de maneira incorreta; câmera não atravessa paredes.
2. Terceira pessoa: atrás e acima do personagem, acompanha com suavização e desvia de obstáculos.
3. Superior: câmera elevada, orientada pelo norte ou pela direção do personagem conforme configuração.

**No veículo:**
1. Interior: posição do motorista, painel e volante visíveis; perspectiva correta e sem clipping.
2. Exterior: perseguição atrás do veículo, com distância/altura ajustáveis e colisão da câmera.
3. Superior: vista elevada do carro e ruas próximas.

O gerenciador de câmera deve guardar o último modo escolhido por contexto. A troca não pode mover o veículo, alterar a direção nem reiniciar a física.

### 5.3 Física e dirigibilidade

- Corpo rígido com massa e dimensões coerentes.
- Física com Rapier 3D quando integrado.
- Suspensão por raycast em cada roda ou método equivalente estável.
- Rodas dianteiras esterçam; traseiras acompanham a rotação física.
- Rodas giram visualmente de acordo com velocidade.
- Aceleração progressiva e curva de torque configurável.
- Freio, ré, freio de mão e desaceleração natural separados.
- Aderência lateral e longitudinal diferenciadas.
- Transferência de peso simplificada em aceleração, frenagem e curvas.
- Centro de massa configurável para evitar tombamento artificial.
- Suspensão reage ao relevo e pequenas irregularidades.
- Colisão com meio-fio, poste, parede, veículo e obstáculos.
- Veículo não atravessa terreno, prédios ou blocos.
- Comportamento em ladeira, subida e descida.
- Limite de velocidade por classe de veículo e ajuste de gameplay.
- Física com timestep fixo; renderização independente do framerate.

### 5.4 Estados de veículo

`parked`, `idle`, `accelerating`, `cruising`, `braking`, `reverse`, `handbrake`, `colliding`, `disabled`.

### 5.5 HUD de condução

- Velocidade em km/h.
- Marcha: P/R/N/D ou modo equivalente.
- Indicador de acelerador e freio, se útil.
- Combustível quando implementado.
- Dano do veículo quando implementado.
- Limite de velocidade quando disponível.
- Aviso de contramão.
- Nome da rua e navegação.

### 5.6 Outros veículos futuros

A arquitetura deve aceitar novos veículos via dados de configuração, sem reescrever o controlador: hatch, sedã, esportivo, SUV, picape, motocicleta, táxi, ônibus e veículos de serviço. Cada um tem massa, potência, torque, dimensões, raio de roda, tração, suspensão, freio, transmissão, câmeras e modelo próprios.

### 5.7 Dano, combustível e manutenção — fases posteriores

- Dano visual/funcional por colisão, com limites e reparo.
- Combustível consumido conforme distância e aceleração, quando o sistema for ativado.
- Postos com pontos de abastecimento e interface.
- Oficina/garagem para reparar e configurar.
- Nenhum desses indicadores aparece no HUD enquanto não houver implementação real.

## 6. Câmeras e observação

- Câmera com interpolação suave, sem atraso excessivo.
- Evitar atravessar prédios, árvores, carros, postes e muros.
- Ajustar distância quando obstáculo entrar entre câmera e alvo.
- Permitir girar a câmera com gesto no lado direito da tela e mouse no computador.
- Zoom limitado para não entrar no modelo nem se afastar excessivamente.
- Câmera superior com leitura clara do veículo e cruzamentos.
- Primeira pessoa a pé e câmera interna do carro devem respeitar posição de olhos/assento.
- Ao trocar personagem/veículo, câmera muda de alvo sem salto brusco.

## 7. Mapa 3D e ambiente

### 7.1 Ruas e asfalto

- Geometria contínua baseada na linha central OSM e largura estimada por classe/faixas.
- Curvas suavizadas sem deslocar a rua para outra quadra.
- Junções construídas como malha própria: sem buracos, sobreposição exagerada ou pontas triangulares.
- Asfalto com textura PBR/tiling controlado, variação sutil e decalques.
- Faixas de rolamento, linhas de bordo, faixas de pedestre, setas e marcações de parada.
- Calçadas elevadas com meio-fio, rampas de acessibilidade e rebaixos.
- Cruzamentos, rotatórias, ilhas e canteiros.
- Pontes e túneis respeitam `bridge`, `tunnel` e `layer`; altitude não é inferida apenas do MDT.
- OSM não contém necessariamente largura, faixa ou geometria completa: estimativas devem ser marcadas como estimadas e ajustáveis.

### 7.2 Edifícios

Não mostrar prédios como blocos lisos cinzentos.

Cada edifício deve ter:
- Footprint OSM correto e encaixe no terreno.
- Altura derivada de `height` ou `building:levels` quando disponível; senão, estimativa documentada.
- Fachadas com paleta variada e materiais por tipo de edifício.
- Variação de janelas, portas, sacadas, varandas, telhados, platibandas e volumes.
- Fachadas comerciais no nível térreo quando o uso/tags justificarem.
- Placas e vitrines genéricas, sem logotipos protegidos ou nomes inventados como dado factual.
- Texturas por atlas ou materiais compartilhados para otimização.
- LOD para distância; fachadas detalhadas apenas perto do jogador.
- Colisores simplificados separados da malha renderizada.
- Base adaptada à inclinação real do terreno.

### 7.3 Comércio, serviços e POIs

- Postos, mercados, restaurantes, farmácias, oficinas, escolas, universidades, praças, parques e pontos turísticos quando os dados suportarem.
- Nomes e categorias apenas se estiverem em fonte válida.
- Fachadas genéricas estilizadas se o modelo individual não estiver disponível.
- Pontos de entrada e áreas de estacionamento quando mapeados ou adicionados manualmente e identificados.

### 7.4 Vegetação e mobiliário urbano

- Árvores variadas em forma, copa, altura e espécie visual aproximada.
- Grama, canteiros e arbustos em áreas compatíveis.
- Postes, luminárias, placas, semáforos, bancos, lixeiras, pontos de ônibus, cercas e muros.
- Instancing para objetos repetidos.
- Não posicionar árvores ou postes no meio da faixa de rodagem.

### 7.5 Água e costa

- Representar a orla e corpos d'água com plano/malha de água, material próprio, transparência controlada e linha costeira baseada em dados.
- Beira-Mar Norte e aterros/reconfigurações devem ser conferidos com dados atuais/licenciados antes de afirmar que o contorno é exato.
- Não usar textura de satélite sem licença de uso no jogo.

### 7.6 Iluminação e atmosfera

- Ciclo dia/noite gradual.
- Sol e céu com cor/posição coerentes.
- Luzes de postes e edifícios durante a noite, limitadas por distância.
- Sombras de qualidade escalável.
- Névoa atmosférica sutil para esconder LOD, sem encobrir a cidade inteira.
- Materiais devem manter legibilidade em diferentes horários.

## 8. Terreno e dados geográficos

### 8.1 MDT

- Substituir a função senoidal fictícia `getHeight` por provedor de terreno baseado em MDT.
- Preservar origem/projeção EPSG:31982.
- Ler GeoTIFF/COG/VRT ou formato intermediário definido pelo pipeline.
- Gerar blocos com altura, normais e metadados.
- Resolver bordas compartilhadas entre blocos com amostras comuns.
- Suportar buracos/nodata com tratamento explícito.
- Não misturar MDS (superfície) com MDT (terreno) sem indicar a diferença.
- Testar pontos de elevação de controle.

### 8.2 OSM

O extrato atual já está incluído no projeto em `pipeline/input/map.osm.xml`; o produto convertido está em `public/data/mapa.json`.

O pipeline futuro deve:
- Ler nodes, ways e relations.
- Transformar coordenadas para EPSG:31982 e origem local.
- Preservar ids OSM, nomes, classes, one-way, faixas, superfície, pontes, túneis e camadas.
- Tratar multipolígonos de edifício e relações de restrição de conversão.
- Gerar vias, footprints, POIs, grafo e índice de busca.
- Validar geometrias inválidas, pontos ausentes, anéis, duplicatas e coordenadas fora do recorte.
- Registrar data do extrato, bbox, versão do esquema, licença e contagens.
- Mostrar atribuição `© OpenStreetMap contributors` e link `https://www.openstreetmap.org/copyright`.

### 8.3 Blocos e LOD

- Blocos de 256 m, com possibilidade de alterar tamanho por perfil.
- LOD 0: edifícios e vias próximos, detalhes e mobiliário.
- LOD 1: fachadas simplificadas, menos props e geometria reduzida.
- LOD 2: silhuetas de edifícios e estradas principais.
- Culling por distância e frustum.
- Carregar/descarregar com fila e limite de trabalho por frame.
- Reutilizar geometria/material e instanciar objetos repetidos.
- Nenhum bloco pode descarregar enquanto contiver jogador, veículo ou câmera ativa.

## 9. GPS, busca e navegação

### 9.1 Grafo viário

- Nós representam conexões e interseções.
- Arestas dirigidas representam sentidos permitidos.
- Cada aresta guarda polilinha 3D, comprimento, classe, nome, limite, faixas, one-way, ponte/túnel e custo estimado.
- Restrições OSM `no_*` e `only_*` devem ser aplicadas às conversões.
- Pontes e vias em níveis diferentes não devem ser conectadas só por cruzamento em 2D.

### 9.2 Rota

- Algoritmo A* em Web Worker.
- Custo principal por tempo estimado; penalidades podem considerar classe, curvas e restrições.
- Origem considera posição e sentido do jogador.
- Destino pode ser POI, nome de via, busca ou toque no mapa.
- Rota visível no minimapa e mapa ampliado; linha 3D opcional sobre as vias.
- Próxima manobra, rua, distância restante e tempo estimado.
- Recalcular quando desvio for superior a 25 m por mais de 2 s, ou ao seguir sentido proibido.
- Cancelar, substituir destino e recalcular sem congelar a simulação.
- Testar rotas entre pontos conhecidos e trajetos com restrição de conversão.

### 9.3 Busca

- Busca sem acentos, case-insensitive e com normalização de espaços.
- Índice por nome, aliases, tipo, bairro, endereço, POI e posição.
- Mostrar sugestões sem inventar dados ausentes.
- Resultado selecionado centraliza o mapa e oferece “Traçar rota”.
- Busca local funciona offline com os dados carregados.

## 10. Tráfego e pedestres NPC

### 10.1 Veículos NPC

- Seguem grafo viário, sentido único, faixas e semáforos.
- Mantêm distância de segurança.
- Reduzem velocidade em curvas e aproximações de cruzamento.
- Reagem a veículo do jogador, obstáculo e bloqueio.
- Usam pool de instâncias ao redor do jogador.
- Quantidade de tráfego configurável por qualidade do aparelho.
- Não aparecer/desaparecer a poucos metros da câmera.
- Rotas não podem levar NPC a atravessar prédios ou subir calçadas sem justificativa.

### 10.2 Semáforos e regras

- Semáforos têm fase e temporização configuráveis.
- NPC respeita vermelho, amarelo e prioridade definida.
- O jogador recebe sinal visual/sonoro quando necessário, sem interface excessiva.
- Cruzamentos sem dados completos usam regra conservadora documentada.

### 10.3 Pedestres NPC — fase posterior

- Caminham por passeios conectados.
- Evitam colisões e travessias em locais não permitidos.
- Podem aguardar em pontos de ônibus, cruzar em faixa e interagir com POIs futuramente.
- Reduzir densidade por performance.

## 11. Áudio

- Motor do veículo por faixas de rotação/carga.
- Marcha, aceleração, freio, pneus e colisões.
- Passos diferentes em asfalto, calçada, grama e terra.
- Ambiente urbano, vento, água e aves em áreas adequadas.
- Buzina e sinais de trânsito, se implementados.
- Volume independente para geral, ambiente, veículo e interface.
- Áudio deve carregar sob demanda e ter origem/licença documentada.
- Não usar áudio de jogo de referência.

## 12. Salvar e persistência

- Configurações do usuário.
- Último ponto seguro e orientação.
- Veículo selecionado e estado básico.
- Preferências de câmera e controles.
- Destino/GPS opcional.
- Evolução/missões apenas quando esses sistemas forem implementados.
- Usar armazenamento local com versão do esquema e migração de dados.
- Não salvar tokens, dados pessoais ou informações desnecessárias.

## 13. Performance e qualidade

Metas iniciais propostas, não resultados medidos:
- Celular: alvo de 30 FPS ou mais em qualidade baixa/média.
- Desktop: alvo de 60 FPS ou mais em qualidade alta.
- Triângulos visíveis aproximados: até 300 mil em celular e até 1 milhão em desktop, ajustáveis após profiling.
- Draw calls: meta inicial até 200 em celular e 500 em desktop, com redução desejável.
- Download inicial: meta até 15 MB em celular e 25 MB em desktop antes dos blocos adicionais.

Técnicas:
- Instancing e batching.
- Texturas comprimidas quando suportado.
- Mipmaps e atlas de materiais.
- LOD e culling.
- Sombras seletivas.
- Resolução dinâmica.
- Worker para parsing e pathfinding.
- Carregamento progressivo.
- Painel de debug com FPS, draw calls, triângulos, memória estimada, blocos e tráfego.
- Perfil automático para aparelhos fracos.

## 14. Segurança técnica, qualidade e testes

- Validar dados externos antes de criar geometria.
- Limitar dimensões e quantidade de vertices por arquivo/bloco.
- Não executar conteúdo recebido do mapa como código.
- Tratar ausência de dados e falhas de carregamento com mensagens claras.
- Não esconder erros de build/teste.
- Usar testes unitários para coordenadas, projeção, classificação de vias, contratos de dados, grafo, rota, controles e estados.
- Testes de integração para entrar/sair do carro, troca de câmera, colisões e carregamento de bloco.
- Testes mobile por orientação, tamanho de viewport, toque contínuo, `pointercancel` e perda de foco.
- Teste de regressão visual com capturas de tela quando possível.
- Build de produção obrigatório antes de publicar.

## 15. Estrutura de módulos pretendida

- `src/core`: inicialização, loop, relógio, estado global, eventos e configuração.
- `src/contracts`: tipos e contratos entre sistemas.
- `src/world`: terreno, blocos, ruas, junções, edifícios, calçadas, água, vegetação e props.
- `src/character`: rig, animação, controle, locomoção e interação do personagem.
- `src/vehicle`: especificações, física, suspensão, rodas, direção, dano, transmissão e modelos.
- `src/camera`: modos, transições, colisão e controle de câmera.
- `src/input`: teclado, touch, gamepad e mapeamento de ações.
- `src/physics`: mundo físico, colisores e consultas.
- `src/ui`: HUD, minimapa, controle touch, navegação, pausa, garagem e configurações.
- `src/gps`: grafo, indexação, busca, A*, orientação e recálculo.
- `src/traffic`: veículos NPC, semáforos e pedestres.
- `src/audio`: motor, passos, ambiente e mixer.
- `src/persistence`: salvamento e migração.
- `src/interactions`: sistema de proximidade, portas, postos e POIs.
- `src/quality`: perfis de qualidade e telemetria local de desempenho.
- `src/workers`: parsing, geração de índice e pathfinding.
- `pipeline`: conversão e validação de dados geográficos.

O `main.ts` atual é um protótipo de integração e deve ser migrado progressivamente para esses módulos. Não reescrever tudo em um único arquivo novamente.

## 16. Ativos 3D e formatos

- Formato preferencial: glTF 2.0 / `.glb`.
- Materiais PBR com nomes consistentes.
- Unidades em metros e eixo Y para cima no runtime.
- Aplicar transformações e pivôs corretos antes de exportar.
- Personagem: malha skinned, rig humano e animações nomeadas (`Idle`, `Walk`, `Run`, `Turn`, `EnterVehicle`, `ExitVehicle`, `Drive`).
- Uno: modelo exterior, interior separado quando necessário, pivô no centro físico e rodas com pivôs individuais.
- Cenário: módulos reutilizáveis de fachadas, árvores, postes, placas e mobiliário.
- Colisores simplificados separados de meshes detalhadas.
- LODs e materiais compartilhados.
- `public/assets/manifest.json` registra nome, origem, autor, licença, atribuição, versão, tamanho e uso.
- Não incluir modelos extraídos de jogos de terceiros, vídeos, capturas ou conteúdos sem licença de redistribuição.

## 17. Roadmap de implementação

### Fase 0 — Base mestre e contratos
- Especificação, estrutura de pastas, tipos, manifesto de ativos, dados OSM e critérios de aceite.
- Manter publicação atual.

### Fase 1 — Interface e input mobile
- Novo sistema de input por ações.
- Layout touch separado para a pé e veículo.
- Lado esquerdo direção; lado direito acelerador e freio.
- Teclado e controle físico compatíveis.

### Fase 2 — Personagem real
- Modelo skinned e rig.
- Idle, walk, run, turn-in-place e interação.
- Câmeras a pé.
- Entrar/sair com posicionamento correto.

### Fase 3 — Fiat Uno e condução
- Modelo detalhado e interior.
- Suspensão, rodas, direção, freio, ré e colisões.
- Câmeras exterior, interior e superior.
- HUD de veículo e painel interno.

### Fase 4 — Cidade visual
- Asfalto, faixas, cruzamentos, calçadas e meio-fio.
- Edifícios com fachadas, janelas, portas, telhados e lojas.
- Árvores, postes, placas, semáforos e mobiliário.
- LOD e instancing.

### Fase 5 — Terreno e streaming
- MDT licenciado, bloco de 256 m, LOD e transições.
- Costa, pontes, túneis e continuidade.

### Fase 6 — GPS e mapa
- Grafo, busca, A*, minimapa, rota, manobras e recálculo.

### Fase 7 — Tráfego e mundo vivo
- NPCs dirigindo, semáforos, pedestres e densidade escalável.

### Fase 8 — Sistemas de jogo adicionais
- Combustível, postos, dano, oficina, garagem avançada, missões, economia e atividades.

### Fase 9 — Polimento e lançamento
- Áudio, clima, ciclo dia/noite, salvamento, acessibilidade, profiling e testes em celulares reais.

## 18. Critérios de aceite gerais

Uma fase só está concluída quando seus itens foram implementados, testados e descritos em `CONTINUIDADE.md`. A existência de uma interface desenhada não significa que a função está conectada.

O jogo final deve permitir:
- Entrar e sair do mundo sem erro.
- Caminhar e virar parado.
- Entrar e sair do Uno de forma coerente.
- Dirigir com controles touch no arranjo especificado.
- Usar as seis câmeras.
- Ver edifícios com fachadas e detalhes, não blocos cinza.
- Ver asfalto, marcações, calçadas e cruzamentos.
- Explorar blocos contíguos sem cair no vazio.
- Usar minimapa e GPS baseados em dados reais, quando habilitados.
- Distinguir claramente dados reais, estimativas e conteúdo provisório.
- Rodar em celular e desktop conforme perfis de qualidade.

---

# ANEXO A — CHECKLIST DETALHADO DE IMPLEMENTAÇÃO

## A1. Inicialização e sessão
- [ ] Tela de abertura e carregamento.
- [ ] Barra de progresso baseada em tarefas reais.
- [ ] Tratamento de WebGL indisponível.
- [ ] Detecção de orientação.
- [ ] Detecção de touch, teclado e gamepad.
- [ ] Estado global centralizado.
- [ ] Pausa e retomada seguras.
- [ ] Recuperação após perda de foco.
- [ ] Reinício em ponto seguro.
- [ ] Erros com mensagens compreensíveis.

## A2. Personagem
- [ ] Modelo humanoide completo.
- [ ] Rosto, cabelo, roupa e mochila.
- [ ] Rig esquelético.
- [ ] Idle.
- [ ] Walk.
- [ ] Run.
- [ ] Turn-in-place.
- [ ] Start/stop.
- [ ] Jump/land, se ativado.
- [ ] Enter-vehicle.
- [ ] Exit-vehicle.
- [ ] Drive pose.
- [ ] Interact pose.
- [ ] Colisão de cápsula.
- [ ] Gravidade.
- [ ] Aderência ao terreno.
- [ ] Rotação independente do avanço.
- [ ] Velocidade escalonada por input.
- [ ] Mochila acompanha o movimento.
- [ ] Animação não atravessa o chão.

## A3. Veículo
- [ ] Modelo externo do Uno.
- [ ] Modelo de interior.
- [ ] Rodas individuais.
- [ ] Pneus e rodas metálicas.
- [ ] Faróis e lanternas.
- [ ] Retrovisores.
- [ ] Volante.
- [ ] Bancos.
- [ ] Painel.
- [ ] Câmera interior.
- [ ] Suspensão.
- [ ] Raycasts de rodas.
- [ ] Direção dianteira.
- [ ] Rotação visual das rodas.
- [ ] Acelerador progressivo.
- [ ] Freio.
- [ ] Ré.
- [ ] Freio de mão.
- [ ] Torque e massa por config.
- [ ] Aderência e transferência de peso.
- [ ] Colisão com terreno e objetos.
- [ ] Respawn seguro.
- [ ] Entrada e saída.
- [ ] Velocímetro.
- [ ] Marcha.
- [ ] Limite de velocidade.
- [ ] Aviso de contramão.
- [ ] Dano (fase posterior).
- [ ] Combustível (fase posterior).

## A4. Câmeras
- [ ] Primeira pessoa a pé.
- [ ] Terceira pessoa a pé.
- [ ] Superior a pé.
- [ ] Interior de veículo.
- [ ] Exterior perseguição.
- [ ] Superior de veículo.
- [ ] Troca sem salto.
- [ ] Colisão/oclusão.
- [ ] Controle por gesto.
- [ ] Zoom limitado.
- [ ] Preferências salvas.

## A5. Interface
- [ ] HUD a pé.
- [ ] HUD dirigindo.
- [ ] Minimapa.
- [ ] Norte.
- [ ] Posição e orientação.
- [ ] Cartão de próxima manobra.
- [ ] Velocímetro.
- [ ] Indicador de marcha.
- [ ] Indicador de rua.
- [ ] Fora da via.
- [ ] Ação contextual entrar/sair.
- [ ] Joystick a pé.
- [ ] Correr.
- [ ] Direção lado esquerdo do carro.
- [ ] Acelerador lado direito.
- [ ] Freio/ré lado direito.
- [ ] Botão de câmera.
- [ ] Pausa.
- [ ] Configurações.
- [ ] Garagem.
- [ ] Busca.
- [ ] Mapa ampliado.
- [ ] Acessibilidade.
- [ ] Áreas seguras e orientação.
- [ ] `pointercancel` e perda de foco.

## A6. Cidade
- [ ] Converter vias OSM.
- [ ] Filtrar classes rodoviárias.
- [ ] Curvas suaves.
- [ ] Largura por via.
- [ ] Malha de cruzamentos.
- [ ] Rotatórias.
- [ ] Faixas e setas.
- [ ] Faixa de pedestre.
- [ ] Calçadas.
- [ ] Meio-fio.
- [ ] Rampas.
- [ ] Pontes.
- [ ] Túneis.
- [ ] Edifícios OSM.
- [ ] Multipolígonos.
- [ ] Alturas e níveis.
- [ ] Fachadas coloridas.
- [ ] Janelas.
- [ ] Portas.
- [ ] Sacadas.
- [ ] Telhados.
- [ ] Lojas e vitrines.
- [ ] Árvores.
- [ ] Postes.
- [ ] Placas.
- [ ] Semáforos.
- [ ] Bancos e lixeiras.
- [ ] POIs.
- [ ] Colisores separados.

## A7. Terreno e carregamento
- [ ] MDT licenciado.
- [ ] Transformação EPSG:31982.
- [ ] `getHeight` real.
- [ ] `getSurface` real.
- [ ] Blocos 256 m.
- [ ] Amostras compartilhadas nas bordas.
- [ ] Nodata.
- [ ] Normais.
- [ ] LOD 0/1/2.
- [ ] Streaming de bloco.
- [ ] Pré-carregamento à frente.
- [ ] Descarregamento seguro.
- [ ] Transição de áreas incompletas.
- [ ] Costa e água.
- [ ] Pontes e túneis com níveis.

## A8. GPS e busca
- [ ] Grafo viário.
- [ ] Arestas direcionadas.
- [ ] Restrições de conversão.
- [ ] Níveis ponte/túnel.
- [ ] Índice de busca.
- [ ] Normalização de acentos.
- [ ] Busca por rua.
- [ ] Busca por POI.
- [ ] Origem por posição e direção.
- [ ] A* em worker.
- [ ] Custo por tempo.
- [ ] Rota no minimapa.
- [ ] Rota no mapa.
- [ ] Próxima manobra.
- [ ] ETA/distância.
- [ ] Recalcular por desvio.
- [ ] Cancelar rota.
- [ ] Testes de rotas.

## A9. Tráfego e mundo vivo
- [ ] Spawn por distância.
- [ ] Veículos NPC seguem vias.
- [ ] Respeito a sentido único.
- [ ] Respeito a semáforos.
- [ ] Distância de segurança.
- [ ] Reação a jogador.
- [ ] Reação a obstáculos.
- [ ] Pool de veículos.
- [ ] Densidade por qualidade.
- [ ] Pedestres em calçadas.
- [ ] Faixas de travessia.

## A10. Áudio e persistência
- [ ] Motor por rotação/carga.
- [ ] Pneus/frenagem.
- [ ] Colisão.
- [ ] Passos por superfície.
- [ ] Ambiente urbano.
- [ ] Água/aves/vento.
- [ ] Controles de volume.
- [ ] Salvar configurações.
- [ ] Salvar último ponto.
- [ ] Salvar veículo.
- [ ] Versionar save.

## A11. Qualidade e publicação
- [ ] Testes unitários.
- [ ] Testes de integração.
- [ ] Testes mobile.
- [ ] Teste de teclado.
- [ ] Teste de gamepad.
- [ ] Teste de troca de câmera.
- [ ] Teste de entrada/saída.
- [ ] Teste de colisões.
- [ ] Teste de blocos.
- [ ] Teste de GPS.
- [ ] FPS mobile medido.
- [ ] FPS desktop medido.
- [ ] Draw calls medidos.
- [ ] Triângulos medidos.
- [ ] Download medido.
- [ ] Créditos/atribuições visíveis.
- [ ] `npm test` verde.
- [ ] `npm run build` verde.
- [ ] GitHub Pages atualizado.

## A12. Recursos futuros opcionais
- [ ] Clima: chuva, neblina, céu e molhado.
- [ ] Dia/noite completo.
- [ ] Faróis automáticos.
- [ ] Limpador de para-brisa.
- [ ] Rádio com áudio original/licenciado.
- [ ] Garagem persistente.
- [ ] Missões e atividades.
- [ ] Economia e dinheiro do jogo.
- [ ] Táxi e transporte.
- [ ] Moto e ônibus.
- [ ] Estacionamentos.
- [ ] Foto livre.
- [ ] Replays.
- [ ] Multiplayer apenas se viabilidade técnica e custo forem aprovados.

---

**Regra de manutenção:** a cada atualização, marcar no `CONTINUIDADE.md` somente o que foi realmente feito e testado. Nunca marcar um sistema como concluído porque existe apenas uma tela, um botão ou um modelo estático.
