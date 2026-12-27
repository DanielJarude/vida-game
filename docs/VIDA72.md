# VIDA 72 · A relação com as pessoas

Aprovada em 26/12/2026 pela prévia. Publicação autorizada em 27/12/2026.

- `src/motor/v72/dados/`: os textos, num formato curto (explicado em `v72/roteiro72.ts`). Mais de 370 conversas, mais os momentos, as visitas, as histórias entre duas pessoas, o laço por tipo de relação e os costumes.
- `src/motor/v72/gente72.ts`: as regras. Estado opcional em `v.pessoas72` (ids e índices, nunca texto).
- `src/motor/sistemas/parentes72.ts`: a vida do irmão conforme a casa de origem, a casa de quem joga e a relação entre os dois.
- `src/ui/v72/Gente72.tsx`: as telas.

Regras: uma conversa, um momento ou uma visita só acontece uma vez com cada pessoa; o que se viu há pouco com alguém espera antes de aparecer com outra pessoa. Um texto que cita o que não existe na vida (ou na época) não entra. Duas conversas e dois momentos por ano com cada pessoa.

Entre vidas: `conversas72` nas estatísticas do aparelho guarda os ids já vistos; a vida nova nasce com eles em `pessoas72.antes`, e o inédito vem primeiro. Medido: duas vidas de 50 anos, uma conversa por ano, sem repetir (par, irmão, amigo, filho, mãe); com as duas conversas de todo ano, uma vida inteira sem repetir.

Testes: `vida72_duasVidas`, `vida72_gente`, `vida72_repetir` (quinze anos sem repetir, doze relações, três épocas) e `vida72_saves`.
