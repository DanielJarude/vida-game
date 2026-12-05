# VIDA 40.3 · relatório da entrega

Base: 3d4bb4e (VIDA 40.2, publicada). Worktree: `~/vida-trabalho/v40`. Notas: `src/ui/novidades.ts` (versão 40.3).
Trabalho feito por um agente só, em sequência, sem subagentes.

## 1. Pedido

1. Mais torcidas organizadas por clube, sobretudo no Brasil (exemplo dado: Palmeiras com Mancha, Savóia e outras).
2. Polícia, bombeiros e militares melhores no mundo todo, com:
   - tipos de polícia;
   - missões e situações;
   - Marinha, Exército e Aeronáutica separados;
   - nomes e contexto de cada país.
3. As armas da 40.2 eram genéricas e sem cor. O pedido: mais tipos, uso real e equipamentos que sirvam para alguma coisa.

## 2. O que foi feito

### Torcidas (commit 6f7d857)

**Grupos**
- `dados40/torcidas40.ts` passou a ter vários grupos por clube.
- Grupos com ano conferido:
  - Charanga Rubro-Negra (1942);
  - Torcida Jovem do Flamengo (1967);
  - Gaviões da Fiel (1969);
  - TUP (1970);
  - Raça Rubro-Negra (1977);
  - Mancha Verde (1983);
  - Dragões da Real (1984);
  - Pavilhão Nove (1990).
- Grupos com existência confirmada mas ano não conferido entram a partir de 2000:
  - Brasil: Savóia, Pork's, Camisa 12, Estopim da Fiel, Força Flu, Guarda Popular e outros;
  - fora do Brasil: grupos de Portugal e da Espanha.
- A Jovem do Sport vira a Jovem do Leão em 2023.

**Escolher e trocar de grupo**
- Ao entrar, escolhe-se o grupo.
- Também é possível trocar para outra organizada do mesmo clube, com custos:
  - fica só parte da reputação;
  - o cargo volta a ser de membro comum;
  - metade dos amigos se perde;
  - é preciso esperar 24 meses para trocar de novo;
  - quem é presidente não pode trocar.

**O que muda entre grupos**
- O porte do grupo muda a subida de cargo e o caixa da presidência.
- Grupos do mesmo clube:
  - podem disputar entre si (12% ao ano);
  - podem fazer mosaicos juntos (10% ao ano).
- Se um grupo é extinto, os membros vão para a sucessora ou para outro grupo do mesmo clube.

### Farda (commit 750ed88)

**Polícia e bombeiros fora do Brasil**
- Nova carreira `policia` em 27 países: aluno → policial → sargento → inspetor → comissário.
- Cada país tem o nome dos próprios postos (`dados/fardaNomes403.ts`). Exemplos:
  - constable;
  - gardien de la paix;
  - agente da PSP;
  - carabineiro;
  - junsa.
- A PM continua só no Brasil.
- Fora do Brasil, os bombeiros são civis e têm o nome local.

**Unidades**
- São cerca de 45 unidades (`v40/farda/dadosFarda403.ts`), cada uma com época, tempo de corporação e curso de seleção.
- No Brasil:
  - Radiopatrulha, ROTA, GATE, BOPE, COT, Delegacia da Mulher;
  - CIGS, Brigada Paraquedista, Esquadrilha da Fumaça, PROANTAR.
- Fora do Brasil: SWAT, GIGN, RAID, GSG 9, NOCS, GIS, GEO, SAS, Royal Marines e outras.

**Missões**
- Há cerca de 70 missões. Cada uma tem risco e chance de ferimento.
- As escolhas têm quatro tipos: herói, cauteloso, corrupção e excesso.
- Consequências:
  - elogios e medalhas por mérito (com 3, 7 e 12 elogios);
  - ferimentos e afastamento;
  - corregedoria e processo administrativo;
  - processo na Justiça;
  - expulsão, com 3 ou mais processos administrativos.
- O limite é de 8 ocorrências marcantes por ano.

**Envios e Forças**
- Envios conforme a época: FEB, Suez, Haiti, Líbano, Operação Acolhida, Malvinas (Reino Unido e Argentina), Guerra Colonial e 25 de Abril, Argélia, Sahel, Golfo, Afeganistão, Iraque, Tōhoku, DN-III e missões da ONU.
- Envio para guerra: estresse, possível ferimento, medalha de campanha e o fato `veterano_guerra403`.
- Antes de se alistar, a pessoa escolhe entre Marinha, Exército e Aeronáutica (com o nome de cada país). A escolha vale para o alistamento e para o concurso de carreira.
- Tela: `ui/v40/Farda403.tsx`, dentro de Trabalho.

### Armas (commit 354cf1d)

**Modelos**
- 20 modelos, cada um com calibre, época, formato, modalidades do clube, uso em caça (pequena ou grande) e defesa. Exemplos:
  - revólveres .38, .357 e .22, e a garrucha;
  - pistolas .380, 9 mm, .40, .45 e .22;
  - espingardas 12 (de bomba e dupla) e 36;
  - carabina .308 com luneta, carabina .22 e Winchester "papo-amarelo";
  - semiautomática, Mauser de coleção e três armas de pressão.
- 13 acabamentos, cada um com cor e preço próprios:
  - oxidado, inox, niquelado, bicolor;
  - FDE, oliva, grafite;
  - cerakote azul, vermelho e bronze;
  - nogueira, madeira clara, latão.
- Cada modelo tem um desenho colorido por formato (`ui/ilustracao/armas403.ts`).

**A lei por modelo**
- No Brasil:
  - calibres restritos só com CR de atirador, exceto entre 2019 e 2022;
  - a semiautomática só com CR de atirador e só entre 2019 e 2022;
  - peças de coleção exigem CR de colecionador.
- Fora do Brasil:
  - Reino Unido: armas curtas proibidas desde 1997; semiautomáticas e de bomba desde 1988;
  - Austrália: desde 1996;
  - Japão: armas curtas e semiautomáticas.

**Uso no jogo**
- Clube de tiro:
  - escolhe-se a modalidade (precisão, prático, prato, pressão);
  - na prova, a arma própria e adequada vale +6 e a do clube −6;
  - a luneta, o red dot e o coldre também somam.
- Caça: a caça grande pede calibre certo; luneta, roupa de caça e cevador (javali) ajudam.
- Coleção: peças de coleção se valorizam com o tempo.
- Revenda: as outras armas voltam a 45% do preço.
- Defesa em casa:
  - a pessoa combina antes se vai reagir ou não;
  - a chance de invasão depende da cidade e cai à metade com câmeras;
  - reagir pode dar certo ou terminar em ferimento, prejuízo, arma roubada e processo;
  - sem cofre, a arma pode ser levada.

**Equipamentos de tiro com efeito no jogo**
- luneta, red dot, coldre;
- maleta (sem ela, risco de multa numa blitz);
- kit de limpeza (sem ele, a arma pode travar na prova);
- protetor auricular e óculos (sem eles, o treino cansa mais);
- roupa de caça, cevador.

## 3. Fontes

As fontes completas estão nos cabeçalhos de:
- `dados40/torcidas40.ts`;
- `dados/fardaNomes403.ts`;
- `v40/farda/dadosFarda403.ts`;
- `dados/armas40.ts`.

As principais:
- **Torcidas:** UFF (Esporte e Sociedade), PUC Minas, UFMG, CNN Brasil, flamengo.com.br, UFSC (2024) e Lance!.
- **Polícia, bombeiros e Forças:**
  - CF art. 144 e EC 104/2019;
  - datas da ROTA, GATE, BOPE, COT, DDM, CIGS, Esquadrilha da Fumaça, CAN e PROANTAR;
  - FEB, UNEF, MINUSTAH, UNIFIL e Operação Acolhida;
  - unidades estrangeiras (GIGN 1974, RAID 1985, GSG 9 1972, GEO 1978, NOCS e GIS 1978);
  - guerras e operações por país.
- **Armas:**
  - Lei 9.437/1997, Lei 10.826/2003;
  - Decretos 9.785/2019 e 11.615/2023;
  - Lei 5.197/1967 e IN Ibama 3/2013;
  - Gun Control Act de 1968;
  - leis do Reino Unido (1988/1997), da Austrália (NFA 1996) e do Japão.

## 4. Abstrações assumidas

- A escada de polícia do jogo tem cinco degraus. Cada um recebe o nome do posto mais próximo no país.
- Grupos de torcida com ano não conferido aparecem a partir de 2000.
- Preços de armas e acabamentos, chances das missões e chances de invasão são valores de jogo, não estatísticas.

## 5. Verificação

- **Testes novos** (todos passam):
  - `vida403Farda` (8);
  - `vida403Armas` (7);
  - `vida40Torcida`, atualizado: o Palmeiras de 1980 agora é a TUP.
- **Suíte completa:** 3591 testes passaram e 16 falharam na primeira rodada. Essa rodada correu junto com o build, e todas as 16 falhas foram de tempo. Ao rodar de novo os 12 arquivos sozinhos, com prazo maior, passaram todos menos 3. Esses 3 têm prazo fixo de 60 a 90 s no próprio código (`fechamentoMundo` 4, `motor` agência, `profissao` atleta). Com o prazo aumentado só na hora de rodar, os 3 passam. O `fechamentoMundo` 4 também estoura os 60 s na base, e com prazo maior passa nas duas.
- **Teste antigo que já falhava:** "a arma em casa com criança" (`vida40Armas`) estoura o tempo igualmente na base 3d4bb4e.
- **Correções feitas depois da suíte:**
  - um texto da Esquadrilha da Fumaça usava "decidiu", palavra proibida pela regra de agência;
  - textos da biografia assumiam o masculino ("saiu ferido", "voltou inteiro") e agora flexionam pelo gênero.
- **Typecheck:** limpo.
- **Build:** todos os pacotes abaixo de 800 kB (o maior, `motor`, tem 798,8 kB).
- **Smoke de produção:** 37/37.

## 6. Pendências

- Publicar no site, depois de o usuário aprovar.
