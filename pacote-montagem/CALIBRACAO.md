# Calibração por impressão

Em vez de medir com paquímetro, imprima duas placas pequenas e prove as peças reais nos furos. Os arquivos estão em `mecanica/calibracao/` e são gerados por `scripts/build-calibracao.ts`.

| Arquivo | Tamanho | Para quê |
|---|---|---|
| `calibracao-tubo.stl` | 270 × 48 × 3,6 mm | diâmetro do tubo externo do pregoscópio |
| `calibracao-pecas.stl` | 174 × 208 × 3,6 mm | lâmina, interruptor, LED, parafuso M3, conector DC-022 e eixo do reostato |
| `calibracao-bateria.stl` | 252 × 42 × 3,6 mm | bateria 9 V (a peça é grande demais para a placa de peças) |

Imprima com as **mesmas configurações das peças finais** (PLA, 0,2 mm, mesmo bico), deitadas e sem suportes. Cada série cresce da esquerda para a direita. Os pontinhos em relevo acima de cada furo indicam a posição: 1 ponto é o primeiro furo, 2 pontos o segundo, e assim por diante.

## Como ler cada série
Experimente a peça real em cada furo, do menor para o maior, e escolha o **menor furo em que ela entra e desliza sem folga excessiva**. Depois use a tabela para achar o valor e atualizar o parâmetro em `packages/adapter-cad/src/holder.ts`.

| Série | Furos (1, 2, 3, ...) em mm | Peça a provar | Parâmetro a atualizar |
|---|---|---|---|
| `tubo` | 30,2 · 33,0 · 33,4 · 33,8 · 34,2 · 34,6 · 36,4 | tubo externo (30,2 e 36,4 cobrem o STEP V1) | `tubeDiameter` = valor escolhido − 0,2 |
| `lamina` | 26,2 · 26,4 · 26,6 · 26,8 · 27,0 (rebaixo de 1,2 mm) | lâmina deitada | `slideWidth` = valor escolhido − 0,6 |
| `interruptor` | 20,8×14,6 · 21,0×14,8 · 21,2×15,0 · 21,4×15,2 · 21,6×15,4 | interruptor KCD1-101 de frente | `switchCutout` (largura e altura) = valor escolhido |
| `led` | 5,8 · 6,0 · 6,2 · 6,4 · 6,6 | flange do LED de 5 mm | `ledFlange` = valor escolhido − 0,4 |
| `parafuso-m3` | 2,4 · 2,6 · 2,8 | parafuso M3 autoatarraxante | `pilotHole` = valor onde ele entra apertado, mas rosqueia |
| `conector-dc` | 11,0 · 11,5 · 12,0 · 12,5 | rosca do conector DC-022 (v2) | `jackDiameter` = valor escolhido |
| `eixo-reostato` | 9,6 · 9,9 · 10,2 · 10,5 · 10,8 | rosca da bucha do reostato 24N1 (v2), cerca de 3/8 pol | `knobDiameter` = valor escolhido |
| `bateria` (G3) | 48,6×26,6 · 49,1×27,1 · 49,6×27,6 · 50,1×28,1 | bateria 9 V | `batteryFit` = valor escolhido − medida da bateria |

Se a peça não entrar nem no maior furo de uma série, me diga: preciso de uma série com furos maiores.

## Depois
1. Edite os valores em `holder.ts`.
2. Rode `npx tsx scripts/build-suporte.ts` para gerar os STLs novos.
3. Rode `npx vitest run packages/adapter-cad` para conferir os testes.

## O que a calibração não cobre
- **A versão 1000x** (objetiva de imersão 100x, LED de 3 W com estrela de 20 mm e dissipador de 30 mm, driver, roda de aberturas): não há série de calibração para essas peças. Meça-as com o paquímetro quando comprar e atualize `packages/adapter-cad/src/suporte-1000x.ts`.

## O que a calibração não substitui
- **Pilha:** é uma decisão sua (9 V ou outra). Não se mede.
- **Quanto a objetiva sai do tubo** (parâmetros `sleeveLength` e `objectiveLength`): não cabe numa placa. Meça com régua ou paquímetro, da ponta do tubo interno recolhido até a lente.
- **Folgas do conjunto montado** (anel da abraçadeira, difusor): só aparecem nas peças reais. Veja o roteiro de teste do guia.
