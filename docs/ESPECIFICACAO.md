# Especificação (Conta 3)
Referência só de gênero e funções: uniao3d.com. Nada copiado; carros fictícios.

## Veículos e câmera
Hatch, sedã e esportivo, parâmetros em JSON; suspensão por raycast (Rapier); aceleração, freio, ré, freio de mão, aderência, rampas, colisões, reposicionar. Câmeras perseguição, capô e de cima, sem atravessar prédios. Teclado, toque e, se possível, controle.

## Trânsito
Segue o grafo, mão, semáforos e distância; reage ao jogador; reaproveitado ao redor dele; quantidade conforme o aparelho.

## GPS (sem simplificar)
Busca local ao digitar, sem acentos; toque no mapa. A* em Web Worker, custo por tempo, por arestas, respeitando mão e conversões proibidas. Partida considera posição e direção. Rota no minimapa, mapa e opcionalmente na rua. Próxima manobra com rua e distância; distância e tempo restantes. Encaixe por direção e altura. Recalcular se fora >25 m por >2 s ou sentido errado. Chegada, cancelamento, testes de origem/destino. "Tempo real" = posição no jogo.

## Interface e jogo
Tela inicial, seleção de carro, velocímetro, minimapa, busca, pausa, qualidade, créditos.
Primeiro: limite por via, contramão, dano, painel interno, acelerador graduado. Depois: combustível/posto, táxi, moto, a pé.
Mapa ruas/satélite (só imagem licenciada), ícones agrupados.
Conta 2: dia e noite, ponto de partida, preparar clima.

## Metas (não medidas), celular / computador
FPS 30 / 60; chamadas de desenho 200 / 500; triângulos 300 mil / 1 milhão; download 15 / 25 MB.
