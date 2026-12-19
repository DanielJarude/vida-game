/**
 * VIDA 57 · fechamento: a tela final conta o que é novo. Uma linha para cada sistema da 57 que deixou marca nesta vida
 * (a estrada, as viagens, o nome, a família, a velhice, a fé, a cidade, o corpo). Só o que está guardado na vida: nada
 * é inventado aqui, e a vida que não passou por um sistema não ganha linha dele.
 */
import type { Vida } from '../../tipos';
import { leituraDoPassaporte } from '../../sistemas/passaporte';
import { nomeLugar } from '../../dados/lugares';
import { ROTINAS57 } from '../velhice/velhice57';

const vezes = (n: number, um: string, varios: string) => (n === 1 ? um : `${n.toLocaleString('pt-BR')} ${varios}`);

export function emNumeros57(v: Vida): string[] {
  const out: string[] = [];
  const estrada = v.estrada57;
  if (estrada?.veiculos.length) {
    const km = estrada.veiculos.reduce((a, x) => a + x.km, 0);
    out.push(`Na estrada: ${vezes(estrada.veiculos.length, 'um veículo de trabalho', 'veículos de trabalho')} na garagem, com ${Math.round(km).toLocaleString('pt-BR')} km rodados.`);
  }
  // VIDA 59: todas as viagens da vida (o registro do passaporte), e não só as feitas pela tela nova.
  const viagens59 = Math.max(v.viagem57?.feitas ?? 0, leituraDoPassaporte(v).viagens);
  if (viagens59) out.push(`Fez ${vezes(viagens59, 'uma viagem', 'viagens')}${Object.keys(v.viagem57?.voltar ?? {}).length ? ` e ficou com vontade de voltar a ${vezes(Object.keys(v.viagem57!.voltar).length, 'um lugar', 'lugares')}` : ''}.`);
  const contratos = v.contratos57?.contratos.length ?? 0;
  if (contratos) out.push(`Morreu com ${vezes(contratos, 'um contrato de imagem', 'contratos de imagem')} em vigor.`);
  if (v.jogos57?.volta) out.push(`A última volta de um torneio pela seleção, em ${v.jogos57.volta.ano}: ${v.jogos57.volta.tipo === 'festa' ? 'com festa na rua' : v.jogos57.volta.tipo === 'aplauso' ? 'com aplauso' : 'com cobrança'}.`);
  const fam = v.familia57;
  if (fam?.testamento) out.push(`Deixou testamento em cartório${fam.testamento.versoes > 1 ? `, mudado ${vezes(fam.testamento.versoes - 1, 'uma vez', 'vezes')}` : ''}.`);
  if (fam?.cuidador && v.pessoas[fam.cuidador.filho]) out.push(`Na velhice, ${v.pessoas[fam.cuidador.filho].nome} veio cuidar.`);
  else if (fam?.ninguemVeio) out.push('Na velhice, nenhum filho veio cuidar.');
  const anos = Object.entries(v.velhice57?.anos ?? {}).sort((a, b) => (b[1] ?? 0) - (a[1] ?? 0))[0];
  if (anos && (anos[1] ?? 0) > 0) out.push(`Os dias da aposentadoria: ${vezes(anos[1] ?? 0, 'um ano', 'anos')} de "${ROTINAS57.find(r => r.id === anos[0])?.nome ?? anos[0]}".`);
  const fe = v.fe57;
  if (fe?.anos) out.push(`Frequentou a mesma comunidade de fé por ${vezes(fe.anos, 'um ano', 'anos')}${fe.anosDeServico ? `, ${vezes(fe.anosDeServico, 'um deles', 'deles')} servindo` : ''}.`);
  const marcas = v.cidade57?.marcas ?? [];
  if (marcas.length) out.push(`Deixou marca ${marcas.length === 1 ? `em ${nomeLugar(marcas[0].municipioId)}: ${marcas[0].nome}` : `em ${vezes(new Set(marcas.map(m => m.municipioId)).size, 'uma cidade', 'cidades')}: ${marcas.slice(0, 3).map(m => m.nome).join(', ')}`}.`);
  const sequelas = v.saude57?.sequelas?.length ?? 0;
  if (sequelas) out.push(`Carregou ${vezes(sequelas, 'uma sequela', 'sequelas')} de lesão pelo resto da vida.`);
  return out;
}
