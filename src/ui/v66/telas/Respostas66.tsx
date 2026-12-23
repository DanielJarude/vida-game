/**
 * VIDA 66 · RESPONDER, onde quer que a mensagem apareça (a conversa, o E-mail, o "Agora"): os mesmos botões, com o que
 * custa e o que pode dar errado ditos antes. Uma peça só, para as três telas nunca discordarem.
 */
import type { Vida } from '../../../motor/tipos';
import type { Acao } from '../../../motor/acoes';
import type { Msg15 } from '../../../motor/dados15/celular/tipos';
import { opcoesDaMsg15 } from '../../../motor/v15/celular/celular15';
import { idadePessoa } from '../../../motor/nucleo';
import { podeTentar } from '../../../motor/plausibilidade';
import { Retrato } from '../../avatar/Retrato';
import { BotaoAcao } from '../../comum';
import { dinheiroCurto, rotuloDe } from '../../apresentar';
import { semAspas66, type Esperando66 } from './esperando66';
import './telas66.css';

const QUE_AVANCA = new Set(['aceitar', 'ir', 'ligar', 'marcar', 'conversar', 'atender', 'confirmar']);

export function RespostasDaMensagem66({ vida, m, agir, aoResponder }: { vida: Vida; m: Msg15; agir: (a: Acao) => boolean; aoResponder?: () => void }) {
  const ops = opcoesDaMsg15(vida, m);
  // O mesmo motivo (a conta não cobre) vale para mais de um botão: diz-se uma vez.
  const avisos = ops.filter((o, k) => o.veredito.motivo && o.veredito.grau !== 'permitido' && ops.findIndex(x => x.veredito.motivo === o.veredito.motivo) === k);
  return (
    <div className="cel__respostas resp66" role="group" aria-label="Responder">
      {ops.map(o => (
        <button key={o.op} type="button" className={`botao botao--${QUE_AVANCA.has(o.op) ? 'principal' : 'discreto'}`} disabled={!podeTentar(o.veredito)} title={o.veredito.motivo}
          onClick={() => { if (agir({ tipo: 'celular15', oque: { op: 'responder', id: m.id, escolha: o.op } })) aoResponder?.(); }}>
          {o.rotulo}{o.veredito.grau === 'irregular' ? ' ⚠' : ''}
        </button>
      ))}
      {avisos.map(o => <p key={o.op} className="cel__aviso">{avisos.length > 1 ? `${o.rotulo}: ` : ''}{o.veredito.motivo}</p>)}
    </div>
  );
}

export function RespostasDoChamado66({ vida, pid, sim, nao, agir }: { vida: Vida; pid: string; sim: string; nao: string; agir: (a: Acao) => boolean }) {
  return (
    <div className="cel__respostas resp66" role="group" aria-label="Responder">
      <BotaoAcao vida={vida} acao={{ tipo: 'pessoa', pessoaId: pid, interacao: 'chamado_sim' }} agir={agir} variante="principal">{sim}</BotaoAcao>
      <BotaoAcao vida={vida} acao={{ tipo: 'pessoa', pessoaId: pid, interacao: 'chamado_nao' }} agir={agir} variante="discreto">{nao}</BotaoAcao>
    </div>
  );
}

/** No "Agora": quem escreveu (com o rosto e o que é seu), a frase, o preço e os botões. */
export function MensagemNoAgora66({ vida, x, agir, abrirPessoa }: { vida: Vida; x: Esperando66; agir: (a: Acao) => boolean; abrirPessoa: (id: string) => void }) {
  const vin = x.p ? vida.vinculos[x.p.id] : undefined;
  return (
    <div className="msg66" data-msg66={x.chave}>
      <div className="msg66__quem">
        {x.p && <Retrato visual={x.p.visual} genero={x.p.genero} idade={idadePessoa(vida, x.p)} semente={x.p.pet?.semente ?? x.p.id} tamanho={40} especie={x.p.especie} porte={x.p.pet?.porte} rotulo="" />}
        <span>
          {x.p && vin ? <button type="button" className="link msg66__nome" onClick={() => abrirPessoa(x.p!.id)}>{x.nome}</button> : <strong>{x.nome}</strong>}
          {x.p && vin && <span className="nota">{rotuloDe(vida, x.p, vin)}</span>}
        </span>
      </div>
      <blockquote className="msg66__frase">{semAspas66(x.m?.texto ?? x.chamado!.texto)}</blockquote>
      {x.m?.cartao && <p className="nota">Mandou junto: {x.m.cartao}</p>}
      {x.m?.custo ? <p className="nota">Custa uns {dinheiroCurto(x.m.custo)}.</p> : null}
      {x.m ? <RespostasDaMensagem66 vida={vida} m={x.m} agir={agir} /> : <RespostasDoChamado66 vida={vida} pid={x.p!.id} sim={x.chamado!.sim} nao={x.chamado!.nao} agir={agir} />}
    </div>
  );
}
