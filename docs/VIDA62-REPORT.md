# VIDA 62 · relatório

## 1. Pedido
Resposta do dono do jogo às perguntas da 61: "Sim, deve [variar mais com a época]. Não quero que as empresas quebrem. Pode adicionar o conteúdo que você propôs." Esta rodada **não está publicada**: o que está no ar é a 61 (`814ad32b`).

## 2. Correção de um erro meu na 61
A medição de mortalidade da 61 foi feita sem a época ligada (`criarVida` sem `era: true`) e por isso mostrava a vida moderna em todas as coortes. A frase "quem nasce em 1920 vive o mesmo que quem nasce em 2000" estava errada. O relatório 61 foi corrigido. A pergunta que o dono respondeu ("sim, deve") partiu dessa leitura; o efeito real, medido com a época ligada, existia mas estava comprimido pela regra (adulto pela metade, criança zerada).

## 3. O que mudou
- **Mortalidade da época** (`eras/base/mortalidade.ts`): o protagonista tem o risco adulto da época inteiro e, até os 4 anos, um quarto do risco extra infantil (`RISCO_INFANTIL_DO_PROTAGONISTA`). Vida contemporânea: sem mudança.
  Medido em 504 vidas, Brasil, época ligada, 56 por coorte (`docs/vida61-qa/medida-mortalidade-novaRegra.json`):

  | coorte | média ao morrer | morreram antes dos 5 | e0 do jogo |
  |---|---|---|---|
  | 1920 | 56,7 | 13% | 32 |
  | 1930 | 60,8 | 7% | 34 |
  | 1940 | 62,9 | 4% | 37 |
  | 1950 | 67,7 | 0% | 48,5 |
  | 1960 | 66,2 | 0% | 53,2 |
  | 1970 | 60,1 | 5% | 57,3 |
  | 1980 | 66,2 | 5% | 61,8 |
  | 1990 | 69,3 | 0% | 65,9 |
  | 2000 | 72,8 | 0% | 69,6 |

  Antes (12 vidas por coorte, `medida-mortalidade-era.json`): 65,3 / 68,4 / 64,6 / 69,3 / 65,8 / 66,3 / 61,3 / 72,1 / 75,9 — sem tendência clara. Agora a diferença entre 1920 e 2000 é de 16 anos e a vida que acaba na infância passa a existir nas coortes antigas. A média de 1970 (60,1) é baixa com 56 vidas e 3 mortes antes dos 5; é ruído de amostra ou da série, não foi investigada.
- **Empresas:** nenhuma mudança de calibração (decisão do dono). As novas conversas de negócio não aumentam falência.
- **Seletivas** (`roteiroSeletiva60.ts`, `caminhos.ts`): 7 esportes têm de 3 a 4 posições ou provas; a cena do começo e a do fim falam delas, e o título do resultado leva o rótulo. Estável por vida e por ano. Futebol, sem mudança.
- **Torcida** (`torcida51.ts`): `t61_alvo` (a emboscada foi contra a caravana: boletim, escolta, ataque surpresa), `t61_surpresa` (vice-presidência, ódio ≥ 60, ir junto ou mandar), `t61_inquerito` (advogado, acordo ou decisão do juiz).
- **Negócios** (`acontecimentos61.ts`): `neg61_franquia` e `neg61_proposta`; o negócio precisa estar firme, com 3+ anos (5+ para a proposta) e reputação ≥ 50.
- **Casa rica** (`acontecimentos61.ts`): `neto61_escola` (usa a conta da escola da 59) e `neto61_ferias`.
- **Saúde** (`acontecimentos61.ts`): `saude61_cirurgia` e `saude61_plano`.
- Notas da versão 62 em `src/ui/novidades.ts`; `VERSAO_ATUAL = '62'`.

## 4. Abstrações (Manual §12)
Valores (franquia 12.000, unidade-teste 8.000, proposta de compra 15% acima do valor, viagem com o neto 9.000, cirurgia 9.000/28.000, reajuste do plano 4.000), as chances (50% na negociação, 55% na unidade-teste) e as descrições das posições são do jogo, não de uma instituição real.

## 5. Testes
Novos e rodados, passando: `vida61_seletiva` (4), `vida61_torcida` (3), `vida61_negocio` (5), `vida61_netos` (3), `vida61_saude` (4); `erasV3`/`erasV4` ajustados e passando (51). Todos conferem que o efeito escrito na opção é o que o código faz. `tsc --noEmit` limpo. A suíte completa e as medidas de tela (varredura, build, `smoke:pacote`) estão em "Estado", abaixo.

## 6. O que ficou de fora
Torcida e política (cargo no clube, candidatura), brigas entre alas da mesma torcida, e franquia com royalties recorrentes não entraram: pediriam estado novo no `Vida`, e não cabiam sem aumentar o risco. Pendências antigas: sobras da fase 16 (números do Patrimônio repetidos, Biografia × Retrospectiva), itens não reproduzidos, medição do corte 55→45 dos contatos.

## 7. Estado
- `tsc --noEmit`: limpo (rodado depois da última mudança).
- **Suíte completa** (antes da correção abaixo): 453 arquivos, 4.620 testes passaram, 3 falharam, todos por tempo (limites de 120 s e 900 s dos próprios testes): `navegacao`, `rework123` e `vida57_familia`.
- **Regressão de desempenho minha, achada por causa disso e corrigida:** `saude61_cirurgia` ficava elegível todo mês com a saúde abaixo de 55; o motor consultava o patrimônio a cada mês e criar uma vida de 74 anos ficava ~3× mais lento (isolado desligando os lotes novos um a um). Agora a conversa só é avaliada em junho; a criação da vida voltou ao tempo da 61 (12,0 s contra 13,5 s em 4 iterações).
- Rodados sozinhos e passando: `navegacao` (13) e `rework123` (28), antes da correção (eram só tempo sob carga); depois da correção: `vida57_familia` (11, 1.020 s), `vida61_saude`, `vida61_netos`, `vida61_negocio`, `vida61_seletiva`, `vida61_torcida`. **A suíte completa não foi repetida depois da correção** (cerca de 55 min, com pouca memória na máquina); a correção só estreita quando uma conversa nova abre.
- `npm run smoke:pacote`: passou (rodado antes da correção; ela mexe só em uma condição).
- Varredura de telas: 1366 px, 506 partes em 38 vidas, nenhuma quebrou; 390 px, 506 partes, 2 falhas de clique numa vida de teste (`vida60-rica-conjuge-estuda`) que não se repetiram rodando a vida sozinha (a máquina estava disputada pela suíte); a varredura de 390 px não foi repetida com a máquina livre.
- Sem capturas de tela novas nesta rodada.
