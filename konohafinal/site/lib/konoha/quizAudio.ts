'use client';

import { alternarSom, somHabilitado } from './quizProgresso';

/**
 * Motor de Efeitos Sonoros Temáticos do Quiz (Web Audio API)
 *
 * - Síntese 100% original inspirada na escala pentatônica japonesa (sem áudio protegido por direitos autorais).
 * - Controle de canal único para evitar sobreposição indesejada de efeitos simultâneos.
 * - Volume moderado e suave, respeitando políticas de autoplay dos navegadores.
 * - Integrado diretamente à preferência de áudio existente (`konoha_quiz_som_ativo`).
 */

let ctxAudio: AudioContext | null = null;
let nosAtivos: AudioNode[] = [];
let osciladoresAtivos: AudioScheduledSourceNode[] = [];
let intervaloCorrida: ReturnType<typeof setInterval> | null = null;
let passoCorridaIdx = 0;

function obterContexto(permitirCriar = true): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctxAudio && !permitirCriar) return null;

  const AudioCtxClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

  if (!AudioCtxClass) return null;

  if (!ctxAudio) {
    try {
      ctxAudio = new AudioCtxClass();
    } catch {
      return null;
    }
  }

  if (ctxAudio.state === 'suspended') {
    ctxAudio.resume().catch(() => {
      /* navegador aguardando primeira interação do usuário */
    });
  }

  return ctxAudio;
}

/**
 * Interrompe qualquer efeito transitório ativo antes de tocar o próximo,
 * garantindo que vários efeitos nunca se sobreponham de forma confusa.
 */
export function pararEfeitosTransitorios(): void {
  const agora = ctxAudio?.currentTime ?? 0;
  for (const osc of osciladoresAtivos) {
    try {
      osc.stop(agora + 0.01);
      osc.disconnect();
    } catch {
      /* nó já encerrado */
    }
  }
  for (const no of nosAtivos) {
    try {
      no.disconnect();
    } catch {
      /* nó já desconectado */
    }
  }
  osciladoresAtivos = [];
  nosAtivos = [];
}

export function pararTodosOsSonsQuiz(): void {
  pararSomCorridaNinja();
  pararEfeitosTransitorios();
}

export function quizSomAtivo(): boolean {
  return somHabilitado();
}

export function alternarSomQuiz(): boolean {
  const novoEstado = alternarSom();
  if (!novoEstado) {
    pararTodosOsSonsQuiz();
  }
  return novoEstado;
}

function agendarNota(
  ctx: AudioContext,
  opts: {
    freq: number;
    freqFim?: number;
    inicio: number;
    duracao: number;
    tipo?: OscillatorType;
    volume?: number;
    ataque?: number;
    registrarNoCanal?: boolean;
  }
) {
  const {
    freq,
    freqFim,
    inicio,
    duracao,
    tipo = 'triangle',
    volume = 0.14,
    ataque = 0.015,
    registrarNoCanal = true,
  } = opts;

  const t0 = ctx.currentTime + inicio;
  const tFim = t0 + duracao;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = tipo;
  osc.frequency.setValueAtTime(freq, t0);
  if (freqFim && freqFim !== freq) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqFim), tFim);
  }

  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.linearRampToValueAtTime(volume, t0 + Math.min(ataque, duracao * 0.4));
  gain.gain.exponentialRampToValueAtTime(0.0001, tFim);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(t0);
  osc.stop(tFim + 0.02);

  if (registrarNoCanal) {
    osciladoresAtivos.push(osc);
    nosAtivos.push(gain);
  }

  osc.onended = () => {
    try {
      osc.disconnect();
      gain.disconnect();
    } catch {
      /* já limpo */
    }
    if (registrarNoCanal) {
      osciladoresAtivos = osciladoresAtivos.filter((o) => o !== osc);
      nosAtivos = nosAtivos.filter((n) => n !== gain);
    }
  };
}

function agendarRuidoFiltrado(
  ctx: AudioContext,
  opts: {
    inicio: number;
    duracao: number;
    freqFiltro: number;
    q?: number;
    volume?: number;
    registrarNoCanal?: boolean;
  }
) {
  const {
    inicio,
    duracao,
    freqFiltro,
    q = 2.4,
    volume = 0.06,
    registrarNoCanal = true,
  } = opts;

  const tamanhoBuffer = Math.max(1, Math.floor(ctx.sampleRate * duracao));
  const buffer = ctx.createBuffer(1, tamanhoBuffer, ctx.sampleRate);
  const canal = buffer.getChannelData(0);
  for (let i = 0; i < tamanhoBuffer; i++) {
    canal[i] = Math.random() * 2 - 1;
  }

  const fonte = ctx.createBufferSource();
  fonte.buffer = buffer;

  const filtro = ctx.createBiquadFilter();
  filtro.type = 'bandpass';
  filtro.frequency.setValueAtTime(freqFiltro, ctx.currentTime + inicio);
  filtro.Q.setValueAtTime(q, ctx.currentTime + inicio);

  const gain = ctx.createGain();
  const t0 = ctx.currentTime + inicio;
  const tFim = t0 + duracao;
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.linearRampToValueAtTime(volume, t0 + Math.min(0.02, duracao * 0.35));
  gain.gain.exponentialRampToValueAtTime(0.0001, tFim);

  fonte.connect(filtro);
  filtro.connect(gain);
  gain.connect(ctx.destination);

  fonte.start(t0);
  fonte.stop(tFim + 0.02);

  if (registrarNoCanal) {
    osciladoresAtivos.push(fonte);
    nosAtivos.push(filtro, gain);
  }

  fonte.onended = () => {
    try {
      fonte.disconnect();
      filtro.disconnect();
      gain.disconnect();
    } catch {
      /* já limpo */
    }
    if (registrarNoCanal) {
      osciladoresAtivos = osciladoresAtivos.filter((o) => o !== fonte);
      nosAtivos = nosAtivos.filter((n) => n !== filtro && n !== gain);
    }
  };
}

function executarEfeito(fn: (ctx: AudioContext) => void, interromperCorrida = false): boolean {
  if (!somHabilitado()) return false;
  const ctx = obterContexto(true);
  if (!ctx) return false;
  if (ctx.state === 'suspended') {
    // Ainda bloqueado por política de autoplay antes da interação do usuário
    return false;
  }

  if (interromperCorrida) {
    pararSomCorridaNinja();
  }
  pararEfeitosTransitorios();

  try {
    fn(ctx);
    return true;
  } catch {
    return false;
  }
}

/**
 * 1. Entrada no Quiz — Ambientação ninja curta (flauta shakuhachi + dedilhado pentatônico koto)
 */
export function tocarSomEntradaQuiz(): boolean {
  return executarEfeito((ctx) => {
    // Sopro leve de bambu
    agendarRuidoFiltrado(ctx, { inicio: 0.0, duracao: 0.42, freqFiltro: 1350, q: 3.5, volume: 0.032 });
    // Frase curta pentatônica japonesa: D5 -> E5 -> A5
    agendarNota(ctx, { freq: 587.33, inicio: 0.0, duracao: 0.16, tipo: 'sine', volume: 0.09, ataque: 0.03 });
    agendarNota(ctx, { freq: 659.25, inicio: 0.12, duracao: 0.16, tipo: 'triangle', volume: 0.095, ataque: 0.02 });
    agendarNota(ctx, { freq: 880.0, inicio: 0.24, duracao: 0.34, tipo: 'sine', volume: 0.11, ataque: 0.025 });
  });
}

/**
 * 2. Seleção de fase — Som curto de pergaminho / claque de madeira (hyōshigi)
 */
export function tocarSomSelecaoFase(): void {
  executarEfeito((ctx) => {
    agendarNota(ctx, { freq: 1120, freqFim: 840, inicio: 0.0, duracao: 0.055, tipo: 'triangle', volume: 0.11, ataque: 0.004 });
    agendarNota(ctx, { freq: 1480, freqFim: 1320, inicio: 0.045, duracao: 0.065, tipo: 'sine', volume: 0.085, ataque: 0.004 });
  });
}

/**
 * 3. Início da missão — Pulso curto de tambor taiko + acorde shinobi ascendente
 */
export function tocarSomInicioMissao(): void {
  executarEfeito((ctx) => {
    // Tambor taiko curto
    agendarNota(ctx, { freq: 148, freqFim: 68, inicio: 0.0, duracao: 0.17, tipo: 'sine', volume: 0.19, ataque: 0.005 });
    agendarRuidoFiltrado(ctx, { inicio: 0.0, duracao: 0.06, freqFiltro: 380, q: 1.5, volume: 0.065 });
    // Motivo koto decidido: D4 -> A4 -> D5
    agendarNota(ctx, { freq: 293.66, inicio: 0.05, duracao: 0.11, tipo: 'triangle', volume: 0.11, ataque: 0.008 });
    agendarNota(ctx, { freq: 440.0, inicio: 0.13, duracao: 0.12, tipo: 'triangle', volume: 0.12, ataque: 0.008 });
    agendarNota(ctx, { freq: 587.33, inicio: 0.21, duracao: 0.24, tipo: 'sine', volume: 0.13, ataque: 0.01 });
  }, true);
}

/**
 * 4. Resposta correta — Efeito positivo limpo de acerto (chakra chime)
 */
export function tocarSomAcertoNinja(): void {
  executarEfeito((ctx) => {
    agendarNota(ctx, { freq: 587.33, inicio: 0.0, duracao: 0.1, tipo: 'triangle', volume: 0.13, ataque: 0.008 });
    agendarNota(ctx, { freq: 880.0, inicio: 0.075, duracao: 0.13, tipo: 'triangle', volume: 0.14, ataque: 0.008 });
    agendarNota(ctx, { freq: 1174.66, inicio: 0.15, duracao: 0.24, tipo: 'sine', volume: 0.14, ataque: 0.01 });
  });
}

/**
 * 5. Resposta incorreta — Efeito discreto e respeitoso de erro
 */
export function tocarSomErroNinja(): void {
  executarEfeito((ctx) => {
    agendarNota(ctx, { freq: 261.63, freqFim: 233.08, inicio: 0.0, duracao: 0.12, tipo: 'triangle', volume: 0.11, ataque: 0.008 });
    agendarNota(ctx, { freq: 207.65, freqFim: 185.0, inicio: 0.11, duracao: 0.18, tipo: 'sine', volume: 0.1, ataque: 0.008 });
  });
}

/**
 * 6. Conclusão da fase — Fanfarra curta e marcante de missão cumprida
 */
export function tocarSomConclusaoFase(): void {
  executarEfeito((ctx) => {
    // Taiko de vitória
    agendarNota(ctx, { freq: 155, freqFim: 72, inicio: 0.0, duracao: 0.16, tipo: 'sine', volume: 0.18, ataque: 0.005 });
    // Arpejo heroico pentatônico: D5 -> G5 -> A5 -> D6
    agendarNota(ctx, { freq: 587.33, inicio: 0.03, duracao: 0.13, tipo: 'triangle', volume: 0.13 });
    agendarNota(ctx, { freq: 783.99, inicio: 0.14, duracao: 0.13, tipo: 'triangle', volume: 0.14 });
    agendarNota(ctx, { freq: 880.0, inicio: 0.25, duracao: 0.15, tipo: 'triangle', volume: 0.15 });
    agendarNota(ctx, { freq: 1174.66, inicio: 0.37, duracao: 0.42, tipo: 'sine', volume: 0.16 });
    agendarNota(ctx, { freq: 587.33, inicio: 0.37, duracao: 0.38, tipo: 'triangle', volume: 0.08 });
  }, true);
}

/**
 * 7. Desbloqueio de nova fase — Efeito cintilante de selo rompido / conquista
 */
export function tocarSomDesbloqueioFase(): void {
  executarEfeito((ctx) => {
    agendarRuidoFiltrado(ctx, { inicio: 0.0, duracao: 0.18, freqFiltro: 2200, q: 3.0, volume: 0.035 });
    agendarNota(ctx, { freq: 659.25, inicio: 0.02, duracao: 0.11, tipo: 'sine', volume: 0.11 });
    agendarNota(ctx, { freq: 880.0, inicio: 0.1, duracao: 0.12, tipo: 'sine', volume: 0.12 });
    agendarNota(ctx, { freq: 987.77, inicio: 0.18, duracao: 0.13, tipo: 'triangle', volume: 0.12 });
    agendarNota(ctx, { freq: 1318.51, inicio: 0.27, duracao: 0.34, tipo: 'sine', volume: 0.14 });
  });
}

/**
 * 8. Naruto caminhando / corrida ninja — Passos leves e brisa de velocidade (sutil e não repetitivo)
 */
export function iniciarSomCorridaNinja(): void {
  pararSomCorridaNinja();
  if (!somHabilitado()) return;
  const ctx = obterContexto(true);
  if (!ctx || ctx.state === 'suspended') return;

  passoCorridaIdx = 0;

  const tocarPasso = () => {
    if (!somHabilitado()) {
      pararSomCorridaNinja();
      return;
    }
    const c = obterContexto(false);
    if (!c || c.state !== 'running') return;

    // Varia levemente a frequência a cada passo para soar natural e não repetitivo
    const alternancia = passoCorridaIdx % 2 === 0 ? 1 : 1.12;
    const microVar = 0.96 + (passoCorridaIdx % 3) * 0.03;
    passoCorridaIdx += 1;

    try {
      // Toque sutil de sandália ninja na trilha
      agendarRuidoFiltrado(c, {
        inicio: 0,
        duracao: 0.055,
        freqFiltro: 640 * alternancia * microVar,
        q: 1.8,
        volume: 0.038,
        registrarNoCanal: false,
      });
      // Pequeno sopro de vento a cada dois passos
      if (passoCorridaIdx % 2 === 1) {
        agendarRuidoFiltrado(c, {
          inicio: 0.03,
          duracao: 0.09,
          freqFiltro: 1650 * microVar,
          q: 2.6,
          volume: 0.022,
          registrarNoCanal: false,
        });
      }
    } catch {
      /* ignora falhas transitórias */
    }
  };

  tocarPasso();
  intervaloCorrida = setInterval(tocarPasso, 210);
}

export function pararSomCorridaNinja(): void {
  if (intervaloCorrida !== null) {
    clearInterval(intervaloCorrida);
    intervaloCorrida = null;
  }
}

/**
 * 9. Chegada ao próximo nível — Som curto de aterrissagem e comemoração
 */
export function tocarSomChegadaNivel(): void {
  executarEfeito((ctx) => {
    // Pequeno pulso de aterrissagem
    agendarNota(ctx, { freq: 210, freqFim: 115, inicio: 0.0, duracao: 0.08, tipo: 'sine', volume: 0.11, ataque: 0.005 });
    // Acorde curto de chegada triunfante
    agendarNota(ctx, { freq: 880.0, inicio: 0.06, duracao: 0.22, tipo: 'triangle', volume: 0.12 });
    agendarNota(ctx, { freq: 1174.66, inicio: 0.12, duracao: 0.3, tipo: 'sine', volume: 0.14 });
  }, true);
}
