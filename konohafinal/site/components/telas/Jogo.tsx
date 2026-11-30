'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import EstradaDeDados from '@/components/telas/EstradaDeDados';
import { abrirModalLogin, useUsuario } from '@/lib/auth';
import { avisar } from '@/lib/avisos';
import {
  calcularNivelEProgressoXP,
  registrarRecompensaJogo,
  useProgressoQuiz,
} from '@/lib/konoha/quizProgresso';
import { useRota } from '@/lib/rotas';

const FASES_RESUMO = [
  {
    n: 1,
    nome: 'Energia Primária',
    problema: 'O computador não dá sinal de vida.',
    foco: 'Cabo de força, chave I/O da fonte e header F_PANEL (Power SW).',
  },
  {
    n: 2,
    nome: 'Memória e POST',
    problema: 'Liga, mas não apresenta imagem (LED DRAM).',
    foco: 'Travas DIMM, limpeza dos contatos e Dual Channel (A2 + B2).',
  },
  {
    n: 3,
    nome: 'Temperatura Crítica',
    problema: 'Desliga sozinho após dois minutos.',
    foco: 'Remoção do cooler em X, película protetora e aplicação de pasta térmica.',
  },
  {
    n: 4,
    nome: 'Alimentação da GPU',
    problema: 'Artefatos visuais e travamentos em jogos.',
    foco: 'Diferença entre EPS 4+4 (CPU) e PCIe 6+2 (GPU) + trava do conector.',
  },
  {
    n: 5,
    nome: 'Armazenamento e Conexão',
    problema: 'Liga, mas não reconhece o SSD.',
    foco: 'Diagnóstico de cabos SATA (dados vs. energia) e comparação com M.2 NVMe.',
  },
];

export type ModoJogoAtivo = 'estrada-dados' | 'operacao-gabinete';

export default function Jogo() {
  const { ancora } = useRota();
  const [modoJogo, setModoJogo] = useState<ModoJogoAtivo>(() =>
    ancora === 'operacao-gabinete' ? 'operacao-gabinete' : 'estrada-dados'
  );

  useEffect(() => {
    if (ancora === 'operacao-gabinete') {
      setModoJogo('operacao-gabinete');
    } else if (ancora === 'estrada-dados' || ancora === 'corrida-barramentos') {
      setModoJogo('estrada-dados');
    }
  }, [ancora]);

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const usuario = useUsuario();
  const progresso = useProgressoQuiz(usuario?.email);
  const infoNivel = calcularNivelEProgressoXP(progresso.totalXp);
  const totalConquistas = Object.keys(progresso.conquistasJogo || {}).length;

  const enviarPerfilAoJogo = useCallback(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      {
        origem: 'konoha-site',
        tipo: 'perfil',
        nome: usuario?.nome || progresso.nome || 'Visitante',
        nivel: infoNivel.nivel,
        patente: infoNivel.dadosPatente.nome,
        xp: progresso.totalXp,
        kcoins: progresso.kcoins || 0,
      },
      window.location.origin
    );
  }, [usuario?.nome, progresso.nome, progresso.totalXp, progresso.kcoins, infoNivel.nivel, infoNivel.dadosPatente.nome]);

  // Sincroniza perfil sempre que XP/K-Coins ou login mudarem
  useEffect(() => {
    enviarPerfilAoJogo();
  }, [enviarPerfilAoJogo]);

  // Ouve eventos vindos do iframe do jogo Operação Gabinete
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      if (e.source !== iframeRef.current?.contentWindow) return;
      const d = e.data;
      if (!d || d.origem !== 'hardware-quest') return;

      if (d.tipo === 'pronto') {
        enviarPerfilAoJogo();
      } else if (d.tipo === 'fase-concluida') {
        const res = registrarRecompensaJogo(usuario?.email, {
          runId: String(d.runId || ''),
          fase: Number(d.fase) || 1,
          titulo: String(d.titulo || 'Hardware Quest'),
          xp: Number(d.xp) || 0,
          kcoins: Number(d.kcoins) || 0,
          etapas: Number(d.etapas) || 1,
          erros: Number(d.erros) || 0,
          conquistas: Array.isArray(d.conquistas) ? d.conquistas : [],
          dadosUsuario: usuario ? { nome: usuario.nome, foto: usuario.foto } : undefined,
        });

        if (res.xpGanho > 0 || res.kcoinsGanhos > 0) {
          const msgNivel = res.subiuDeNivel ? ` · Subiu para o Nível ${res.nivelAtual}!` : '';
          avisar(`+${res.xpGanho} XP e +${res.kcoinsGanhos} K-Coins salvos na sua conta Konoha${msgNivel}`, {
            tipo: 'sucesso',
            duracao: 6000,
          });
        }
      }
    };

    const onFullscreen = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    window.addEventListener('message', onMessage);
    document.addEventListener('fullscreenchange', onFullscreen);
    return () => {
      window.removeEventListener('message', onMessage);
      document.removeEventListener('fullscreenchange', onFullscreen);
    };
  }, [enviarPerfilAoJogo, usuario]);

  const reiniciarJogo = () => {
    if (iframeRef.current) {
      iframeRef.current.src = '/prototipo-gabinete-2d.html';
    }
  };

  const toggleFullscreen = () => {
    if (!iframeRef.current) return;
    if (!document.fullscreenElement) {
      iframeRef.current.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <div className="gutter tela pb-20">
      <div className="mx-auto max-w-[1280px]">
        {/* Cabeçalho + Seletor de Experiência do Hardware Quest */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[var(--line)] pb-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--violet)]/40 bg-[var(--violet)]/10 px-3 py-1 text-xs font-semibold text-[var(--lilac)] mb-3">
              <span>
                {modoJogo === 'estrada-dados'
                  ? '🛣️ HARDWARE QUEST · CORRIDA DOS BARRAMENTOS'
                  : '🕹️ HARDWARE QUEST · OPERAÇÃO GABINETE (5 FASES)'}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-emerald-700 font-bold">Simulador Educativo</span>
            </div>
            <h1 className="titulo-tela text-3xl md:text-4xl font-extrabold text-[var(--fg)]">
              {modoJogo === 'estrada-dados' ? (
                <>
                  Estrada de Dados: <span className="text-[var(--violet)]">A Corrida dos Barramentos</span>
                </>
              ) : (
                <>
                  Hardware Quest: <span className="text-[var(--violet)]">Operação Gabinete</span>
                </>
              )}
            </h1>
            <p className="subtitulo-tela mt-2 max-w-2xl text-[0.95rem] text-[var(--muted)]">
              {modoJogo === 'estrada-dados'
                ? 'Compreenda visualmente como funcionam os barramentos de dados entre a CPU e a Memória RAM: gerencie faixas (largura), controle o pulso de CLOCK (frequência), evite congestionamentos (gargalos) e compare ISA, PCI e PCI Express.'
                : 'Explore o interior do gabinete em visão lateral, escale os cabos, use ferramentas de bancada e resolva cinco ordens de serviço reais de manutenção de PCs.'}
            </p>
          </div>

          {/* Alternador entre os dois Minigames do Hardware Quest */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div
              className="segmentado !rounded-2xl sm:!rounded-full"
              role="tablist"
              aria-label="Selecionar Minigame do Hardware Quest"
            >
              <button
                type="button"
                role="tab"
                aria-selected={modoJogo === 'estrada-dados'}
                aria-pressed={modoJogo === 'estrada-dados'}
                onClick={() => setModoJogo('estrada-dados')}
                className="font-bold"
              >
                🛣️ Estrada de Dados (Barramentos)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={modoJogo === 'operacao-gabinete'}
                aria-pressed={modoJogo === 'operacao-gabinete'}
                onClick={() => setModoJogo('operacao-gabinete')}
                className="font-bold"
              >
                🛠️ Operação Gabinete (2D)
              </button>
            </div>
          </div>
        </div>

        {/* Barra de Gamificação Integrada (XP, Patente Ninja, K-Coins e Conquistas) */}
        <div className="mt-5 rounded-xl border border-[var(--line)] bg-white px-4 py-3 flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-xl" aria-hidden>
              {infoNivel.dadosPatente.emoji}
            </span>
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
                Conta Konoha · {usuario ? usuario.nome : 'Visitante'}
              </div>
              <div className="text-sm font-bold text-[var(--fg)]">
                Nível {infoNivel.nivel} — {infoNivel.dadosPatente.nome}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-mono">
            <div>
              <span className="text-[var(--muted)] block">XP ACUMULADO</span>
              <strong className="text-sm text-[var(--lilac)]">
                {progresso.totalXp.toLocaleString('pt-BR')} XP
              </strong>
            </div>
            <div>
              <span className="text-[var(--muted)] block">K-COINS</span>
              <strong className="text-sm text-amber-600">
                {(progresso.kcoins || 0).toLocaleString('pt-BR')} K
              </strong>
            </div>
            <div>
              <span className="text-[var(--muted)] block">CONQUISTAS</span>
              <strong className="text-sm text-emerald-700">{totalConquistas}/12</strong>
            </div>
            {!usuario && (
              <button
                type="button"
                onClick={abrirModalLogin}
                className="btn btn-secundario btn-pequeno"
              >
                Conectar Google para salvar
              </button>
            )}
          </div>
        </div>

        {/* MÓDULO 1: ESTRADA DE DADOS — A CORRIDA DOS BARRAMENTOS */}
        {modoJogo === 'estrada-dados' && (
          <div className="mt-6">
            <EstradaDeDados />
          </div>
        )}

        {/* MÓDULO 2: OPERAÇÃO GABINETE (PRESERVADO 100%) */}
        {modoJogo === 'operacao-gabinete' && (
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-end gap-3 mb-4">
              <button
                type="button"
                onClick={reiniciarJogo}
                className="btn btn-secundario btn-pequeno flex items-center gap-1.5 hover:border-[var(--lilac)]"
                title="Recarregar simulador"
              >
                🔄 Recarregar
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                className="btn btn-secundario btn-pequeno flex items-center gap-1.5"
                title="Alternar tela cheia"
              >
                {isFullscreen ? '⤢ Sair da Tela Cheia' : '⛶ Tela Cheia'}
              </button>
              <a
                href="/prototipo-gabinete-2d.html"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primario btn-pequeno flex items-center gap-1.5"
              >
                ↗ Abrir em Nova Aba
              </a>
            </div>

            {/* Área do Jogo Operação Gabinete */}
            <div className="rounded-2xl border border-[var(--line)] bg-[#050811] p-2.5 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ff6a13] via-violet-500 to-teal-400" />

              <div className="relative w-full aspect-[16/9] min-h-[500px] rounded-xl overflow-hidden bg-[#050811] shadow-inner">
                <iframe
                  ref={iframeRef}
                  src="/prototipo-gabinete-2d.html"
                  title="Hardware Quest — Operação Gabinete"
                  className="w-full h-full border-0 select-none"
                  allow="autoplay; fullscreen"
                  onLoad={enviarPerfilAoJogo}
                />
              </div>
            </div>

            {/* Guia de Controles e As 5 Fases */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Card 1: Controles */}
              <div className="rounded-xl border border-[var(--line)] bg-white p-5">
                <h3 className="font-bold text-[var(--fg)] text-base flex items-center gap-2 mb-3">
                  ⌨️ Controles Rápidos
                </h3>
                <ul className="space-y-2 text-sm text-[var(--muted)]">
                  <li className="flex justify-between items-center bg-[#151722] text-slate-200 p-2 rounded border border-[var(--line)]/50">
                    <span>Andar / Correr</span>
                    <span className="font-mono text-xs bg-violet-950/60 text-violet-300 border border-violet-800/50 px-2 py-0.5 rounded">
                      A / D + Shift
                    </span>
                  </li>
                  <li className="flex justify-between items-center bg-[#151722] text-slate-200 p-2 rounded border border-[var(--line)]/50">
                    <span>Pular / Escalar Cabos</span>
                    <span className="font-mono text-xs bg-violet-950/60 text-violet-300 border border-violet-800/50 px-2 py-0.5 rounded">
                      Espaço · W / S
                    </span>
                  </li>
                  <li className="flex justify-between items-center bg-[#151722] text-slate-200 p-2 rounded border border-[var(--line)]/50">
                    <span>Interagir / Segurar ação</span>
                    <span className="font-mono text-xs bg-amber-950/60 text-amber-300 border border-amber-800/50 px-2 py-0.5 rounded font-bold">
                      Tecla [E]
                    </span>
                  </li>
                  <li className="flex justify-between items-center bg-[#151722] text-slate-200 p-2 rounded border border-[var(--line)]/50">
                    <span>Ferramentas (Inventário)</span>
                    <span className="font-mono text-xs bg-violet-950/60 text-violet-300 border border-violet-800/50 px-2 py-0.5 rounded">
                      1–6 ou Q
                    </span>
                  </li>
                  <li className="flex justify-between items-center bg-[#151722] text-slate-200 p-2 rounded border border-[var(--line)]/50">
                    <span>Dica / Raio-X / Pausa</span>
                    <span className="font-mono text-xs bg-violet-950/60 text-violet-300 border border-violet-800/50 px-2 py-0.5 rounded">
                      H · I · Esc
                    </span>
                  </li>
                </ul>
              </div>

              {/* Card 2: As 5 Fases da Campanha */}
              <div className="rounded-xl border border-[var(--line)] bg-white p-5 lg:col-span-2">
                <h3 className="font-bold text-[var(--fg)] text-base flex items-center gap-2 mb-3">
                  🎯 Campanha: As 5 Ordens de Serviço
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 text-sm">
                  {FASES_RESUMO.map((fase) => (
                    <div key={fase.n} className="bg-[#151722] p-3 rounded-lg border border-[var(--line)]/60">
                      <span className="text-[0.7rem] font-mono font-bold text-teal-400 block mb-0.5">
                        PASSO {fase.n} DE 5
                      </span>
                      <h4 className="font-semibold text-white">{fase.nome}</h4>
                      <p className="text-xs text-amber-300/90 mt-1">{fase.problema}</p>
                      <p className="text-xs text-slate-300 mt-1">{fase.foco}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
