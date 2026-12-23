# VIDA 66 — relatório

Estrutura do Manual Mestre §15. Só consta o que foi feito e rodado; o que falta está em "Pendências".

## 1. Escopo
Pedido: mais carreiras, veículos e coisas para comprar; corrigir a transferência; fachada e compra avulsa de caminhões e ônibus; tirar agência e estrada do meio de outras carreiras; auditoria geral com correção; expandir as mecânicas existentes.
Subagentes autorizados pelo usuário só para esta versão: três em uso (esporte e trabalho; dinheiro, bens e negócios; telas). Um quarto (vida, família, justiça, épocas) foi recusado pelo controle de permissões; essa área foi auditada pelo agente principal.

## 2. Conteúdo novo
- **Carreiras** (modelo: Mesa + Escada): cabine e comando de avião, trilhos, turismo, eventos, bar, bombeiro civil, dublagem, serviço social, biologia. Cursos e licenças próprios.
- **Veículos**: modelos novos e os tipos motorhome, quadriciclo, patinete, barco de pesca e catamarã.
- **Coisas**: quinze novas com uso, desenho, medida, cômodo e ano de chegada; uso novo para outras que já se vendiam. Cinco das quinze aprovadas (churrasqueira, máquina de café, saxofone, pingue-pongue, fliperama) já existiam e foram trocadas por batedeira, horta, prancha de remada, ukulele e máquina de escrever.

### Expansões do agente principal (itens 19 a 22 da lista aprovada)
Antes de implementar, conferiu-se que seletivas, torcida, franquia, netos e cirurgia já tinham uma primeira camada da VIDA 62: aprofundou-se, sem duplicar.
- **Carreiras novas na família** (`sistemas/filhos.ts`): três cursos superiores, três técnicos e dois de ofício. Os índices antigos de `CURSOS_NPC` não mudam (ficam guardados no save); uma pessoa em dez vai para um curso novo, de 1975 em diante.
- **Casa cheia** (`conteudo/acontecimentos66Netos.ts`): `neto66_domingo`, `_poupanca`, `_dezoito`, `_morar`, `_saiu`, `_outros`.
- **Tratamento longo** (`conteudo/acontecimentos66Saude.ts`, `sistemas/saude.chanceDeRemissao66`): seis etapas do câncer e uma das crônicas. As chances são regra do jogo, não dado médico.
- **"De novo?" por pessoa** (`conteudo/motor.ts`, `v44/laco/laco44.ts`): a decisão guarda com quem foi e a resposta; saves antigos seguem com a frase genérica.
- Teste: `vida66_exp_familia.test.ts` (12). Vizinhos: 51 e 60 passaram, em dois lotes; simulador de um minuto sem achados.

### Expansões dos agentes (itens 1 a 18 da lista aprovada)
**Esporte e trabalho** (`motor/v66/esporte`, `motor/v66/trabalho`; teste `vida66_exp_esporte`, 19)
1. Atleta sem clube: forma, interesse e prazo; três treinos, testes em clubes reais, divisão menor com cláusula de saída. Recusar uma proposta não encerra mais a carreira.
2. Empréstimo: meta combinada, ligação do clube dono, conta no fim da temporada e volta no calendário.
3. Capitania: briga do ano, pauta com a diretoria, salário atrasado abaixo da elite.
4. E-sports: um pedido de contraproposta.
5. Promoção com plano: três metas, com o que falta em cada uma.
6. Seletivas: 4 a 7 situações por etapa em oito esportes; quatro tentativas seguidas sem repetir (20 vidas por esporte).
7. Torcida: o alvo da emboscada e o que cada um traz nos anos seguintes.

**Dinheiro e bens** (`motor/v66/dinheiro`; testes `vida66_exp_dinheiro`, 26, e `vida66ExpDinheiroTelas`, 5)
8. Seguro por veículo. 9. Caminhão e ônibus na frota da transportadora, contados uma vez só no patrimônio. 10. Inquilino escolhido, com contrato e renovação. 11. Acordo de dívida à vista, em 12 ou em 48 vezes. 12. Barco e motorhome por temporada. 13. Rede de franquias e concorrente com nome.
Falência em 400 negócios de até 12 anos, mesmo sorteio: 2 fechados antes, 2 depois sem responder, 2 depois respondendo. O efeito da rede de franquias na falência não foi medido.

**Celular e telas** (`ui/v66/telas`; teste `vida66ExpTelas`, 16)
14. E-mail com "Esperando você" e "Respondidos". 15. Instagram em grade, TikTok um por vez, YouTube em lista, X em fio; Facebook, Twitch e OnlyFans seguem em cartões. 16. Resposta no cartão do Agora. 17. "Ver onde foi" nos últimos avisos. 18. Tatuagem de pescoço no retrato.
Também: a 1440 px, Eu, Pessoas e Dinheiro tinham metade da tela vazia (classe `.inicio31` compartilhada com a abertura); corrigido em `v59.css` e `visual31.css`.

## 3. Problemas achados e corrigidos na auditoria da vida
| Gravidade | Problema | Causa | Correção |
|---|---|---|---|
| Alta | Morto por serviço do crime seguia na casa e no casamento | só `vivo` mudava | `luto.encerrarLacosDoMorto` |
| Alta | O alvo sorteado podia ser o par atual | filtro sem o romance | só ex ou sem romance |
| Média | Preço sem moeda em 17 textos de decisão | número cru | `dinheiro()` |
| Média | "Já dava para votar" aos 18 em 1923 | frase única | texto por época |
| Média | Celular em 1965, tarifa brasileira de internet em Londres | texto sem época ou país | `celularNaEpoca`, texto `fora` |
| Média | Bodas no ano do casamento; "1 de casamento" para viúvo de meses | mínimo 1 e arredondamento | anos completos até a morte |
| Média | Salário do contrato diferente do anúncio (81 de 365 cargos batiam) | sorteio só na contratação | `salarioDaVaga66`, o mesmo nos dois |
| Média | Prisão e vila militar apagavam o aluguel atrasado | moradia trocada sem acerto | `acertarAluguelAtrasado` |
| Média | Resultado das ações não passava pela peneira de época | só a decisão e a biografia passavam | `textoDaEpoca` em `acoes.executar` |
| Média | Corte suprema julgando aplicativo e SUS antes de existirem | casos sem data | `desde` em `CASOS41` |
| Baixa | Proximidade acima de 100 | soma sem teto | teto |
| Baixa | Espaço duplo, "para para", "1 anos", concordância | montagem do texto | corrigidos |

Ferramenta nova: `src/motor/__tests__/vida66_audit_vida.test.ts` vive vidas ao acaso (11 lugares e épocas) e cobra coerência a cada ano. `SIM66=<segundos>` alonga; `SIM66_S` escolhe as sementes.

## 4. Fontes e estimativas
- Motorhome com CNH B até 6.000 kg: [Lei 12.452/2011](https://www.planalto.gov.br/ccivil_03/_Ato2011-2014/2011/Lei/L12452.htm).
- Patinete: [Resolução Contran 996/2023](https://www.lex.com.br/resolucao-contran-no-996-de-15-de-junho-de-2023).
- Bombeiro civil: [Lei 11.901/2009](https://www.planalto.gov.br/ccivil_03/_Ato2007-2010/2009/Lei/L11901.htm).
- Não confirmados em fonte: circulação de quadriciclo em via pública, exigência atual do curso de comissário, regra do guia de turismo.
- Estimativas: salários, mensalidades, notas de corte, preços das coisas e anos de chegada.

## 5. Conferência na versão final
- Chrome a 390 e 1440 px, vidas `adulto` e `atleta`: Hoje, Eu, Dinheiro, Carreira e Pessoas abrem, sem erro e sem rolagem lateral.
- Compra pela tela a 390 px: Compras › Veículos › Caminhões e ônibus › comprar à vista › aparece em Patrimônio › Garagem, sem abrir empresa.
- Transferência pela tela a 390 px: jogo de janeiro pelo Flamengo, proposta do Coritiba aceita, os jogos de abril em diante são do Coritiba (clássico contra o Paraná Clube) e o de janeiro segue marcado "pelo Flamengo".
- Pacotes: `v66` sem regra própria deixava o site em branco (visto pelo agente de telas); regras em `vite.config.ts`. `pacotes-ciclo.mjs` ainda mostra três ciclos, que não impedem a abertura.

## 6. Limites conhecidos
- Clube, equipe e organização de e-sports fora do Brasil: os valores são de tabela e não convertem para a moeda da vida na compra, na venda e no patrimônio. Aberto.
- Instagram: os anos de story, álbum e vídeo são de memória.
- Convites respondidos antes da VIDA 66 não aparecem em "Respondidos".
- Não auditados: seleção como técnico, concurso até a posse, agência em detalhe, Safari e Firefox, importar e exportar.
- Capturas: em pasta temporária da sessão, não no repositório.

## 7. Suíte completa
Rodada em 24 pedaços. As primeiras tentativas foram interrompidas por falta de memória do computador, sem resultado.
Defeitos achados e corrigidos: aquário, rede, horta, batedeira e máquina de costura sem ambiente ou categoria na loja da casa; o cartão de resposta no Agora não passava a espécie ao retrato.
Testes antigos ajustados a mudanças intencionais: seletores que confundiam o botão com a estrela dos atalhos (agora com o nome da ação); 61 lugares na cidade; a indicação da categoria D (loja de caminhões e ônibus); "1 vitória" no singular; a entrada de Eventos sem exigência de curso; o álbum de `vida30Vida`, que a vida simulada já podia ter vivido; as saídas de `t61_alvo`.
O pedaço 23 passou do limite de 25 minutos por causa de `vida57_familia`: o arquivo vivia 300 vezes a mesma vida e pedia uma pessoa viva aos 88 anos, que nenhuma de 120 vidas alcançou (nem na VIDA 65 nem na 66). O teste agora reaproveita a vida e envelhece a partir dos 70: 11 casos em 47 s.
Na investigação, VIDA 65 e 66 foram comparadas: ritmo por ano igual; chegam aos 74 anos 64 de 177 vidas (65) e 59 de 174 (66), diferença dentro do acaso.
Resultado: depois das correções, todos os arquivos passaram (os que falharam foram repetidos à parte; a bateria não foi refeita inteira do zero).
