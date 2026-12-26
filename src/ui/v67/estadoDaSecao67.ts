/** VIDA 67 · a frase de cada seção: o estado DAQUELE assunto (antes, toda seção de Dinheiro e lugares dizia onde se mora). Só leitura. */
import { todasAsPropriedades } from '../../motor/v18/rural/fazenda18';
import type { Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { nomeLugar } from '../../motor/dados/lugares';
import { balanco, orcamento, seguranca } from '../../motor/sistemas/dinheiro';
import { naEstrada70, semCasa70 } from '../../motor/sistemas/estrada70';
import { torcidaAtiva40 } from '../../motor/sistemas/torcida40';
import { dinheiroCurto } from '../leituraMaterial';
import type { SecaoTempo, SecaoVida } from '../navegacao';


export function estadoDaSecao67(v: Vida, s: SecaoVida): string {
  const i = idade(v), conta = `${dinheiroCurto(Math.round(v.financas.conta))} na conta`;
  switch (s) {
    case 'casa': return semCasa70(v) ? 'As chaves foram entregues: na volta, procura-se outro lugar.' : 'Quem mora com você, os cômodos e o imóvel.';
    case 'dinheiro': { if (i < 16) return 'As contas da casa são dos adultos; o seu é o do cofrinho.'; const o = orcamento(v); return `${conta} · entra ${dinheiroCurto(o.renda)} e sai ${dinheiroCurto(o.despesa)} por mês.`; }
    case 'compras': return i < 12 ? 'Quase tudo ainda vem dos adultos da casa.' : i < 18 ? `${conta} · o que dá para comprar com o seu dinheiro.` : /no_vermelho|apertado/.test(seguranca(v).nivel) ? `${conta} · o dinheiro está curto: olhe antes de comprar.` : `${conta} · as lojas da cidade e da internet.`;
    case 'pertences': return i >= 12 ? `${dinheiroCurto(balanco(v).liquido)}, somando tudo e descontando as dívidas.` : 'As suas coisas.';
    case 'cidade': return naEstrada70(v) ? `Você está longe de ${nomeLugar(v.moradia.municipioId)}: a cidade espera a volta.` : `Vive em ${nomeLugar(v.moradia.municipioId)}: o custo, o trajeto, mudar daqui.`;
    case 'viagens': return i >= 16 ? `${conta} · escolha o motivo, o destino e com quem.` : 'Os destinos e com quem ir.';
    case 'campo': { const n = todasAsPropriedades(v).length; return n ? `${n} ${n === 1 ? 'propriedade' : 'propriedades'} no campo.` : 'Nenhuma terra sua, por enquanto.'; }
    case 'apostas': return i >= 18 ? 'Só com o dinheiro que você separa para o jogo.' : 'Para maiores de idade.';
  }
}

export function estadoDaSemana67(v: Vida, s: SecaoTempo, rotina: string, atividades: number): string {
  const n = `${atividades} ${atividades === 1 ? 'atividade' : 'atividades'} na semana`;
  switch (s) {
    case 'semana': return rotina;
    case 'corpo': return atividades ? `${n} para o corpo e a cabeça.` : 'Nada de corpo na semana, por enquanto.';
    case 'atividades': return atividades ? `${n} por gosto.` : 'Nenhum hobby na semana, por enquanto.';
    case 'clubes': {
      const t = torcidaAtiva40(v), c = v.carnaval53 && v.carnaval53.saiu === undefined ? v.carnaval53.escola : undefined;
      const partes = [t?.nome, c, v.armas40?.clube?.nome].filter(Boolean);
      return partes.length ? `Você faz parte: ${partes.join(' · ')}.` : 'Você ainda não faz parte de nenhum.';
    }
    case 'gente': return atividades ? `${n} com gente.` : 'O que fazer, e com quem.';
    case 'redes': return 'As suas contas: publicar, crescer, cuidar da imagem.';
  }
}
