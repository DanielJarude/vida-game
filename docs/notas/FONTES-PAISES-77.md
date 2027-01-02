# Fontes: Dinamarca, Irlanda, Áustria, Tchéquia, Sérvia, Moçambique, Cabo Verde, Argélia, Etiópia, Vietnã, Malásia e Panamá (VIDA 77)

Consultas de 1 e 2/1/2027. Perfis em `src/motor/mundo/paises/europa-77.ts`, `africa-77.ts` e `asia-americas-77.ts`.

## O que foi lido na página

| Assunto | Fonte | Usado em |
|---|---|---|
| Imposto e contribuição do empregado: todos menos a Argélia | [PwC Worldwide Tax Summaries](https://taxsummaries.pwc.com/), páginas de 2026 | `trabalho.contribuicao`, `impostoRenda` |
| Clubes e cidades: DK, IE, AT, CZ, RS | Wikipédia em inglês, temporadas de 2026 e 2026–27 | `esporte.clubes` |
| Clubes e cidades: DZ, VN, MY (2025–26), ET (2024–25), PA (Liga LPF) | Wikipédia em inglês | `esporte.clubes` |
| Clubes de MZ e CV | Wikipédia (Moçambola; Cape Verdean Football Championship) | `esporte.clubes`. A cidade de alguns clubes não está na página |
| Quem tem serviço militar obrigatório | Wikipédia, tabela de "Conscription" | `militar.servico` |

A Wikipédia é fonte secundária. Serve para clube, cidade e data; não deve ser tratada como texto de lei.

## Visto só no resumo de uma busca (a página não foi aberta)

| País | Dado | De onde |
|---|---|---|
| Dinamarca | 11 meses de serviço, homens e mulheres | Forsvaret e Reuters, 2026 |
| Áustria | 6 meses de quartel ou 9 de serviço civil | Euronews, 2026 |
| Argélia | 12 meses | World Population Review; **outra lista diz 18** |
| Moçambique | 2 anos, e 5 desde a lei de dezembro de 2023 (6 nas forças especiais) | Club of Mozambique |
| Cabo Verde | 14 meses (Decreto-Legislativo 6/93) | preâmbulo de ato de 2025; **a Wikipédia diz 24** |
| Vietnã | 2 anos, seletivo | Wikipédia, "Military service" |
| Sérvia | 75 dias, começo anunciado para março de 2027 | imprensa. As fontes não confirmam a lei aprovada: o jogo deixa o serviço voluntário |
| Argélia | 9% do empregado na CNAS, imposto até 35% | guias fiscais de 2025. A isenção de 30.000 dinares não foi confirmada |

## Salário mínimo

| País | No jogo | Origem |
|---|---|---|
| Dinamarca, Áustria, Etiópia | nenhum | não há mínimo nacional na lei (Wikipédia) |
| Irlanda | 2.146 | 12,70 euros por hora em 2024 |
| Tchéquia | 18.900 | 2024 |
| Sérvia | 64.554 | conta do jogo a partir de 271 dinares líquidos por hora em 2024 |
| Moçambique | 9.497 | indústria transformadora, abril de 2024 |
| Cabo Verde | 15.000 | WageIndicator, 2024 |
| Argélia | 20.000 | valor antigo; em 2026, 24.000 |
| Vietnã | 4.410.000 | região II em 2024, **não conferido** (a busca trouxe a tabela anterior) |
| Malásia | 1.500 | 2024 |
| Panamá | 600 | meio da faixa de 326 a 971 dólares |

## Não conferido (conhecimento geral)

- As regras de herança, de cidadania e de aborto, as idades de trabalho, escola e carteira, e as idades dos cargos.
- As datas de eleição de depois de 2026 são a conta do intervalo de cada mandato.
- Os perigos naturais de cada país (enchente, calor, seca, terremoto, tempestade) em `perigos71.ts`.
- As proporções de população e de religião são aproximadas. Os custos e salários de cada região são estimativas do jogo.
- O casamento entre pessoas do mesmo gênero: permitido na Dinamarca, na Irlanda e na Áustria.

## Simplificações

- **Etiópia e Malásia:** o segundo nome costuma ser o do pai. O jogo usa como sobrenome da família.
- **Malásia:** para muçulmanos a partilha é a islâmica, e a convivência sem casar tem regra própria. O jogo usa a regra civil para todos.
- **Vietnã:** o jogo escreve o sobrenome depois do nome. Usa as províncias de depois da fusão de julho de 2025.
- **Dinamarca:** o direito de voto local, a faixa alta de imposto e o imposto de igreja não entram.
- **Panamá:** não tem exército; a farda é a das forças de segurança.
