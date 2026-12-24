# VIDA 68 — relatório

Estrutura do Manual Mestre §15. Só consta o que foi feito e rodado; o que falta está em "Pendências".

## 1. Escopo
Dois pedidos: (a) redesenhar as páginas, atrasadas em relação ao jogo, a partir de um protótipo navegável aprovado pelo usuário; (b) mais países importantes para carreiras, com as particularidades de cada um, no Oriente Médio e fora dele. Feito por um agente só.

## 2. O que mudou
### 2.1 Páginas (só interface)
1. **Cartão de decisão** (`ui/v68/Decisoes68`): um só para agência, mesa da carreira, casos do ofício, Justiça, hospital, reitoria, sindicato, presidência do clube, seleção e organização de e-sports. O resultado aparece no lugar; a folha por cima continua para o resto.
2. **"Ainda não dá"** (`ui/v68/Acoes68`): as ações bloqueadas ficam recolhidas, com o motivo.
3. **Coluna do lado** (`ui/v68/Lado68`) a partir de 1080 px: "Viver mais um ano" e o resumo da área. Abaixo disso, uma coluna, o resumo no fim e o botão preso embaixo.
4. **Abas** em texto sublinhado, com "Início" em todas as áreas; saiu a lista "Explorar", que repetia as seções.
5. **Alto numa linha**: a volta e o nome da seção.
6. **Hoje**: estado, "Pede você", o ano que passou. Marcos da vida só em Biografia e Retrospectiva.
7. **Trabalho**: decisões antes da ficha. **Dinheiro**: o mês primeiro, os números recolhidos.
8. **Letra** mínima de 13 px e base de 16 (exceções: aplicativos do celular, que imitam o aparelho; textos dentro de desenhos; a faixa vertical do crachá).

### 2.2 Países (28 → 46)
Arábia Saudita, Emirados, Catar, Israel, Turquia, Irã, Iraque, Egito; Holanda, Bélgica, Polônia, Ucrânia; Rússia, Grécia, Croácia, Suíça, Suécia, Noruega. Cada um com cidades, nomes, clubes, escola, trabalho, impostos, leis de casamento e bebida, serviço militar, política, fé e herança. Conflitos reais até 2026 em `v68/conflitos68.ts`; depois, um futuro por vida. Sobrenomes russos e gregos seguem o gênero.
Fontes e o que não foi conferido: `docs/notas/FONTES-PAISES-ORIENTE-MEDIO.md` e `docs/notas/FONTES-PAISES-EUROPA-68.md`.

## 3. Achado e corrigido no caminho
- Folhas de estilo usavam cores nunca definidas (`--linha`, `--acento`, `--borda`, `--texto-suave`…): caíam em cinzas fixos, quase invisíveis no escuro.
- Depois de viver um ano, a página não descia até "O ano que passou" (o marcador tinha o mesmo valor de antes); e abrir uma vida guardada descia sem motivo. O teste que cobria isso passava por engano e foi corrigido.
- Os degraus da agência apareciam como "a", "o".
- Os casos do gabinete (juiz, promotor, defensor) não entravam em "Pede você".

## 4. Verificação
- Suíte completa em 16 partes (479 arquivos, 4.912 testes): 4.898 passaram, 13 pulados, 1 falhou. A falha (`vida66ExpDinheiroTelas`, a garagem) era o limite de 1 segundo para uma tela carregada sob demanda, com o computador sem memória; a espera foi ampliada e o arquivo passou na repetição. A suíte foi interrompida uma vez por falta de memória e retomada de onde parou.
- Depois do começo da suíte mudou uma linha (o bloco do mês some para quem não tem renda nem gasto): sete arquivos de tela rodaram de novo, 66 testes, todos passaram.
- Testes novos: `vida68Paises` (57) e `vida68Paginas` (6).
- Tipos sem erro. Build com os sete avisos de ciclo de sempre.
- Navegador (Chrome), build de teste: 8 vidas de QA, todas as áreas e seções, em larguras de 360 a 1440 px, claro e escuro: nenhum erro, nenhuma rolagem lateral, nenhum "undefined".
- Decisão tomada de ponta a ponta em 1280 e 360 px: resultado no cartão, sem janela, foco na próxima.
- Testes que mudaram de propósito: os que descreviam a lista "Explorar", o botão de avançar como último item da página e o primeiro botão da mesa. Em `interface.test`, a semente mudou porque o sorteio do país agora tem 46 opções.
- Capturas antes/depois: `docs/vida68-capturas/`.

## 5. Pendências
- Continuam longas: Trabalho do atleta e do técnico (cerca de 6 telas no computador e 11 no celular), Viagens, Sair e ver gente.
- As situações únicas (berço, casal, família, fé, viagem) ainda usam o cartão próprio de cada tela.
- Não modelado: a suspensão dos clubes russos das competições europeias; o serviço militar dura um ano em todo país; países antigos sem bloqueio de casamento de mesmo gênero.
- Próximos países: Américas (Paraguai, Equador, Bolívia, Jamaica); África e Ásia (Senegal, Gana, Costa do Marfim, Camarões, Singapura, Indonésia, Tailândia, Filipinas, Paquistão).
