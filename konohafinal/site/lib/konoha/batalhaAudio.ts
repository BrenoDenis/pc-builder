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

/** Clique mecânico discreto de encaixe de componente (passos 1..5). */
export function tocarSomEncaixePeca(passo: number): void {
  const ctx = obterCtx();
  if (!ctx) return;
  const base = 320 + passo * 55;
  tocarNota(ctx, base, base * 1.35, 0, 0.055, 'triangle', 0.11);
  tocarNota(ctx, base * 1.8, base * 1.2, 0.04, 0.045, 'square', 0.05);
}

/** Fechamento firme da tampa de vidro do gabinete. */
export function tocarSomFecharGabinete(): void {
  const ctx = obterCtx();
  if (!ctx) return;
  tocarNota(ctx, 190, 95, 0, 0.12, 'sine', 0.16);
  tocarRuido(ctx, 0.01, 0.08, 900, 0.07);
}

/** Som divertido do confronto cartoon (nuvem de poeira + POW / CLACK / BZZT). */
export function tocarSomConfrontoCartoon(): void {
  const ctx = obterCtx();
  if (!ctx) return;
  // Whoosh de aproximação
  tocarRuido(ctx, 0.0, 0.25, 500, 0.09);
  // POW!
  tocarNota(ctx, 240, 70, 0.28, 0.14, 'sawtooth', 0.14);
  tocarRuido(ctx, 0.28, 0.12, 1200, 0.11);
  // CLACK!
  tocarNota(ctx, 680, 290, 0.72, 0.09, 'square', 0.09);
  tocarNota(ctx, 520, 880, 0.85, 0.08, 'triangle', 0.09);
  // BZZT! (faísca elétrica)
  tocarNota(ctx, 180, 140, 1.18, 0.18, 'sawtooth', 0.1);
  tocarRuido(ctx, 1.18, 0.16, 2600, 0.09);
  // Impacto final
  tocarNota(ctx, 310, 85, 1.62, 0.18, 'sawtooth', 0.15);
  tocarRuido(ctx, 1.62, 0.15, 900, 0.12);
}

/** Fanfarra curta de vitória + glitch cômico de BSOD no perdedor. */
export function tocarSomResultadoBatalha(temVencedor: boolean): void {
  const ctx = obterCtx();
  if (!ctx) return;
  if (temVencedor) {
    // Mini glitch cômico seguido de acorde vitorioso
    tocarNota(ctx, 210, 95, 0.0, 0.14, 'sawtooth', 0.07);
    tocarNota(ctx, 523.25, 523.25, 0.14, 0.12, 'triangle', 0.14);
    tocarNota(ctx, 659.25, 659.25, 0.24, 0.12, 'triangle', 0.14);
    tocarNota(ctx, 783.99, 783.99, 0.34, 0.16, 'triangle', 0.16);
    tocarNota(ctx, 1046.5, 1046.5, 0.46, 0.38, 'sine', 0.18);
  } else {
    tocarNota(ctx, 440, 440, 0.0, 0.14, 'triangle', 0.12);
    tocarNota(ctx, 554.37, 554.37, 0.14, 0.22, 'triangle', 0.14);
  }
}
