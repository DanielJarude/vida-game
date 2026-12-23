# VIDA 67 — relatório

Estrutura do Manual Mestre §15. Só consta o que foi feito e rodado; o que falta está em "Pendências". **Não publicada**: espera o teste do usuário.

## 1. Escopo
Pedido: rework geral de abas e sub-abas, porque as partes antigas e as novas seguiam desenhos diferentes e os sistemas não conversavam. Feito por um agente só. Não muda regra do jogo, conteúdo nem save.

## 2. O que mudou
1. **Um modelo de abas** (`ui/v67/Abas67`), três níveis: seções (pílulas), partes (sublinhado), escolhas (fichas). Trocou cerca de 25 desenhos próprios. Uma linha só; "Todas" mostra o resto; a fileira das seções fica presa no alto.
2. **Semana com página inicial**, como as outras áreas.
3. **Título e estado por seção** em Dinheiro e lugares e em Semana.
4. **Torcida, samba e clube de tiro** em Semana · Torcida e clubes.
5. **Partes** (`Partes67`) em Vida pública, Esporte/arte/fé, Agenda, Casa e Campo. A parte aberta entra no histórico.
6. **Uma volta só** (`Voltar67`), que devolve a altura da página; o voltar do navegador também.
7. **"Minha trajetória"** aparece uma vez.
8. **Redes sociais**: o celular para ver e publicar; cuidar da conta em Semana, com atalho nos dois sentidos.
9. **Ligações** (`Ligacoes67`): até dois atalhos no fim da seção, conforme a vida.
10. **Telas longas**: "Nesta tela" (`Indice67`) e "Mostrar mais" (`Lista67`).
11. **Busca do Menu**: abre a parte e mostra o caminho inteiro.

### 2.1 Segunda rodada (depois do primeiro teste do usuário, 2026-12-23)
O retorno: "parece que as sub-abas estão iguais", "a tela de criação de personagem tá meio ruim ainda" e "mexer nas sub-abas para ficar fácil a navegação entre elas".
- **Abas:** seções em pílulas com ícone e cor da área; partes em blocos com ícone, todos à vista (até 8); escolhas de dentro em fichas pequenas. Uma aba dentro de outra desce de nível sozinha (`Dentro67`).
- **Entre as partes:** no fim de cada parte, a anterior e a próxima pelo nome (`Seguir67`), que levam ao alto da parte nova; no computador, as partes ficam presas abaixo das seções ao rolar.
- **Alto da página:** a volta já diz a área; a linha que repetia o nome saiu.
- **Seletores que faziam papel de aba** (condição do corpo, procurar trabalho, banco, imobiliária, concessionária, lojas de estilo, clínica, projetos de tatuagem) usam o mesmo componente.
- **Nascer:** seis partes, a ficha de quem vai nascer sempre à vista, barra com anterior, próxima e Nascer. No celular, de 5,5 telas seguidas para 1,1 a 1,9 por parte; no computador, de 3,6 para 1,0 a 1,2. Enter num campo não faz mais nascer.

## 3. Achado e corrigido no caminho
- Semana · Corpo e mente quebrava para quem não tem carreira no esporte (erro desta versão, pego no navegador).
- Já vinham de antes: retrato cortado no alto de Eu; o mesmo valor três vezes na página de Dinheiro; aba de Apostas para menores; cor diferente por seção em Dinheiro e lugares.
- O trajeto diário tinha ido parar em "O que você pratica"; voltou para Horários.

## 4. Medidas
Altura em telas, vida adulta, 390 px, antes → depois: Semana 5,2 → 1,6; Agenda 5,2 → 2,1; Hobbies 2,3 → 1,3; Casa 4,6 → 2,2; Campo 7,5 → 1,0; Compras 2,2 → 2,0. **Cresceu**: Sair e ver gente 2,1 → 3,6 (recebeu o que estava espalhado; tem índice).
As partes separadas não somem da conta: o conteúdo de Casa e Campo agora se divide em três partes cada.

Capturas antes/depois: `docs/vida67-capturas/`.

## 5. Verificação
- Suíte completa em 24 fatias: 4830 testes passaram, nenhum falhou, 13 pulados. Algumas telas foram ajustadas durante a corrida; por isso os testes de tela afetados rodaram de novo no código final: 262 + 235, todos passaram. Teste novo: `vida67Navegacao` (11).
- Tipos sem erro. Build com os três ciclos de módulos já conhecidos.
- Navegador, 390 px, build final: 314 partes abertas em 12 vidas, nenhuma quebrada, sem rolagem lateral; um achado de conteúdo (pendências).
- Volta: 14 de 14 conferências (abre no alto, devolve a altura pelo botão e pelo navegador, fileira presa, "Todas").
- Busca, vida adulta: comparada com a v66 nos 135 destinos. Piorou o trajeto (corrigido depois; não repetida a busca inteira); `valor_imovel` era acerto falso da v66 (o texto vinha do cabeçalho repetido); e-sports melhorou. Os outros sem o texto prometido já eram assim na v66.
- 1440 px: seis áreas percorridas sem erro antes dos últimos ajustes.
- Ambiente de teste: `C:/Daniel/vida-teste-67` (localhost:5167), igual ao build final.

### 5.1 Segunda rodada (código final)
- O motor não mudou desde a suíte completa acima; rodaram de novo todos os testes de tela (`src/ui`, 12 pedaços): 1.104 passaram, nenhum falhou, 1 pulado. Os pedaços 3 e 4 foram repetidos porque o disco encheu e a limpeza levou os temporários deles. Teste novo: `vida67Criacao`.
- Navegador, 390 px: 1.034 partes em 38 vidas. Nenhuma tela alcançável quebrou. Duas vidas de QA da 61 (`aposentado-conta` e `aposentado-vazio`) param em Procurar trabalho porque foram escritas com um emprego que não existe no jogo ("analista"). Três repetições de valor já conhecidas (caminhoneiro, Submundo).
- Passagem entre partes conferida em 360, 390 (escuro) e 1440 px; volta, 14 de 14; tipos sem erro; os três ciclos conhecidos.

## 6. Pendências
- Continuam longas: Trabalho · Meu trabalho (5,3 telas), Biografia (8; carrega 12 anos por vez), Viagens (4), Dinheiro (3,6).
- Mantidos de propósito: as abas de dentro do celular (imitam o aparelho), os botões de dia da agenda e os filtros de edital.
- Repetição de valor que já existia no conteúdo: Trabalho do caminhoneiro e Submundo.
