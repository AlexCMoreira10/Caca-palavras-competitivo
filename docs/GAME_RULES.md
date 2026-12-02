# Regras do jogo

Regras aprovadas para o primeiro jogo. Este documento registra requisitos; nenhuma
lógica de jogo é implementada nesta etapa.

## Partida e tabuleiro

- O tabuleiro terá 6 × 6 células.
- Cada partida terá duração de 180 segundos.
- O idioma será português brasileiro.
- A geração do tabuleiro será híbrida.
- A descoberta de palavras será livre.
- Uma palavra deverá conter no mínimo três letras.
- Movimentos horizontais, verticais e diagonais serão permitidos.
- Mudanças de direção serão permitidas durante a formação de uma palavra.
- Uma célula não poderá ser reutilizada na mesma palavra, mas poderá ser reutilizada
  em palavras diferentes.
- A comparação de palavras normalizará acentos e cedilha.

## Competição e pontuação

- A competição será individual.
- Cada jogador poderá pontuar somente uma vez por palavra normalizada.
- A primeira descoberta global de uma palavra receberá pontuação diferenciada.
- Descobertas posteriores usarão a fórmula de pontuação padrão.
- As palavras encontradas pelos adversários não serão reveladas durante a partida.
- O ranking será atualizado em tempo real.
- O servidor será a autoridade sobre validação, pontuação e tempo.

Para `n` letras, as fórmulas aprovadas são:

```text
Primeira descoberta: P1(n) = n^1.5 + (n + 1)
Demais descobertas:  P2(n) = n^1.5 + (n / 2)
```

A pontuação exibida terá duas casas decimais. A implementação futura deverá arredondar
cada descoberta para centésimos e armazenar os pontos como números inteiros
multiplicados por 100.
