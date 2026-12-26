# VIDA 71 — relatório

RASCUNHO de 26/12/2026: os números da verificação e o que os agentes ainda conferem entram no fim. Só consta o que foi feito e rodado.

## 1. Escopo
Quinze frentes aprovadas pelo usuário em 25/12/2026, com prévia navegável aprovada no mesmo dia. Durante a implantação ele pediu mais três coisas: ator e diretor de cinema (frente 16), os mesmos problemas em outras profissões (frente 17) e o fim do aviso repetido de amizade esfriando. Decisões e a regra principal (nada genérico nem repetido) em `docs/VIDA71-PLANO.md`.

## 2. O que mudou
### 2.1 Vida pessoal (`motor/v71/{jovem71,intercambio71,casas71,desastre71}`)
Adolescência com turma e coisas da época; o ano fora; as duas casas, com acordo, juiz e enteados; o desastre de perto, com decisões que dependem da casa, de quem mora nela, do país e do ano. Desastre não mata.

### 2.2 Carreiras (`motor/v71/{chef71,humor71,circo71,arqueologia71,agencia71}`)
Chef, humorista, circo, arqueologia e a agência de detetives.

### 2.3 Projetos e posses (`motor/v71/{inventor71,restauro71,parque71}`)
Inventor (uma invenção por ano), restauro de carros e motos do catálogo e o parque de diversões, semana a semana ou o ano de uma vez.

### 2.4 Reality, desafios e aparelho (`motor/v71/{reality71,desafios71}`, `ui/pwa`)
Três programas novos; oito Vidas Desafio e oito peças; cópia de tudo num arquivo; aviso de versão nova no app.

### 2.5 Ator e diretor (`motor/v71/{ator71,diretor71}`)
Vinte defeitos corrigidos; o papel e o filme se jogam; três portas para dirigir sem convite; ator mirim.

### 2.6 Profissões
Exame de 97 trilhas em `docs/notas/vida71-estudo/exame-profissoes.md`: portas de entrada, ações de outro ofício, dinheiro que sumia, ofício que acabava com trabalho andando, cenas e datas. Jogo novo para as mais fracas, em sete famílias:
- **Investigação** (`investigar71`): inquérito, plantão e laudo.
- **Oficina, estrada e obra** (`oficina71`): mecânico, caminhoneiro, motorista de ônibus, marceneiro, pedreiro, eletricista e encanador.
- **Ateliê** (`atelie71`): tatuador, fotógrafo, ilustrador, artesão, beleza e costura.
- **Turma e cozinha** (`turma71`, `forno71`, motor comum em `fio71`): personal, dança, música, escolinha, cozinheiro, padeiro e confeiteiro.
- **Escritório** (`escritorio71`): 17 ocupações em oito pacotes.
- **A lida** (`lida71`): cuidado, prédio, pesca e campo.
- **Ofícios de passagem** (`oficioPassagem71`): casos novos para loja, telemarketing, posto, logística, fábrica, entregas e rua.

### 2.7 Amizades (`sistemas/amigos71`, `v71/amigos71`)
Um cartão, um botão para todos e contato de todo ano. A mensagem do ano passa a contar na virada.

### 2.8 Épocas, moeda e nomes
Escola, cursos, carteira, Forças Armadas, dívida, empregadores e nomes de ofício conforme o ano; valores na moeda da vida; clubes fora do Brasil; `vida71_reaisFixos` impede "R$" escrito à mão.

## 3. Achado e corrigido no caminho
- A mesma semente dava vidas diferentes conforme a ordem em que a rede entregava os pacotes.
- O parque quebrava em 8% das vidas com a gerência e em todas as que ficavam sem ordem.
- Um humorista que mudava de emprego com um caso aberto derrubava a lista de casos.
- Quem dividia a casa era contado errado até o ano seguinte quando alguém saía no fim da virada.
- Faltar trabalho miúdo encerrava a carreira do diretor no meio de uma filmagem.
- Os avisos do escritório no Hoje levavam a Pessoas; o ateliê não avisava. Quem trabalha por conta perdia o ofício no meio de um trabalho.
- O prêmio grande de cinema saía igual para quem jogava bem e para quem escolhia ao acaso.
- Um filme deixado seis anos sem andar se perde, de propósito, com texto.

## 4. Verificação
- Suíte completa (562 arquivos em 36 lotes) em `073e58d1`: 5.699 testes passaram, 17 falharam em 16 arquivos e 13 são pulados por marca. Nenhuma falha era do jogo: tempo esgotado (1 núcleo), testes que supunham algo da vida sorteada, o Triciclo Chaleira (primeira moto exclusiva) fora da lista, e uma regra antiga (cena de escritório para professor). Os arquivos que falharam foram ajustados e repetidos, e passaram.
- O que mudou depois da suíte (abertura, renda de filme, escada do cargo recolhida, caderno do cuidador, lugar do intercâmbio) foi testado só nos arquivos que toca.
- Tipos (`tsc`): sem erro.
- Build: abertura de 6.073 KB de JS (5.885 na 70; chegou a 13.119). `extrasTodos71` importa todo o conteúdo e tinha caído no pacote `motor`; `sistemas/ambiente` puxava `motor-textos`; `cinema71` puxava a v44; `v70/desafios70` fechava ciclo com a 71. `scripts/pacotes-ciclo.mjs` mostra os mesmos três ciclos da 70.
- O pacote servido não abria (sem tela em 90 s) antes dessa correção, e nenhum teste comum via: abrir sempre o `dist` no navegador antes de entregar.
- Navegador, pacote servido, celular: tela inicial, vida salva, um ano vivido e duas Vidas Desafio, sem erro. Trabalho visto em dez vidas (claro, escuro, computador, França, Japão).
- Medidas: nome sujo aos 30 anos, 14 de 58 vidas (19 de 60 na 70); com filhos até os 60, 7 de 40 (3 de 40 na 70).

## 5. Limites conhecidos
- "Cuidar" de um parque com um brinquedo só fecha no vermelho todo ano; a tela avisa.
- O exame das profissões usou uma vida por trilha: mostra defeito, não média.
- Parte das datas e dos nomes de ofício antigos é aproximada; está marcada em `docs/notas/FONTES-71-*.md`.
- Idade mínima de trabalho: 16 anos em todas as épocas (pergunta em aberto para o usuário).
- Prêmio grande (20 vidas por caminho, Brasil): ator 4 jogando bem e 0 ao acaso; diretor 1 e 0, abaixo da meta de 2 a 4 (a conta sobre as notas dá 2,2). O prêmio pequeno do ator ainda não separa quem joga bem (6 e 6).
- "O sindicato" do filiado tem 3,08 alturas de celular; "O emprego" de quem tem tela própria tinha 3,9 antes de recolher a escada do cargo (não medido de novo).
- Professores de tênis, natação, atletismo e lutas não ganharam jogo próprio.
- Primeiro ano de emprego, 300 contratações: 17 demissões na 71 e 22 na 70.

## 6. Teste local
`C:\Daniel\vida-teste-71\ABRIR-TESTE.cmd` (http://localhost:5176/): serve o pacote final só neste computador. O APK da 71 ficou para outro dia, a pedido; o site segue oferecendo o da 70.
