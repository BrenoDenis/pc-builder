'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { FaseMapaQuiz } from '@/lib/konoha/quiz';
import { DADOS_PATENTES, XP_POR_ACERTO, type PerfilProgressoQuiz } from '@/lib/konoha/quizProgresso';
import {
  iniciarSomCorridaNinja,
  pararSomCorridaNinja,
  tocarSomChegadaNivel,
  tocarSomDesbloqueioFase,
  tocarSomSelecaoFase,
} from '@/lib/konoha/quizAudio';
import NarutoSprite, { type DirecaoNaruto, type EstadoAnimacaoNaruto } from './NarutoSprite';
import './quiz-mapa.css';

export type EstadoFaseMapa = 'concluida' | 'proxima' | 'disponivel' | 'bloqueada';

interface PontoMapa {
  x: number;
  y: number;
}

// Coordenadas no mapa Desktop / Tablet (viewBox 1080 x 1060) — trajeto sinuoso em 4 faixas de cenário
const VIEW_DESKTOP = { w: 1080, h: 1060 };
const PONTOS_DESKTOP: PontoMapa[] = [
  // Região I: Vila Oculta da Folha (Konoha) — Esquerda → Direita
  { x: 185, y: 145 }, // 01 Academia Ninja
  { x: 540, y: 112 }, // 02 Primeira Missão de Konoha
  { x: 895, y: 158 }, // 03 Campo de Treinamento 7
  // Região II: Portões & Floresta da Morte — Direita → Esquerda
  { x: 895, y: 392 }, // 04 Portão de Konoha
  { x: 540, y: 432 }, // 05 Trilha dos Pergaminhos
  { x: 185, y: 390 }, // 06 Floresta da Morte
  // Região III: Exame Chūnin & Ponte Shinobi — Esquerda → Direita
  { x: 185, y: 654 }, // 07 Torre Central da Floresta
  { x: 540, y: 620 }, // 08 Arena do Exame Chūnin
  { x: 895, y: 668 }, // 09 Ponte das Nuvens
  // Região IV: Monte Myōboku & Monumento dos Hokages — Direita → Esquerda
  { x: 895, y: 902 }, // 10 Treinamento no Monte Myōboku
  { x: 540, y: 940 }, // 11 Missão Especial ANBU
  { x: 185, y: 898 }, // 12 Desafio dos Hokages
];

// Segmentos cúbicos suaves conectando cada fase i -> i+1 no Desktop
const SEGMENTOS_DESKTOP: string[] = [
  'M 185 145 C 300 95, 425 95, 540 112',
  'M 540 112 C 660 130, 780 120, 895 158',
  'M 895 158 C 1020 205, 1020 345, 895 392',
  'M 895 392 C 775 438, 660 442, 540 432',
  'M 540 432 C 420 422, 305 435, 185 390',
  'M 185 390 C 60 440, 60 600, 185 654',
  'M 185 654 C 305 692, 420 605, 540 620',
  'M 540 620 C 660 636, 775 628, 895 668',
  'M 895 668 C 1020 715, 1020 855, 895 902',
  'M 895 902 C 775 948, 660 950, 540 940',
  'M 540 940 C 420 930, 305 942, 185 898',
];

// Coordenadas no mapa Mobile (viewBox 420 x 1860) — trilha vertical sinuosa sem sobreposição
const VIEW_MOBILE = { w: 420, h: 1860 };
const PONTOS_MOBILE: PontoMapa[] = [
  { x: 118, y: 120 }, // 01
  { x: 302, y: 266 }, // 02
  { x: 118, y: 416 }, // 03
  { x: 302, y: 568 }, // 04
  { x: 118, y: 718 }, // 05
  { x: 302, y: 868 }, // 06
  { x: 118, y: 1020 }, // 07
  { x: 302, y: 1170 }, // 08
  { x: 118, y: 1320 }, // 09
  { x: 302, y: 1472 }, // 10
  { x: 118, y: 1622 }, // 11
  { x: 288, y: 1756 }, // 12
];

function gerarSegmentosMobile(): string[] {
  const segs: string[] = [];
  for (let i = 0; i < PONTOS_MOBILE.length - 1; i++) {
    const a = PONTOS_MOBILE[i];
    const b = PONTOS_MOBILE[i + 1];
    const meioY = (a.y + b.y) / 2;
    segs.push(`M ${a.x} ${a.y} C ${a.x} ${meioY}, ${b.x} ${meioY}, ${b.x} ${b.y}`);
  }
  return segs;
}
const SEGMENTOS_MOBILE = gerarSegmentosMobile();

export interface MovimentoNarutoPendente {
  origemIdx: number;
  destinoIdx: number;
  id: number;
}

interface MapaProgressoNinjaProps {
  fases: FaseMapaQuiz[];
  progresso: PerfilProgressoQuiz;
  narutoIndiceSalvo: number;
  movimentoPendente: MovimentoNarutoPendente | null;
  celebracaoFinalPendente?: boolean;
  aoConcluirAnimacaoNaruto: (novoIndice: number) => void;
  aoIniciarFase: (fase: FaseMapaQuiz) => void;
}

const COR_RANK: Record<string, string> = {
  D: 'bg-emerald-50 text-emerald-800 border-emerald-300',
  C: 'bg-sky-50 text-sky-800 border-sky-300',
  B: 'bg-amber-50 text-amber-900 border-amber-300',
  A: 'bg-orange-50 text-[#b13a0a] border-orange-300',
  S: 'bg-rose-50 text-rose-800 border-rose-300',
};

export default function MapaProgressoNinja({
  fases,
  progresso,
  narutoIndiceSalvo,
  movimentoPendente,
  celebracaoFinalPendente = false,
  aoConcluirAnimacaoNaruto,
  aoIniciarFase,
}: MapaProgressoNinjaProps) {
  const [ehMobile, setEhMobile] = useState(false);

  // Detecta viewport responsiva (mobile vs tablet/desktop)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 767px)');
    const atualizar = () => setEhMobile(mq.matches);
    atualizar();
    mq.addEventListener('change', atualizar);
    return () => mq.removeEventListener('change', atualizar);
  }, []);

  // Calcula estados de cada uma das 12 fases com base no progresso atual salvo
  const { estados, proximaFaseIdx, totalConcluidas, todasConcluidas } = useMemo(() => {
    const concluidasMask = fases.map((f) => Boolean(progresso.temas[f.id]));
    const primeiraIncompleta = concluidasMask.findIndex((c) => !c);
    const total = concluidasMask.filter(Boolean).length;

    const listaEstados: EstadoFaseMapa[] = fases.map((_, idx) => {
      if (concluidasMask[idx]) return 'concluida';
      if (idx === primeiraIncompleta) return 'proxima';
      if (idx === 0 || concluidasMask[idx - 1]) return 'disponivel';
      return 'bloqueada';
    });

    return {
      estados: listaEstados,
      proximaFaseIdx: primeiraIncompleta === -1 ? fases.length - 1 : primeiraIncompleta,
      totalConcluidas: total,
      todasConcluidas: total === fases.length,
    };
  }, [fases, progresso]);

  const [faseSelecionadaIdx, setFaseSelecionadaIdx] = useState<number>(() => proximaFaseIdx);
  const [avisoBloqueada, setAvisoBloqueada] = useState<string | null>(null);

  // Mantém a fase selecionada atualizada quando o usuário avança para a próxima fase
  useEffect(() => {
    setFaseSelecionadaIdx(proximaFaseIdx);
  }, [proximaFaseIdx]);

  const pontos = ehMobile ? PONTOS_MOBILE : PONTOS_DESKTOP;
  const segmentos = ehMobile ? SEGMENTOS_MOBILE : SEGMENTOS_DESKTOP;
  const view = ehMobile ? VIEW_MOBILE : VIEW_DESKTOP;

  const segmentoRefs = useRef<(SVGPathElement | null)[]>([]);
  const mapaContainerRef = useRef<HTMLDivElement | null>(null);
  const narutoMarkerRef = useRef<HTMLDivElement | null>(null);

  // Estado animado do personagem Naruto sobre o caminho
  const indiceSeguroSalvo = Math.max(0, Math.min(fases.length - 1, narutoIndiceSalvo));
  const [estadoNaruto, setEstadoNaruto] = useState<EstadoAnimacaoNaruto>('parado');
  const [direcaoNaruto, setDirecaoNaruto] = useState<DirecaoNaruto>('direita');
  const [balaoFala, setBalaoFala] = useState<string | null>(null);
  const [posNarutoPct, setPosNarutoPct] = useState<{ left: number; top: number }>(() => {
    const p = pontos[indiceSeguroSalvo] || pontos[0];
    return { left: (p.x / view.w) * 100, top: (p.y / view.h) * 100 };
  });
  const [animandoCorrida, setAnimandoCorrida] = useState(false);

  // Sincroniza posição em repouso quando muda viewport ou progresso salvo (sem teletransportar durante corrida)
  useEffect(() => {
    if (animandoCorrida || movimentoPendente) return;
    const p = pontos[indiceSeguroSalvo] || pontos[0];
    setPosNarutoPct({ left: (p.x / view.w) * 100, top: (p.y / view.h) * 100 });
    // Ajusta direção visual olhando para a próxima fase
    const prox = pontos[Math.min(fases.length - 1, indiceSeguroSalvo + 1)];
    if (prox && prox.x !== p.x) {
      setDirecaoNaruto(prox.x < p.x ? 'esquerda' : 'direita');
    } else {
      setDirecaoNaruto('direita');
    }
  }, [indiceSeguroSalvo, pontos, view.w, view.h, animandoCorrida, movimentoPendente, fases.length]);

  // Celebração especial ao concluir a fase 12 (sem caminhar para frente pois é o topo)
  useEffect(() => {
    if (!celebracaoFinalPendente || movimentoPendente) return;
    setEstadoNaruto('comemorando');
    setBalaoFala('Jornada completa! Dattebayo! 🔥');
    const timer = window.setTimeout(() => {
      setEstadoNaruto('parado');
      setBalaoFala(null);
      aoConcluirAnimacaoNaruto(fases.length - 1);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [celebracaoFinalPendente, movimentoPendente, aoConcluirAnimacaoNaruto, fases.length]);

  // Animação fluida de corrida ninja do Naruto acompanhando o caminho SVG (origemIdx -> destinoIdx)
  useEffect(() => {
    if (!movimentoPendente) return;
    const { origemIdx, destinoIdx } = movimentoPendente;

    if (destinoIdx <= origemIdx || destinoIdx >= fases.length) {
      aoConcluirAnimacaoNaruto(Math.max(origemIdx, Math.min(fases.length - 1, destinoIdx)));
      return;
    }

    const prefereReduzido =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Respeita acessibilidade (prefers-reduced-motion)
    if (prefereReduzido) {
      const pDest = pontos[destinoIdx];
      setPosNarutoPct({ left: (pDest.x / view.w) * 100, top: (pDest.y / view.h) * 100 });
      setEstadoNaruto('comemorando');
      setBalaoFala(`Fase ${String(destinoIdx + 1).padStart(2, '0')} desbloqueada!`);
      tocarSomDesbloqueioFase();
      const t = window.setTimeout(() => {
        setEstadoNaruto('parado');
        setBalaoFala(null);
        aoConcluirAnimacaoNaruto(destinoIdx);
      }, 900);
      return () => window.clearTimeout(t);
    }

    let cancelado = false;
    let rafId = 0;
    let timerChegada = 0;
    let timerInicio = 0;

    setAnimandoCorrida(true);
    const pOrig = pontos[origemIdx];
    setPosNarutoPct({ left: (pOrig.x / view.w) * 100, top: (pOrig.y / view.h) * 100 });
    setBalaoFala('Rumo à próxima missão! 💨');

    // Garante que o mapa esteja visível na tela para o jogador acompanhar a corrida
    mapaContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Toca som de desbloqueio e inicia corrida após breve respiro para evitar sons simultâneos
    tocarSomDesbloqueioFase();

    timerInicio = window.setTimeout(() => {
      if (cancelado) return;
      setEstadoNaruto('correndo');
      iniciarSomCorridaNinja();

      const segIndices: number[] = [];
      for (let s = origemIdx; s < destinoIdx; s++) {
        segIndices.push(s);
      }

      const duracaoPorSegmento = 1550;
      const duracaoTotal = segIndices.length * duracaoPorSegmento;
      const inicioMs = performance.now();

      const animar = (agora: number) => {
        if (cancelado) return;
        const decorrido = agora - inicioMs;
        const progressoLinear = Math.min(1, decorrido / duracaoTotal);

        // Ease-in-out suave
        const progressoSuave =
          progressoLinear < 0.5
            ? 2 * progressoLinear * progressoLinear
            : 1 - Math.pow(-2 * progressoLinear + 2, 2) / 2;

        const segFloat = progressoSuave * segIndices.length;
        const segPos = Math.min(segIndices.length - 1, Math.floor(segFloat));
        const tLocal = segPos === segIndices.length - 1 && progressoLinear >= 1 ? 1 : segFloat - segPos;
        const idxSeg = segIndices[segPos];

        const pathEl = segmentoRefs.current[idxSeg];
        let px = pontos[destinoIdx].x;
        let py = pontos[destinoIdx].y;
        let dx = 1;

        if (pathEl) {
          const totalLen = pathEl.getTotalLength();
          const dist = Math.max(0, Math.min(totalLen, tLocal * totalLen));
          const pt = pathEl.getPointAtLength(dist);
          const ptFrente = pathEl.getPointAtLength(Math.min(totalLen, dist + 5));
          const ptTras = pathEl.getPointAtLength(Math.max(0, dist - 5));
          px = pt.x;
          py = pt.y;
          dx = ptFrente.x - ptTras.x;
        } else {
          const a = pontos[idxSeg];
          const b = pontos[idxSeg + 1];
          px = a.x + (b.x - a.x) * tLocal;
          py = a.y + (b.y - a.y) * tLocal;
          dx = b.x - a.x;
        }

        if (Math.abs(dx) > 0.35) {
          setDirecaoNaruto(dx < 0 ? 'esquerda' : 'direita');
        }

        setPosNarutoPct({
          left: (px / view.w) * 100,
          top: (py / view.h) * 100,
        });

        if (progressoLinear < 1) {
          rafId = requestAnimationFrame(animar);
        } else {
          // Chegou ao próximo ponto!
          pararSomCorridaNinja();
          tocarSomChegadaNivel();
          setEstadoNaruto('comemorando');
          setBalaoFala(`Chegamos! Fase ${String(destinoIdx + 1).padStart(2, '0')} pronta! ⚡`);
          setFaseSelecionadaIdx(destinoIdx);

          timerChegada = window.setTimeout(() => {
            if (cancelado) return;
            setEstadoNaruto('parado');
            setBalaoFala(null);
            setAnimandoCorrida(false);
            aoConcluirAnimacaoNaruto(destinoIdx);
          }, 1650);
        }
      };

      rafId = requestAnimationFrame(animar);
    }, 340);

    return () => {
      cancelado = true;
      window.clearTimeout(timerInicio);
      window.clearTimeout(timerChegada);
      cancelAnimationFrame(rafId);
      pararSomCorridaNinja();
    };
  }, [movimentoPendente, pontos, view.w, view.h, fases.length, aoConcluirAnimacaoNaruto]);

  const faseSelecionada = fases[faseSelecionadaIdx] || fases[0];
  const estadoSelecionada = estados[faseSelecionadaIdx] || 'proxima';
  const statusSelecionada = progresso.temas[faseSelecionada.id];
  const dadosPatenteSel = statusSelecionada?.melhorPatente
    ? DADOS_PATENTES[statusSelecionada.melhorPatente]
    : null;

  const clicarNoNo = (idx: number) => {
    if (animandoCorrida) return;
    const estado = estados[idx];
    const fase = fases[idx];

    if (estado === 'bloqueada') {
      tocarSomSelecaoFase();
      setFaseSelecionadaIdx(idx);
      const anterior = fases[idx - 1];
      setAvisoBloqueada(
        `Missão bloqueada. Conclua a Fase ${String(idx).padStart(2, '0')} (${anterior?.nomeMissao}) para liberar este caminho.`
      );
      return;
    }

    setAvisoBloqueada(null);

    // Se clicar na fase que já está selecionada, inicia a missão diretamente;
    // caso contrário, seleciona e exibe os detalhes no pergaminho de missão.
    if (idx === faseSelecionadaIdx) {
      aoIniciarFase(fase);
    } else {
      tocarSomSelecaoFase();
      setFaseSelecionadaIdx(idx);
    }
  };

  return (
    <div className="space-y-5">
      {/* ================================================================ */}
      {/* CABEÇALHO DO MAPA + LEGENDA DE ESTADOS */}
      {/* ================================================================ */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="eyebrow">Mapa de Progressão Ninja · 12 Fases</span>
          <h2 className="mt-1 text-[1.25rem] sm:text-[1.4rem] font-black text-[var(--fg)]">
            Jornada Shinobi de Hardware
          </h2>
          <p className="text-[0.86rem] text-[var(--fg2)] mt-0.5">
            Conclua cada missão para avançar com Naruto pelos cenários de Konoha até o Monumento dos Hokages.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[0.75rem] font-semibold">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-emerald-800">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
            Concluída ({totalConcluidas}/12)
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#111] bg-[#ff6a13] px-2.5 py-1 text-[#111] font-bold">
            <span className="h-2.5 w-2.5 rounded-full bg-[#111]" />
            Próxima missão
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-white px-2.5 py-1 text-[var(--fg)]">
            <span className="h-2.5 w-2.5 rounded-full border border-[#111] bg-white" />
            Disponível
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[#ece8e3] px-2.5 py-1 text-[var(--muted)]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#9a9087]" />
            Bloqueada
          </span>
        </div>
      </div>

      {/* ================================================================ */}
      {/* PERGAMINHO DA MISSÃO SELECIONADA (PAINEL DE COMANDO DO MAPA) */}
      {/* ================================================================ */}
      <div className="rounded-2xl border-[1.5px] border-[#111] bg-white p-4 sm:p-5 shadow-[4px_4px_0_var(--violet)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mono rounded-full bg-[#111] px-2.5 py-0.5 text-[0.72rem] font-bold uppercase tracking-wider text-white">
                Fase {String(faseSelecionada.numero).padStart(2, '0')} / 12
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[0.72rem] font-black uppercase ${
                  COR_RANK[faseSelecionada.rank]
                }`}
              >
                Rank {faseSelecionada.rank}
              </span>
              <span className="text-[0.78rem] font-semibold text-[var(--muted)]">
                {faseSelecionada.icone} {faseSelecionada.cenario}
              </span>
              {estadoSelecionada === 'proxima' && (
                <span className="rounded-full bg-[#ff6a13]/15 border border-[#ff6a13] px-2.5 py-0.5 text-[0.72rem] font-extrabold text-[#b13a0a]">
                  ★ Próxima Missão
                </span>
              )}
              {estadoSelecionada === 'concluida' && dadosPatenteSel && (
                <span
                  className="rounded-full border px-2.5 py-0.5 text-[0.72rem] font-extrabold bg-white"
                  style={{ borderColor: dadosPatenteSel.borderCor, color: dadosPatenteSel.borderCor }}
                >
                  {dadosPatenteSel.emoji} {dadosPatenteSel.nome} ({statusSelecionada.melhorAcertos}/{statusSelecionada.totalPerguntas})
                </span>
              )}
            </div>

            <h3 className="mt-2 text-[1.12rem] sm:text-[1.22rem] font-black text-[var(--fg)] leading-snug">
              {faseSelecionada.nomeMissao}{' '}
              <span className="font-semibold text-[var(--fg2)]">— {faseSelecionada.temaHardware}</span>
            </h3>

            <p className="mt-1 text-[0.86rem] text-[var(--fg2)] leading-relaxed max-w-[68ch]">
              {faseSelecionada.descricao}
            </p>

            {avisoBloqueada && estadoSelecionada === 'bloqueada' && (
              <p className="mt-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-[0.8rem] font-semibold text-amber-900">
                🔒 {avisoBloqueada}
              </p>
            )}
          </div>

          <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-2 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-[var(--line)]">
            <div className="text-left md:text-right">
              <p className="mono text-[0.72rem] font-bold uppercase text-[var(--muted)]">
                {faseSelecionada.perguntas.length}{' '}
                {faseSelecionada.perguntas.length === 1 ? 'questão ativa' : 'questões ativas'}
              </p>
              <p className="text-[0.88rem] font-extrabold text-emerald-700">
                Até +{faseSelecionada.perguntas.length * XP_POR_ACERTO} XP
              </p>
            </div>

            <button
              type="button"
              disabled={estadoSelecionada === 'bloqueada' || animandoCorrida}
              onClick={() => aoIniciarFase(faseSelecionada)}
              className={`btn shrink-0 ${
                estadoSelecionada === 'bloqueada' ? 'btn-secundario' : 'btn-primario'
              }`}
            >
              {animandoCorrida
                ? 'Naruto em movimento...'
                : estadoSelecionada === 'bloqueada'
                ? '🔒 Missão Bloqueada'
                : estadoSelecionada === 'concluida'
                ? 'Refazer Missão →'
                : 'Iniciar Missão →'}
            </button>
          </div>
        </div>
      </div>

      {/* ================================================================ */}
      {/* MAPA VISUAL INTERATIVO DE PROGRESSÃO NINJA (12 FASES + NARUTO) */}
      {/* ================================================================ */}
      <div
        ref={mapaContainerRef}
        className="relative overflow-hidden rounded-[24px] border-[1.5px] border-[#111] bg-[#faf7f2] shadow-[6px_6px_0_var(--violet)]"
        aria-label="Mapa de progressão ninja com 12 fases"
      >
        {/* Barra superior de progresso da jornada */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] bg-white/95 px-4 py-2.5 text-[0.78rem]">
          <div className="flex items-center gap-2 font-bold text-[var(--fg)]">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#ff6a13]" />
            <span>
              Posição de Naruto:{' '}
              <strong className="text-[#b13a0a]">
                Fase {String(indiceSeguroSalvo + 1).padStart(2, '0')} — {fases[indiceSeguroSalvo]?.nomeMissao}
              </strong>
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="h-2 w-28 sm:w-36 overflow-hidden rounded-full bg-[var(--ink)] border border-[var(--line)]">
              <div
                className="h-full rounded-full bg-[#ff6a13] transition-all duration-500"
                style={{ width: `${Math.round((totalConcluidas / fases.length) * 100)}%` }}
              />
            </div>
            <span className="mono font-bold text-[var(--fg)]">
              {totalConcluidas}/{fases.length}
            </span>
          </div>
        </div>

        {/* Palco proporcional do mapa */}
        <div
          className="relative w-full select-none"
          style={{
            aspectRatio: `${view.w} / ${view.h}`,
          }}
        >
          {/* SVG DE CENÁRIOS NINJA + CAMINHO SINUOSO CONECTANDO AS 12 FASES */}
          <svg
            viewBox={`0 0 ${view.w} ${view.h}`}
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <defs>
              {/* Textura suave de pergaminho */}
              <pattern id="konoha-grid-sutil" width="44" height="44" patternUnits="userSpaceOnUse">
                <path d="M 44 0 L 0 0 0 44" fill="none" stroke="#111111" strokeOpacity="0.035" strokeWidth="1" />
              </pattern>
              <linearGradient id="bg-konoha" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#fdf8ef" />
                <stop offset="100%" stopColor="#f2f7ec" />
              </linearGradient>
              <linearGradient id="bg-floresta" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#e8f1e6" />
                <stop offset="100%" stopColor="#dde9dc" />
              </linearGradient>
              <linearGradient id="bg-chunin" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#f5efe6" />
                <stop offset="100%" stopColor="#ede3d4" />
              </linearGradient>
              <linearGradient id="bg-hokage" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#fbefe4" />
                <stop offset="100%" stopColor="#fde4d2" />
              </linearGradient>
            </defs>

            {/* 4 FAIXAS DE CENÁRIO PROGRESSIVO */}
            {!ehMobile ? (
              <g>
                {/* Faixa 1: Vila Oculta da Folha (Konoha) */}
                <rect x="0" y="0" width="1080" height="265" fill="url(#bg-konoha)" />
                {/* Telhados tradicionais de Konoha ao fundo */}
                <g opacity="0.22" fill="#b13a0a" stroke="#111111" strokeWidth="1.2">
                  <path d="M35 88 L88 58 L141 88 Z" />
                  <rect x="52" y="88" width="72" height="32" fill="#f6f4f1" />
                  <path d="M340 76 L384 52 L428 76 Z" />
                  <rect x="352" y="76" width="64" height="26" fill="#f6f4f1" />
                  {/* Torii de Konoha */}
                  <path d="M970 68 L1038 68 M978 80 L1030 80 M988 68 L988 122 M1020 68 L1020 122" stroke="#b13a0a" strokeWidth="4" fill="none" />
                </g>
                {/* Folhas suaves */}
                <g opacity="0.28" fill="#15803d">
                  <ellipse cx="290" cy="60" rx="10" ry="4" transform="rotate(-24 290 60)" />
                  <ellipse cx="730" cy="68" rx="9" ry="3.5" transform="rotate(20 730 68)" />
                </g>
                <text x="26" y="34" fill="#b13a0a" fontSize="12" fontWeight="800" letterSpacing="2" fontFamily="monospace">
                  I · VILA OCULTA DA FOLHA (KONOHA)
                </text>

                {/* Faixa 2: Portões & Floresta da Morte */}
                <rect x="0" y="265" width="1080" height="265" fill="url(#bg-floresta)" />
                <line x1="0" y1="265" x2="1080" y2="265" stroke="#111111" strokeOpacity="0.08" strokeDasharray="6 6" />
                {/* Árvores estilizadas da Floresta da Morte */}
                <g opacity="0.24" fill="#166534" stroke="#111111" strokeWidth="1">
                  <polygon points="75,355 95,295 115,355" />
                  <polygon points="48,365 66,315 84,365" />
                  <polygon points="348,348 370,285 392,348" />
                  <polygon points="710,352 732,290 754,352" />
                  <polygon points="995,350 1018,288 1041,350" />
                  <polygon points="1024,360 1042,312 1060,360" />
                </g>
                <text x="26" y="295" fill="#166534" fontSize="12" fontWeight="800" letterSpacing="2" fontFamily="monospace">
                  II · PORTÕES &amp; FLORESTA DA MORTE
                </text>

                {/* Faixa 3: Exame Chūnin & Ponte Shinobi */}
                <rect x="0" y="530" width="1080" height="265" fill="url(#bg-chunin)" />
                <line x1="0" y1="530" x2="1080" y2="530" stroke="#111111" strokeOpacity="0.08" strokeDasharray="6 6" />
                {/* Torre Central & Arcos da Arena + Rio sob a ponte */}
                <g opacity="0.22" stroke="#111111" strokeWidth="1.2">
                  {/* Torre Central */}
                  <rect x="64" y="568" width="44" height="58" fill="#d6c8b6" />
                  <path d="M52 572 L86 546 L120 572 Z" fill="#b13a0a" />
                  {/* Arcos da Arena */}
                  <path d="M405 572 Q450 546 495 572 L495 606 L405 606 Z" fill="#e2d7c7" />
                  {/* Faixa de rio sob a Ponte das Nuvens */}
                  <path d="M770 540 C820 590, 740 700, 810 790" fill="none" stroke="#3b82f6" strokeWidth="26" strokeOpacity="0.28" />
                </g>
                <text x="26" y="560" fill="#7c4a15" fontSize="12" fontWeight="800" letterSpacing="2" fontFamily="monospace">
                  III · EXAME CHŪNIN &amp; PONTE SHINOBI
                </text>

                {/* Faixa 4: Monte Myōboku & Monumento dos Hokages */}
                <rect x="0" y="795" width="1080" height="265" fill="url(#bg-hokage)" />
                <line x1="0" y1="795" x2="1080" y2="795" stroke="#111111" strokeOpacity="0.08" strokeDasharray="6 6" />
                {/* Montanhas & Monumento dos Hokages */}
                <g opacity="0.26" stroke="#111111" strokeWidth="1.2">
                  {/* Penhasco do Monumento Hokage (à esquerda, próximo à Fase 12) */}
                  <path d="M22 930 L52 840 L118 824 L182 842 L222 930 Z" fill="#d6b49c" />
                  {/* Silhueta sutil das faces esculpidas */}
                  <circle cx="80" cy="868" r="10" fill="#f3e5d8" />
                  <circle cx="114" cy="862" r="10" fill="#f3e5d8" />
                  <circle cx="148" cy="868" r="10" fill="#f3e5d8" />
                  {/* Picos do Monte Myōboku à direita */}
                  <polygon points="940,910 995,820 1055,910" fill="#e5b899" />
                  <polygon points="720,890 765,832 810,890" fill="#ecc7ad" />
                </g>
                <text x="26" y="825" fill="#b13a0a" fontSize="12" fontWeight="800" letterSpacing="2" fontFamily="monospace">
                  IV · MONTE MYŌBOKU &amp; MONUMENTO DOS HOKAGES
                </text>
              </g>
            ) : (
              /* Faixas verticais para Mobile */
              <g>
                <rect x="0" y="0" width="420" height="475" fill="url(#bg-konoha)" />
                <text x="18" y="34" fill="#b13a0a" fontSize="11" fontWeight="800" letterSpacing="1.6" fontFamily="monospace">
                  I · VILA OCULTA DA FOLHA
                </text>
                <rect x="0" y="475" width="420" height="465" fill="url(#bg-floresta)" />
                <line x1="0" y1="475" x2="420" y2="475" stroke="#111111" strokeOpacity="0.08" strokeDasharray="6 6" />
                <text x="18" y="505" fill="#166534" fontSize="11" fontWeight="800" letterSpacing="1.6" fontFamily="monospace">
                  II · FLORESTA DA MORTE
                </text>
                <rect x="0" y="940" width="420" height="455" fill="url(#bg-chunin)" />
                <line x1="0" y1="940" x2="420" y2="940" stroke="#111111" strokeOpacity="0.08" strokeDasharray="6 6" />
                <text x="18" y="970" fill="#7c4a15" fontSize="11" fontWeight="800" letterSpacing="1.6" fontFamily="monospace">
                  III · EXAME CHŪNIN
                </text>
                <rect x="0" y="1395" width="420" height="465" fill="url(#bg-hokage)" />
                <line x1="0" y1="1395" x2="420" y2="1395" stroke="#111111" strokeOpacity="0.08" strokeDasharray="6 6" />
                <text x="18" y="1425" fill="#b13a0a" fontSize="11" fontWeight="800" letterSpacing="1.6" fontFamily="monospace">
                  IV · MONUMENTO HOKAGE
                </text>
              </g>
            )}

            {/* Grade editorial sutil */}
            <rect x="0" y="0" width={view.w} height={view.h} fill="url(#konoha-grid-sutil)" />

            {/* CAMINHO SINUOSO CONECTANDO AS 12 FASES (11 SEGMENTOS) */}
            {segmentos.map((d, idx) => {
              const destinoEstado = estados[idx + 1];
              const caminhoConcluido = estados[idx] === 'concluida' && destinoEstado !== 'bloqueada';
              const caminhoAtivo = idx === indiceSeguroSalvo - 1 || (movimentoPendente && idx === movimentoPendente.origemIdx);

              return (
                <g key={idx}>
                  {/* Base externa do caminho (trilha de pedra/pergaminho) */}
                  <path
                    d={d}
                    fill="none"
                    stroke={caminhoConcluido ? '#111111' : '#d6cec4'}
                    strokeOpacity={caminhoConcluido ? 0.9 : 0.9}
                    strokeWidth={ehMobile ? 16 : 18}
                    strokeLinecap="round"
                  />

                  {/* Miolo do caminho — usado como referência exata para getPointAtLength do Naruto */}
                  <path
                    ref={(el) => {
                      segmentoRefs.current[idx] = el;
                    }}
                    d={d}
                    fill="none"
                    stroke={caminhoConcluido ? '#ff6a13' : '#f4efe8'}
                    strokeWidth={ehMobile ? 11 : 12}
                    strokeLinecap="round"
                  />

                  {/* Linha guia interna */}
                  <path
                    d={d}
                    fill="none"
                    stroke={caminhoConcluido ? '#ffffff' : '#9c9288'}
                    strokeOpacity={caminhoConcluido ? 0.8 : 0.65}
                    strokeWidth="2.4"
                    strokeDasharray={caminhoConcluido ? '7 7' : '5 8'}
                    strokeLinecap="round"
                    className={caminhoAtivo ? 'quiz-path-ativo' : undefined}
                  />
                </g>
              );
            })}
          </svg>

          {/* OS 12 PONTOS DE MISSÃO POSICIONADOS SOBRE O CAMINHO */}
          <ol className="absolute inset-0 m-0 list-none p-0">
            {fases.map((fase, idx) => {
              const pt = pontos[idx];
              const estado = estados[idx];
              const selecionada = idx === faseSelecionadaIdx;
              const statusTema = progresso.temas[fase.id];
              const dadosPatente = statusTema?.melhorPatente
                ? DADOS_PATENTES[statusTema.melhorPatente]
                : null;

              const leftPct = (pt.x / view.w) * 100;
              const topPct = (pt.y / view.h) * 100;

              return (
                <li
                  key={fase.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                    zIndex: selecionada ? 25 : estado === 'proxima' ? 20 : 12,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => clicarNoNo(idx)}
                    aria-label={`Fase ${fase.numero}: ${fase.nomeMissao} — ${fase.temaHardware} (${
                      estado === 'concluida'
                        ? 'Concluída'
                        : estado === 'proxima'
                        ? 'Próxima missão disponível'
                        : estado === 'disponivel'
                        ? 'Disponível'
                        : 'Bloqueada'
                    })`}
                    aria-current={estado === 'proxima' ? 'step' : undefined}
                    className="group relative flex flex-col items-center focus:outline-none"
                  >
                    {/* Selo superior de destaque para a Próxima Missão */}
                    {estado === 'proxima' && (
                      <span className="pointer-events-none absolute -top-7 whitespace-nowrap rounded-full border border-[#111] bg-[#111] px-2 py-0.5 text-[0.62rem] font-extrabold uppercase tracking-wider text-white shadow-sm">
                        ★ Próxima
                      </span>
                    )}

                    {/* Medalhão / Ponto de Missão */}
                    <span
                      className={`relative grid place-items-center rounded-2xl border-2 transition-all duration-200 ${
                        ehMobile ? 'h-14 w-14' : 'h-[62px] w-[62px] sm:h-[68px] sm:w-[68px]'
                      } ${
                        estado === 'proxima'
                          ? 'quiz-node-proxima border-[#111] bg-[#ff6a13] text-[#111] group-hover:scale-105'
                          : estado === 'concluida'
                          ? 'border-[#15803d] bg-[#f0fdf4] text-[#15803d] shadow-[3px_3px_0_#15803d] group-hover:-translate-y-0.5'
                          : estado === 'disponivel'
                          ? 'border-[#111] bg-white text-[#111] shadow-[3px_3px_0_var(--violet)] group-hover:-translate-y-0.5'
                          : 'border-[#b9b0a6] bg-[#ece8e3] text-[#736b64] opacity-90'
                      } ${
                        selecionada ? 'ring-4 ring-[#ff6a13]/45 scale-[1.06]' : ''
                      }`}
                    >
                      {/* Número da fase no canto */}
                      <span
                        className={`mono absolute -left-2 -top-2 grid h-6 w-6 place-items-center rounded-full border text-[0.66rem] font-black ${
                          estado === 'concluida'
                            ? 'border-[#15803d] bg-[#15803d] text-white'
                            : estado === 'proxima'
                            ? 'border-[#111] bg-white text-[#111]'
                            : estado === 'disponivel'
                            ? 'border-[#111] bg-[#111] text-white'
                            : 'border-[#b9b0a6] bg-[#d8d1c8] text-[#57504a]'
                        }`}
                      >
                        {String(fase.numero).padStart(2, '0')}
                      </span>

                      {/* Ícone central */}
                      <span className="text-[1.4rem] sm:text-[1.55rem] leading-none" aria-hidden="true">
                        {estado === 'bloqueada' ? '🔒' : fase.icone}
                      </span>

                      {/* Selo de concluída / patente */}
                      {estado === 'concluida' && (
                        <span
                          className="absolute -bottom-2 -right-2 grid h-6 w-6 place-items-center rounded-full border border-white bg-[#15803d] text-[0.72rem] font-black text-white shadow-sm"
                          title={dadosPatente ? `Melhor patente: ${dadosPatente.nome}` : 'Concluída'}
                        >
                          ✓
                        </span>
                      )}
                    </span>

                    {/* Rótulo da fase abaixo do ponto */}
                    <span
                      className={`mt-2 block max-w-[148px] sm:max-w-[176px] rounded-xl border px-2.5 py-1 text-center transition-colors ${
                        estado === 'proxima'
                          ? 'border-[#111] bg-white shadow-[2px_2px_0_#ff6a13]'
                          : estado === 'concluida'
                          ? 'border-emerald-300 bg-white/95'
                          : estado === 'disponivel'
                          ? 'border-[var(--line)] bg-white/95'
                          : 'border-[var(--line)] bg-[#f6f4f1]/90'
                      }`}
                    >
                      <span
                        className={`block truncate text-[0.72rem] sm:text-[0.77rem] font-extrabold leading-tight ${
                          estado === 'bloqueada' ? 'text-[var(--muted)]' : 'text-[var(--fg)]'
                        }`}
                      >
                        {fase.nomeMissao}
                      </span>
                      <span className="mt-0.5 block truncate text-[0.64rem] sm:text-[0.68rem] font-medium text-[var(--muted)]">
                        {fase.temaHardware}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* PERSONAGEM NARUTO — ACOMPANHA O CAMINHO COM ANIMAÇÃO DE CORRIDA NINJA */}
          <div
            ref={narutoMarkerRef}
            data-testid="naruto-personagem"
            data-naruto-estado={estadoNaruto}
            data-naruto-fase={indiceSeguroSalvo + 1}
            className="pointer-events-none absolute z-30 will-change-[left,top]"
            style={{
              left: `${posNarutoPct.left}%`,
              top: `${posNarutoPct.top}%`,
              transform: 'translate(-50%, -86%)',
            }}
          >
            {/* Balão de fala curto durante corrida ou chegada */}
            {balaoFala && (
              <div className="mb-1 flex justify-center">
                <span className="whitespace-nowrap rounded-full border-[1.5px] border-[#111] bg-white px-2.5 py-0.5 text-[0.68rem] font-extrabold text-[#111] shadow-[2px_2px_0_#ff6a13]">
                  {balaoFala}
                </span>
              </div>
            )}

            <NarutoSprite
              estado={estadoNaruto}
              direcao={direcaoNaruto}
              className={ehMobile ? 'h-[66px] w-[66px]' : 'h-[78px] w-[78px] sm:h-[86px] sm:w-[86px]'}
            />
          </div>
        </div>

        {/* Banner discreto no rodapé do mapa caso todas as 12 fases já estejam concluídas */}
        {todasConcluidas && (
          <div className="border-t border-[var(--line)] bg-gradient-to-r from-[#fff4eb] via-white to-[#f0fdf4] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="text-[1.4rem]" aria-hidden="true">
                🔥
              </span>
              <p className="text-[0.86rem] font-bold text-[var(--fg)]">
                Todas as 12 fases da Jornada Ninja foram concluídas! Você pode refazer qualquer missão para aperfeiçoar sua patente ou encarar a Maratona.
              </p>
            </div>
            <span className="mono rounded-full border border-[#111] bg-[#ff6a13] px-3 py-1 text-[0.72rem] font-black uppercase text-[#111]">
              12/12 Concluídas
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
