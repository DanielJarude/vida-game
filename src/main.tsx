import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './ui/App';
import { iniciarTema } from './ui/tema';
// As fontes vêm do próprio jogo (PWA offline: nada do jogo depende da rede).
import './ui/fontes.css';
import './ui/vida.css';
import './ui/vivida.css';
import './ui/agir.css';
import './ui/mundo-vivo.css';
// REWORK 6.5: o sistema visual global (aparência, ritmo e componentes compartilhados entre as áreas).
import './ui/sistema.css';
// REWORK 7: as peças da experiência (práticas, degraus, percursos, abas locais, vitrines, fichas).
import './ui/experiencia.css';
import './ui/cotidiano.css';
import './ui/organizada.css';
// REWORK 9.5: a vida em objetos (a agenda, o boletim, a pasta, o álbum, o diário, a ficha, os papéis da casa).
import './ui/objetos.css';
// REWORK 9.6: os registros da pessoa (o anúncio de emprego, a ficha de atributos, o boletim em papel, o currículo).
import './ui/registros.css';
// REWORK 10: a cabeça das áreas, as partes, o álbum de relações, a ficha da pessoa (e os sistemas novos).
import './ui/possibilidades.css';
// REWORK 10.5: o histórico acadêmico, o atendimento médico, o Submundo, a fama explicada (coerência e consequências).
import './ui/coerencia.css';
// REWORK 10.6: uma vida ao seu alcance (as ações principais, a faculdade, o convite aberto, o pedido da criança, as novidades).
import './ui/alcance.css';
// REWORK 11.5: as carreiras com cara própria (campo, prancheta, set, palco, plenário, Submundo), troféus e casamento.
import './ui/movimento.css';
// REWORK 12.25: o Submundo numa tela só (a situação, as partes, as propostas, as pessoas, as organizações, a Justiça).
import './ui/submundo.css';
// VIDA 40: torcida organizada e as telas novas da versão.
import './ui/vida40.css';
import './ui/vida404.css';
// VIDA 31 · rework visual geral: o acabamento único (abas, cartões, ações, cabeçalhos) — sempre a ÚLTIMA folha.
import './ui/visual31.css';

iniciarTema();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
