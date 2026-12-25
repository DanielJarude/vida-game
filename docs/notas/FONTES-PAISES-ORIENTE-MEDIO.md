# Fontes: Arábia Saudita, Emirados, Catar, Israel, Turquia, Irã, Iraque e Egito (VIDA 68)

Consultas de 23 e 25/12/2026. Perfis em `src/motor/mundo/paises/oriente-medio.ts`; conflitos em `src/motor/v68/conflitos68.ts`.

## O que foi lido na fonte

| Assunto | Fonte | Usado em |
|---|---|---|
| Imposto e previdência: SA, AE, QA, IL, IQ, EG | PwC Worldwide Tax Summaries, páginas "Individual" (revisões de junho a novembro de 2026) | `trabalho.contribuicao`, `impostoRenda` |
| Indenização de fim de serviço na Arábia | Ministério de Recursos Humanos (HRSD), regulamento do art. 84 | `rescisao` |
| População e estrangeiros na Arábia | GASTAT, Censo de 2022 (via imprensa) | comentário do perfil |
| Clubes e cidades | páginas da temporada 2026–27 de cada liga na Wikipédia em inglês | `esporte.clubes` |
| Serviço militar | páginas "Conscription in..." da Wikipédia em inglês | `militar` |
| Nacionalidade | páginas "... nationality law" da Wikipédia em inglês | `mundo/cidadania.ts` |
| Conflitos de 2015 a 2026 | Wikipédia em inglês: intervenção no Iêmen, guerra em Gaza, guerra dos doze dias, guerra de 2026 | `conflitos68.ts` |

A Wikipédia é fonte secundária. Serve para clube, cidade e data; não deve ser tratada como texto de lei.

## Conferido em 25/12/2026 (VIDA 70)

| País | Serviço militar no jogo | Fonte lida |
|---|---|---|
| Emirados | 11 meses; 36 sem o secundário; mulheres voluntárias, 11 | [The National](https://www.thenationalnews.com/uae/government/2022/05/12/uae-to-reduce-national-service-duty-to-11-months-for-high-school-graduates), 12/5/2022, imprensa. As regras anteriores não são modeladas |
| Catar | 12 | [Qatar Tribune](https://www.qatar-tribune.com/article/119481), sobre a Lei 5/2018, imprensa |
| Israel | homens 30 e mulheres 18; 36 e 24 desde 1968; 32 e 24 desde 2015 | [Wikipédia](https://en.wikipedia.org/wiki/Conscription_in_Israel), secundária; a [Anadolu](https://www.aa.com.tr/en/middle-east/israel-s-netanyahu-plans-to-extend-mandatory-military-service-amid-deepening-troop-shortage/3881115) confirma os 32 atuais. A volta a 36 é proposta. O mês da mudança de 2015 não foi lido |
| Turquia | 18; 12 desde 2014; 6 desde junho de 2019 | [Lei 7179](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.7179.pdf), arts. 3, 5 e 9, para os seis meses e a idade de 20. As durações antigas vêm da Wikipédia e **divergem**: [em inglês](https://en.wikipedia.org/wiki/Conscription_in_Turkey), 18 até 2000, 12 em 2001 e 6 em 2014; [em alemão](https://de.wikipedia.org/wiki/Grundwehrdienst), de 15 para 12 em 2014. O jogo não modela o intervalo de 2001 a 2013. O mês pago (bedelli) não é modelado |
| Irã | 21 | [Jam-e Jam](https://jamejamonline.ir/006bMN): 24 na lei, 21 em zona comum, menos em zona de fronteira ou de conflito |
| Egito | 24 com o médio; 36 sem ele; 12 com o superior | [Lei 127/1980](https://www.mohamah.net/law/?p=47300), arts. 3 e 4 (reprodução). O técnico pós-médio, 18 meses, não é modelado |

- **Turquia, mínimo de 2024 (20.002,50 brutos):** [tabela do Ministério do Trabalho](https://csgb.gov.tr/Media/pbqphfb4/2024-asgari-ücret.pdf). Confere.
- **Israel (6.443,85 desde 1/4/2026) e Catar (1.800):** lista da Wikipédia, secundária. Conferem.
- **Iraque, mínimo:** a mesma lista diz 250.000 (2014); o jogo usa 350.000. **Divergência aberta**, não mudada.
- **Turquia:** [Constituição](https://www.constituteproject.org/constitution/Turkey_2017): deputado aos 18, por cinco anos (76 e 77). Confere. A escola primária é obrigatória (42); a idade de 17 não foi conferida.
- **Egito:** [Constituição](https://www.constituteproject.org/constitution/Egypt_2019): deputado aos 25, por cinco anos (102 e 106), confere. A escola é obrigatória até o fim do secundário (19): o jogo dizia 15 anos, **corrigido** para 18.
- **Iraque:** [Constituição](https://www.constituteproject.org/constitution/Iraq_2005): nacionalidade pelo pai ou pela mãe, dupla nacionalidade (18) e mandato de quatro anos (56). Confere.
- **Idade mínima de trabalho declarada à OIT** (Wikipédia, secundária): SA, AE, IL, TR e IQ 15; QA 16; EG 14. O jogo usa 15 no Egito; não foi mudado, porque a lei nacional não foi lida.
- **Aposentadoria** ([Wikipédia](https://en.wikipedia.org/wiki/Retirement_age), secundária), homens e mulheres: SA 60, IL 67 e 64 (sobe a 65 até 2032), TR 62 e 60 e meio (65 em 2048), EG 60: compatível com o jogo. **Divergem, sem mudança:** IR 60 e 55 (o jogo usa 62 e 55), IQ 60 (63 e 58) e AE 65 (50, a regra dos cidadãos).

## O que NÃO foi conferido na fonte nesta rodada

Estes dados vêm de conhecimento geral e precisam de conferência antes de serem citados como fato:

- salário mínimo do Irã (1402), do Iraque e dos emiradenses no setor privado;
- os 4.000 SAR do Nitaqat (a busca não devolveu o número);
- tempos de contribuição para a aposentadoria e a idade no Catar, em fonte oficial;
- seguro-desemprego de todos os oito;
- regras de sucessão (artigos citados nos comentários);
- idades de direção, de trabalho e de escola obrigatória;
- calendário eleitoral e idade mínima dos cargos (fora da Turquia e da Câmara do Egito); a tradução lida do art. 251 egípcio, sobre a idade do senador, parece ter erro;
- as datas dos conflitos anteriores a 2015 e as da Síria, do Sinai e do Estado Islâmico;
- as proporções religiosas e as origens das famílias, que são ordens de grandeza;
- a proibição de casal não casado morar junto na Arábia, no Catar e no Irã (nos Emirados deixou de ser crime em 2020);
- as listas de nomes, que são de nomes comuns, sem frequência estatística.

## Fontes em conflito

- **GOSI, quem entrou depois de 3/7/2024:** 9,5% em duas fontes e 10% em outras duas. O jogo usa o regime antigo (9,75% com o SANED), que a PwC confirma.

## Abstrações declaradas

- **Herança islâmica:** a lei dá partes diferentes a filho e filha. O jogo reparte por igual e não modela a diferença.
- **Inflação e paridade:** Turquia e Egito usam o salário mínimo de 2024 e o Irã o de 2023, o ano da paridade do catálogo. O valor de 2026 contra a paridade antiga aumentaria o poder de compra por engano.
- **Egito, eleições:** o presidente tem calendário próprio e fica fora do jogo.
- **Israel:** a dispensa por religião e a não convocação da maioria dos cidadãos árabes não são modeladas; a Lei do Retorno também não.
- **Duração do serviço:** o jogo anda de doze em doze meses. A pergunta da baixa vem na primeira virada depois do fim, com a data certa da saída; o soldo e a rotina daquele ano contam inteiros.
- **Convocação:** as chances (`convocacao`) são calibração do jogo.
- **Casamento:** a regra vale para o pedido de casamento. A criminalização é dita no texto e não gera processo no jogo.

## Conflitos

- Os reais param em dezembro de 2026. A guerra iniciada em 28/2/2026 seguia aberta nessa data, entre cessar-fogos.
- De 2028 em diante são fictícios, sorteados por mundo, e nunca nomeiam o outro lado.
- Os textos dizem o que a pessoa vive. Não julgam, não contam mortos e não descrevem procedimento.

## Fora desta onda

Cuba e Venezuela não têm dado econômico do Banco Mundial no catálogo, e o motor exige esse dado para um país ser vivido.
