'use client';

import { alternarSom, somHabilitado } from './quizProgresso';

/**
 * Motor de Áudio Sintetizado da Batalha de Computadores (Web Audio API)
 * - 100% nativo no navegador, sem arquivos externos pesados.
 * - Respeita a preferência global de áudio do Hardware Quest (`somHabilitado`) e políticas de autoplay.
 */

let ctxBatalha: AudioContext | null = null;

function obterCtx(): AudioContext | null {
  if (typeof window === 'undefined' || !somHabilitado()) return null;
  const AudioCtxClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtxClass) return null;

  if (!ctxBatalha) {
    try {
      ctxBatalha = new AudioCtxClass();
    } catch {
      return null;
    }
  }
  if (ctxBatalha.state === 'suspended') {
    ctxBatalha.resume().catch(() => {});
  }
  return ctxBatalha;
}

export function batalhaSomAtivo(): boolean {
  return somHabilitado();
}

export function alternarSomBatalha(): boolean {
  return alternarSom();
}

function tocarNota(
  ctx: AudioContext,
  freq: number,
  freqFim: number,
  inicio: number,
  duracao: number,
  tipo: OscillatorType = 'triangle',
  volume = 0.14,
) {
  try {
    const t0 = ctx.currentTime + inicio;
    const tFim = t0 + duracao;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = tipo;
    osc.frequency.setValueAtTime(freq, t0);
    if (freqFim !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqFim), tFim);
    }

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(volume, t0 + Math.min(0.012, duracao * 0.3));
    gain.gain.exponentialRampToValueAtTime(0.0001, tFim);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(tFim + 0.02);
  } catch {
    /* autoplay bloqueado */
  }
}

function tocarRuido(ctx: AudioContext, inicio: number, duracao: number, freqFiltro: number, volume = 0.1) {
  try {
    const sampleRate = ctx.sampleRate;
    const length = Math.max(1, Math.floor(sampleRate * duracao));
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = freqFiltro;
    filter.Q.value = 1.6;

    const gain = ctx.createGain();
    const t0 = ctx.currentTime + inicio;
    gain.gain.setValueAtTime(volume, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duracao);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    src.start(t0);
    src.stop(t0 + duracao + 0.02);
  } catch {
    /* ignore */
  }
}

function tocarRuidoSweep(
  ctx: AudioContext,
  inicio: number,
  duracao: number,
  freqInicio: number,
  freqFim: number,
  tipoFiltro: BiquadFilterType = 'bandpass',
  q = 1.4,
  volume = 0.1,
) {
  try {
    const sampleRate = ctx.sampleRate;
    const length = Math.max(1, Math.floor(sampleRate * duracao));
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    const t0 = ctx.currentTime + inicio;
    filter.type = tipoFiltro;
    filter.frequency.setValueAtTime(freqInicio, t0);
    filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqFim), t0 + duracao);
    filter.Q.value = q;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(volume, t0 + Math.min(0.025, duracao * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duracao);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    src.start(t0);
    src.stop(t0 + duracao + 0.02);
  } catch {
    /* ignore */
  }
}

/** Efeito "POOF!" suave de fumaça ninja (estilo jutsu de Naruto). */
function tocarPoofFumaca(ctx: AudioContext, inicio: number, volume = 0.14): void {
  // Sopro de ar encorpado
  tocarRuidoSweep(ctx, inicio, 0.26, 950, 210, 'lowpass', 1.1, volume);
  // Batida grave macia da explosão de fumaça
  tocarNota(ctx, 135, 52, inicio, 0.16, 'sine', volume * 0.9);
}

/** Som metálico limpo de kunai batendo em aço (harmônicos metálicos sem zumbido). */
function tocarKunaiClang(ctx: AudioContext, inicio: number, pitch = 1.0, volume = 0.085): void {
  // Parciais metálicas inarmônicas com decaimento rápido (som de lâmina *CLING!*)
  tocarNota(ctx, 2450 * pitch, 2320 * pitch, inicio, 0.16, 'sine', volume * 0.85);
  tocarNota(ctx, 3890 * pitch, 3760 * pitch, inicio, 0.13, 'sine', volume * 0.55);
  tocarNota(ctx, 5420 * pitch, 5150 * pitch, inicio, 0.09, 'triangle', volume * 0.35);
  // Estalo agudo do impacto das lâminas
  tocarRuidoSweep(ctx, inicio, 0.045, 4800 * pitch, 2400 * pitch, 'highpass', 1.5, volume * 0.7);
}

/** Som mecânico suave de peça/chassi de PC batendo no meio do confronto. */
function tocarPecaPcImpacto(ctx: AudioContext, inicio: number, pitch = 1.0): void {
  // Batida oca de metal/gabinete + clique rápido de trava/dissipador
  tocarNota(ctx, 210 * pitch, 105 * pitch, inicio, 0.09, 'sine', 0.13);
  tocarNota(ctx, 880 * pitch, 640 * pitch, inicio + 0.015, 0.055, 'triangle', 0.065);
  tocarRuidoSweep(ctx, inicio, 0.05, 1600, 750, 'bandpass', 2.0, 0.07);
}

/** Clique mecânico discreto de encaixe de componente (passos 1..5). */
export function tocarSomEncaixePeca(passo: number): void {
  const ctx = obterCtx();
  if (!ctx) return;
  const base = 320 + passo * 55;
  tocarNota(ctx, base, base * 1.35, 0, 0.055, 'triangle', 0.1);
  tocarNota(ctx, base * 1.7, base * 1.25, 0.035, 0.04, 'sine', 0.06);
}

/** Fechamento firme da tampa de vidro do gabinete. */
export function tocarSomFecharGabinete(): void {
  const ctx = obterCtx();
  if (!ctx) return;
  tocarNota(ctx, 185, 90, 0, 0.12, 'sine', 0.15);
  tocarRuido(ctx, 0.01, 0.07, 900, 0.06);
}

/** Som de batalha ninja + hardware: POOF de fumaça, kunais batendo e peças de PC no meio. */
export function tocarSomConfrontoCartoon(): void {
  const ctx = obterCtx();
  if (!ctx) return;

  // 0.00s — POOF! da fumaça de jutsu surgindo
  tocarPoofFumaca(ctx, 0.0, 0.14);

  // 0.24s — Primeira batida de kunai (*CLING!*)
  tocarKunaiClang(ctx, 0.24, 1.0, 0.085);

  // 0.48s — Peça/gabinete de PC batendo no meio (*clack* mecânico)
  tocarPecaPcImpacto(ctx, 0.48, 1.0);

  // 0.72s — Whoosh de shuriken/kunai no ar + segundo choque de lâminas (*SHING!*)
  tocarRuidoSweep(ctx, 0.64, 0.18, 700, 2400, 'bandpass', 1.8, 0.07);
  tocarKunaiClang(ctx, 0.78, 1.18, 0.09);

  // 1.06s — Outro clique/batida de peça de PC + resposta rápida de kunai
  tocarPecaPcImpacto(ctx, 1.06, 1.22);
  tocarKunaiClang(ctx, 1.22, 0.92, 0.08);

  // 1.54s — Golpe decisivo: batida grave limpa + kunai final + fumaça dissipando
  tocarNota(ctx, 150, 48, 1.54, 0.22, 'sine', 0.16);
  tocarKunaiClang(ctx, 1.56, 1.08, 0.095);
  tocarRuidoSweep(ctx, 1.62, 0.3, 1100, 260, 'lowpass', 1.0, 0.09);
}

/** Fanfarra curta e agradável de resultado da batalha. */
export function tocarSomResultadoBatalha(temVencedor: boolean): void {
  const ctx = obterCtx();
  if (!ctx) return;
  if (temVencedor) {
    // Acorde vitorioso suave (sem zumbido irritante)
    tocarNota(ctx, 523.25, 523.25, 0.06, 0.12, 'triangle', 0.12);
    tocarNota(ctx, 659.25, 659.25, 0.16, 0.12, 'triangle', 0.12);
    tocarNota(ctx, 783.99, 783.99, 0.26, 0.15, 'triangle', 0.13);
    tocarNota(ctx, 1046.5, 1046.5, 0.38, 0.36, 'sine', 0.15);
  } else {
    tocarNota(ctx, 440, 440, 0.06, 0.14, 'triangle', 0.11);
    tocarNota(ctx, 554.37, 554.37, 0.2, 0.22, 'triangle', 0.12);
  }
}
