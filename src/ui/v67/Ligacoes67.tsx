/**
 * VIDA 67 · OS SISTEMAS SE APONTAM: no fim de uma seção, até dois caminhos para o que está ligado a ela NA SUA VIDA
 * (o caminhão do trabalho está na Garagem; o corpo do atleta, em Corpo e mente). Sem ligação de verdade, nada aparece.
 */
import type { Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { negocioAberto } from '../../motor/sistemas/negocio';
import { viveDaEstrada66 } from '../../motor/v66/rumo66';
import { leituraDaFama13 } from '../../motor/sistemas/reconhecimento13';
import { torcidaAtiva40 } from '../../motor/sistemas/torcida40';
import type { Aba } from '../navegacao';

export interface Ligacao67 { texto: string; rotulo: string; ir: Aba }
export type OndeLigacao67 = 'trabalho' | 'publica' | 'outros' | 'submundo' | 'dinheiro' | 'pertences' | 'viagens' | 'cidade' | 'campo' | 'corpo' | 'clubes' | 'gente' | 'redes';

export function ligacoes67(v: Vida, onde: OndeLigacao67): Ligacao67[] {
  const i = idade(v), e = v.trabalho.atual, l: Ligacao67[] = [];
  const se = (c: unknown, texto: string, rotulo: string, ir: Aba) => { if (c) l.push({ texto, rotulo, ir }); };
  const atleta = v.caminhos.esporte && v.caminhos.esporte.fase !== 'encerrada';
  const estrada = i >= 18 && viveDaEstrada66(v), negocio = negocioAberto(v), tensa = v.mente.estresse >= 60;
  switch (onde) {
    case 'trabalho':
      se(estrada, 'O caminhão e o ônibus que você usa estão na Garagem: o estado, a manutenção, a troca.', 'Abrir a Garagem', 'garagem');
      se(atleta, 'O corpo decide a temporada: a forma, o descanso e os treinos por fora.', 'Abrir Corpo e mente', 'corpo');
      se(negocio, 'O negócio também aparece com as outras empresas e participações.', 'Abrir Empresas', 'empresas');
      se(tensa, 'A cabeça está pesada: veja o que vem do trabalho e o que alivia.', 'Ver o estresse', 'estresse');
      break;
    case 'publica': se(i >= 17, 'Faltou diploma para um edital? Os cursos e a faculdade ficam em Estudos.', 'Ver os cursos', 'cursos'); break;
    case 'outros':
      se(atleta, 'O corpo decide a temporada: a forma, o descanso e os treinos por fora.', 'Abrir Corpo e mente', 'corpo');
      se(torcidaAtiva40(v), 'A sua torcida organizada fica na Semana.', 'Abrir a torcida', 'torcida');
      break;
    case 'submundo': se((v.justica14?.casos.length ?? 0) > 0, 'Os processos cíveis e trabalhistas ficam em Dinheiro.', 'Ver os processos', 'dinheiro'); break;
    case 'dinheiro':
      se(e, 'O que entra vem do trabalho: o aumento e a promoção se pedem lá.', 'Abrir Trabalho', 'trabalho');
      se(!e && i >= 18 && i < 65, 'Sem salário entrando: as vagas ao seu alcance.', 'Procurar trabalho', 'vagas');
      se(negocio, 'O caixa do negócio é separado do seu.', 'Abrir Empresas', 'empresas');
      break;
    case 'pertences': se(estrada, 'O veículo de trabalho rende em Trabalho: as cargas e as linhas.', 'Abrir Trabalho', 'trabalho'); break;
    case 'viagens': se(i >= 18, 'Quer ficar de vez? Mudar de cidade ou de país é em Cidade.', 'Abrir Cidade', 'cidade'); break;
    case 'cidade': se(i >= 18, 'Só para conhecer, sem se mudar: os destinos estão em Viagens.', 'Abrir Viagens', 'viagens'); break;
    case 'campo': se(i >= 16, 'O trabalho no campo, sem terra própria, está nas vagas.', 'Procurar trabalho', 'vagas'); break;
    case 'corpo':
      se(v.corpo.condicoes.some(c => c.diagnosticada !== false), 'O tratamento e o médico ficam no prontuário.', 'Abrir Saúde', 'prontuario');
      se(atleta, 'A carreira no esporte fica em Carreira.', 'Abrir Esporte', e && v.caminhos.esporte?.fase === 'profissional' ? 'trabalho' : 'esporte');
      break;
    case 'clubes': se(i >= 14 && i <= 22 && !atleta, 'Quer jogar, e não só torcer? As peneiras ficam em Carreira.', 'Abrir Esporte', 'esporte'); break;
    case 'gente': se(i >= 8, 'A relação com cada um, e quem pede atenção, está em Pessoas.', 'Abrir Pessoas', 'pessoas'); break;
    case 'redes': se(leituraDaFama13(v).relevante, 'O que a fama traz e cobra fica em Eu.', 'Abrir Fama', 'fama'); break;
  }
  return l.slice(0, 2);
}

export function Ligacoes67({ vida, onde, irPara }: { vida: Vida; onde: OndeLigacao67; irPara: (a: Aba) => void }) {
  const l = ligacoes67(vida, onde);
  if (!l.length) return null;
  return (
    <aside className="ligacoes67" aria-label="Ligado a isto">
      {l.map(x => <p key={x.ir} className="ligacao-caminho"><span>{x.texto}</span> <button type="button" className="link" onClick={() => irPara(x.ir)}>{x.rotulo} →</button></p>)}
    </aside>
  );
}
