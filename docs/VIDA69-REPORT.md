# VIDA 69 — relatório

Estrutura do Manual Mestre §15. Só consta o que foi feito e rodado; o que falta está em "Pendências".

## 1. Escopo
Pedidos do usuário: refazer a navegação das lojas (a partir de um protótipo navegável aprovado por ele); negociar carro; lista de desejos; refazer trisal e relação aberta; quatro mecânicas novas; encurtar o Trabalho do atleta e do técnico; mais países. Recusados por ele: promoções de época e "mundo que continua". Os países não entraram (ver "Pendências").

## 2. O que mudou
### 2.1 Lojas (`ui/v69/loja`)
1. Uma forma só (`Loja69`): seções com imagem → lista → página do produto. Roupas, casa, joalheria, departamento, veículos e as sete lojas de luxo e coleção.
2. Um botão "Filtrar"; os filtros ativos ficam à vista e saem com um toque. "Cabe no meu bolso" e o saldo sempre à vista.
3. Provador ao lado no computador e preso embaixo no celular; "Comprar o look" (`motor/v69/look69`).
4. Voltar ao mesmo ponto, no jogo todo, com opção no Menu (`ui/v69/voltar69`).

### 2.2 Negociar carro (`motor/v69/carro69`, `sistemas/negocio69`)
Três tentativas de desconto, usado na troca, test drive que pode revelar defeito.

### 2.3 Lista de desejos (`motor/v69/desejos69`)
Até 30 itens, a partir dos 12 anos; a dica à família pode virar presente de aniversário.

### 2.4 Relações (`motor/v69/relacoes69`, `sistemas/combinados69`)
No trisal as duas pessoas são parceria, com a força de cada par, a casa e o dinheiro a três. Na relação aberta, as regras são escolhidas e só a quebra delas conta como traição.

### 2.5 Mecânicas novas
E se? (`eSe69`; os momentos ficam num banco à parte do save), Cada um lembra do seu jeito (`lembrancas69`), Segredos (`segredos69`), Um ano como outra pessoa (`anoDe69`).

### 2.6 Trabalho em partes
Atleta: Este ano, Jogos, Sua ficha, Elenco, Dia a dia. Técnico: Este ano, O time, Dia a dia.
Medida nas vidas de teste, em alturas de tela: atleta de 1,6 a 3,2 no computador e de 2,4 a 4,9 no celular; técnico de 1,5 a 2,4 e de 2,2 a 4,0 ("O time" tinha 4,1 e 6,7: o dia a dia do técnico agora mostra um assunto por vez). A VIDA 68 registrava cerca de 6 e 11 na página única.

### 2.7 Treze países (`motor/mundo/paises/{americas,africa,asia}-69`)
Paraguai, Equador, Bolívia, Jamaica, Senegal, Gana, Costa do Marfim, Camarões, Singapura, Indonésia, Tailândia, Filipinas e Paquistão. O que foi lido na fonte e o que não foi está em `docs/notas/FONTES-PAISES-69.md`.

### 2.8 As lojas que faltavam (`ui/v69/loja/{Bichos69,Pesados69}`, `ui/v40/Arsenal40`)
Abrigo, loja de animais, exóticos (com as instalações), caminhões e ônibus, armas. O código antigo dessas telas saiu.

### 2.9 Família e tempo
- Diário e cartas (`cartas69`; Hoje › Diário): uma página por ano, até três cartas fechadas, abertas dos 18 aos 80. A carta guarda como a vida estava.
- Tradições (`tradicoes69`; Pessoas): quem aparece dá força; quem aprendeu pode levar.
- Objetos de família (`reliquias69`; Patrimônio › Objetos): donos, marcos vividos, entregar, vender.
- A troca de geração (`sistemas/legado69`): cartas fechadas, últimas doze páginas, tradições que a pessoa sabe manter e objetos.

## 3. Achado e corrigido no caminho
- Loja de coleção com poucas peças pula as seções, e a venda privada ficava sem aviso: agora o cartão e a página dizem.
- Os rostos do trisal apareciam achatados.
- A tela de abertura tinha texto escuro sobre fundo escuro no modo escuro (de antes da 69).
- O teste do preservativo (`rework11Relacoes`) já passava do limite de 20 s na VIDA 68 (21,3 s medidos): o limite foi a 60 s.

## 4. Verificação
- Suíte completa em partes (4.958 testes): 4.910 passaram, 13 pulados, 35 falharam na primeira rodada. Três pediram ajuste no teste: a loja de caminhões na forma nova (vida57Estrada) e dois que contavam como ano vivido a parada para um segundo assunto (navegacao, rework6). As outras 32 foram tempo esgotado (20 s, com três filas ao mesmo tempo) e passaram com limite maior.
- A lentidão não é da 69: medido antes, os mesmos testes no código da 68 também ficam no limite de 20 s neste computador.
- Tipos sem erro. Build com os mesmos três grupos de ciclo entre pacotes da 68.
- Chrome, na versão montada, em 1280 e 390 px: todas as lojas novas, as lojas de coleção, o diário, as tradições, os objetos, a opção do Menu, o atleta e o técnico, além do que já tinha sido visto (roupa, móveis, carros, trisal, relação aberta, segredos, E se?). Nenhum erro no console, nenhuma rolagem lateral.
- Dez vidas até os 45 anos: todas receberam um objeto de família, seis tinham uma tradição, e nas seis ela acabou porque ninguém aprendeu (a simulação não joga).

## 5. Limites conhecidos
- Países: o que não foi conferido na fonte está listado em `docs/notas/FONTES-PAISES-69.md`.
- "E se?" só tem momentos das decisões tomadas a partir da 69, e fica no navegador em que se jogou.
- O texto do diário e das cartas é de quem joga: o jogo não o lê nem reage ao conteúdo. Fica no save deste navegador.
