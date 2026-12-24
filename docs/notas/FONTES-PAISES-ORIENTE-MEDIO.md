# Fontes: Arábia Saudita, Emirados, Catar, Israel, Turquia, Irã, Iraque e Egito (VIDA 68)

Consultas de 23/12/2026. Perfis em `src/motor/mundo/paises/oriente-medio.ts`; conflitos em `src/motor/v68/conflitos68.ts`.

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

## O que NÃO foi conferido na fonte nesta rodada

Estes dados vêm de conhecimento geral e precisam de conferência antes de serem citados como fato:

- salário mínimo de Israel (2026), da Turquia (2024), do Irã (1402), do Iraque e dos emiradenses no setor privado;
- os 4.000 SAR do Nitaqat (a busca não devolveu o número);
- idades e tempos de aposentadoria de todos os oito;
- seguro-desemprego de todos os oito;
- regras de sucessão (artigos citados nos comentários);
- idades de direção, de trabalho e de escola obrigatória;
- calendário eleitoral e idade mínima dos cargos;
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
- **Convocação:** as chances (`convocacao`) são calibração do jogo.
- **Casamento:** a regra vale para o pedido de casamento. A criminalização é dita no texto e não gera processo no jogo.

## Conflitos

- Os reais param em dezembro de 2026. A guerra iniciada em 28/2/2026 seguia aberta nessa data, entre cessar-fogos.
- De 2028 em diante são fictícios, sorteados por mundo, e nunca nomeiam o outro lado.
- Os textos dizem o que a pessoa vive. Não julgam, não contam mortos e não descrevem procedimento.

## Fora desta onda

Cuba e Venezuela não têm dado econômico do Banco Mundial no catálogo, e o motor exige esse dado para um país ser vivido.
