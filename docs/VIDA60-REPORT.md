# VIDA 60 · relatório

Estrutura do Manual Mestre §15. Só consta o que foi feito, rodado e visto; o que não foi, está dito como não feito.

## 1. Escopo

Pedido: os quatro pontos que eu propus (verificação do pacote publicado, vida de teste da casa rica com capturas, as medições adiadas, as sobras da fase 16 e a aposentadoria) e mais dois: **a seletiva dos outros esportes** (o texto era genérico) e **a torcida organizada** (a briga só dizia "teve briga"; não havia quem venceu, se foi emboscada, nem ataque surpresa ou emboscada para a diretoria).

## 2. O que foi auditado

- `ETAPAS_PENEIRA`, `ELOGIO`, `CRITICA`, os textos de resultado e o convite da seletiva (`peneira.ts`, `caminhos.ts`, `esporte.ts`).
- `brigar41`, `confusaoNaTorcida40`, o fluxo de caravana e as situações anuais da torcida (`torcida41/51`).
- As ações registradas nos extras contra o despacho de `personalizacao.ts` (isso achou o defeito da seção 3).

## 3. Problemas encontrados, por gravidade

**Alta · publicado na VIDA 59.** `crise59`, `familia59` e `onibus59` estavam registrados em `registrarExtra38` e **não estavam na rota do despacho** nem no tipo das operações. Os testes da 59 chamavam as funções direto, então passaram. Na tela, o painel da crise de um negócio quebrava ("Esta parte não abriu": `Cannot read properties of undefined (reading 'grau')`), e as conversas de família e o ano do ônibus ficavam sem veredito. Achado ao abrir a vida de teste da crise no pacote servido. Corrigido (seção 4) e coberto por teste que pega a classe inteira.

**Média.** Seletiva fora do futebol: texto de futebol com o nome trocado ("viu você competir", "dezenas de atletas, poucas vagas", cenas, elogios e críticas do futebol).

**Média.** Torcida: a briga era uma frase só; vencedor invisível; sem consequência própria; a diretoria não tinha ação ofensiva.

**Baixa.** Dois testes lentos da casa (`vida58_casa`) estouravam o tempo padrão sob carga.

## 4. O que mudou

- **Seletivas** (`sistemas/roteiroSeletiva60.ts`): vôlei, natação, atletismo, lutas, basquete, tênis e futsal têm lugar, provas, conversa do treinador por aspecto, lista de resultado e convite próprios. Futebol não mudou.
- **Briga da torcida** (`sistemas/briga60.ts`): seis jeitos de começar (saída do jogo, arquibancada, posto de estrada, emboscada deles, emboscada nossa, confronto marcado), números de cada lado, vencedor, feridos, polícia e filmagem. Guardada (últimas 30) e listada em "A lei e as marcas › As brigas". A rival guarda vencidas/perdidas e lembra a última.
- **Diretoria** (`torcida41.ts`, `Torcida41.tsx`): reforçar a escolta (diretor), mandar recado (diretor), marcar confronto e armar emboscada (vice-presidente em diante), indo junto ou mandando sem ir. Preço, risco e exigência aparecem antes. Ataque planejado aumenta detenção, processo, responsabilidade civil e chance de proibição do grupo.
- **Cinco situações** em `torcida51.ts`: aviso, revanche, delatado, infiltrado, feridos.
- **Rota das ações da 59**: `crise59`, `familia59`, `onibus59` entraram na rota do despacho e no tipo (`v59/ops59.ts`); `opsRegistradas38()` permite o teste `vida60_rotas`.
- **Verificação do pacote** (`npm run smoke:pacote`, `scripts/playtest/fumaca60.mjs`): sobe o `dist/`, abre o jogo no Chrome, falha em erro de página, erro de rede de pacote, tela inicial sem botões, vida salva que não abre ou ano que não passa. Provado: com a regra de pacote da 59 desligada ela **falha** com o erro da tela em branco; com a regra, passa.
- Notas da versão 60 e `VERSAO_ATUAL = '60'`.
- Vidas de teste (`vida60_qa.test.ts`, `VIDA_QA=1`) e capturas (`scripts/playtest/capturas60.mjs`).

## 5. O que foi preservado

Futebol (seletiva e torcida de antes), as regras de cargo da torcida, as consequências já existentes de detenção/processo, o formato do save (sem migração: os campos novos são opcionais), a divisão de pacotes.

## 6. Testes (resultados reais)

- `tsc --noEmit`: limpo (rodado depois da última mudança de tipos).
- Testes novos: `vida60_seletiva` (5), `vida60_torcida` (21), `vida60_rotas` (2): passam. Os da 59 que tocam as ações (`vida59_crise`, `vida59_familia`) e os de novidades (`vida30Novidades`, `rework106`): passam.
- **Suíte completa** (`vitest run --testTimeout=120000`, ~55 min): **4.595 passaram, 1 falhou, 7 puladas** (4.603 no total; as 7 puladas são os geradores de vida de teste e de medição, que só rodam sob pedido). A falha foi `caminhos › 9 e 10. virar profissional é raro…`: estourou o limite de 300 s (308 s) com a suíte inteira em paralelo. **Sozinho, passa: 36/36, em 90 s.** Subi o limite desse teste para 600 s; **não rodei a suíte inteira de novo depois desse ajuste**, só o arquivo, e ele passa.
- Pacote: `vite build` sem erro e `npm run smoke:pacote` aprovado (jogo abre, um ano passa, nenhum erro de rede de pacote), nas duas vezes em que foi rodado (antes e depois de pôr as ações da 59 na rota).

## 7. Medições (ponto 3)

- **Feita:** 30 vidas inteiras no modo rápido, nascendo de 1920 a 2000 (`vida60_medida.test.ts`, `VIDA60_MEDIDA=30`, resultado em `docs/vida60-qa/medida-vidas.json`): as 30 chegaram à morte sozinhas; idade média 71,6 (mediana 72); faixas: 0 abaixo de 5, 0 de 5 a 39, 5 de 40 a 64, 23 de 65 a 84, 2 acima de 85; 32,4 paradas por vida (máximo 83); cerca de 2 s de motor por vida; nenhuma decisão que não andasse.
- **Limite:** foram 30 vidas, não 500. Nenhuma morte antes dos 5 em 30 vidas nascidas desde 1920 **não prova** que a mortalidade infantil está certa nem errada; a amostra é pequena. Fica como medição a refazer com 500.
- **Não feitas:** empresas por ramo no primeiro ano, 15 anos de autônomo, varredura das 30 telas finais. Não foram rodadas nesta versão.

## 8. Capturas (ponto 2)

`docs/vida60-capturas/`, 1366 e 390 px, do pacote servido, sem erro de página e sem rolagem lateral nas 44 capturas: escola, curso, intercâmbio, consultório, faculdade do cônjuge (casa rica), a crise com as quatro saídas, a seletiva de vôlei, natação, luta e atletismo, e a torcida (rivais com as ações da diretoria; as brigas contadas). Vistas por mim: a crise (mesa), a seletiva de vôlei, as duas telas da torcida; as demais passaram pela leitura do texto e dos botões por script, não pelo olho.

Observação: a primeira rodada das capturas mostrou a crise quebrada na tela; foi assim que o defeito da seção 3 apareceu.

## 9. Pendências (não feito)

- **Ponto 4**: sobras da fase 16 (números repetidos em Patrimônio/Biografia/Retrospectiva, círculo e filtros de Pessoas, selos nas abas) e aposentadoria como travessia. **Não foram feitas** nesta versão.
- Itens não reproduzidos antes (Detran na Alemanha e outros) e a revisão do limiar de contato 55→45 para pais e irmãos: não revisados.
- Medições da seção 7.
- O texto das cenas de seletiva e de briga é abstração de jogo (não há fonte de fatos), assim como já eram as de futebol.
- A verificação do pacote roda à mão (`npm run smoke:pacote`); não está ligada a nenhuma rotina automática.

## 10. Publicação

Commit local na branch `claude/vida60`. **Não publicado**: nada foi enviado ao GitHub nem ao site nesta rodada; o site continua na VIDA 59, com o defeito da seção 3.
