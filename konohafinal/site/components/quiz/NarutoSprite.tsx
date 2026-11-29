'use client';

import React from 'react';
import './quiz-mapa.css';

export type EstadoAnimacaoNaruto = 'parado' | 'correndo' | 'comemorando';
export type DirecaoNaruto = 'direita' | 'esquerda';

interface NarutoSpriteProps {
  estado: EstadoAnimacaoNaruto;
  direcao?: DirecaoNaruto;
  className?: string;
}

/**
 * Personagem Naruto em vetor editorial (traço preto #111 e laranja Konoha #ff6a13),
 * totalmente integrado à identidade visual da Konoha Hardware.
 *
 * Possui 3 estados animados:
 * - `parado`: postura firme de prontidão, respiração suave e fitas da bandana ao vento.
 * - `correndo`: clássica corrida ninja (corpo inclinado para frente, braços para trás,
 *   pernas em movimento alternado, faixas de velocidade e poeira nos passos).
 * - `comemorando`: salto de chegada / comemoração com punho erguido e brilho de chakra.
 */
export default function NarutoSprite({
  estado,
  direcao = 'direita',
  className = '',
}: NarutoSpriteProps) {
  const viradoEsquerda = direcao === 'esquerda';

  return (
    <div
      className={`relative select-none pointer-events-none ${className}`}
      style={{
        transform: viradoEsquerda ? 'scaleX(-1)' : undefined,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 96 96"
        className="h-full w-full overflow-visible drop-shadow-[0_3px_2px_rgba(17,17,17,0.22)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Sombra no chão */}
        <ellipse
          cx="48"
          cy="86"
          rx={estado === 'correndo' ? 22 : estado === 'comemorando' ? 14 : 18}
          ry="4.5"
          fill="#111111"
          fillOpacity={estado === 'comemorando' ? 0.18 : 0.24}
        />

        {/* ============================================================
            ESTADO 1: CORRIDA NINJA (NARUTO RUN)
            - Corpo inclinado para frente
            - Braços posicionados para trás
            - Pernas em movimento alternado
            - Linhas de velocidade e nuvens de poeira
           ============================================================ */}
        {estado === 'correndo' && (
          <g>
            {/* Linhas de velocidade */}
            <g className="naruto-speed-line-1">
              <line x1="2" y1="30" x2="22" y2="30" stroke="#ff6a13" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="6" y1="42" x2="24" y2="42" stroke="#111111" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" />
            </g>
            <g className="naruto-speed-line-2">
              <line x1="0" y1="54" x2="18" y2="54" stroke="#ff6a13" strokeWidth="2" strokeLinecap="round" />
            </g>

            {/* Nuvens de poeira nos pés */}
            <g className="naruto-dust-1">
              <circle cx="24" cy="82" r="5" fill="#e7ded2" stroke="#b5a695" strokeWidth="1.2" />
              <circle cx="17" cy="84" r="3.5" fill="#f3ede4" />
            </g>
            <g className="naruto-dust-2">
              <circle cx="31" cy="83" r="4.2" fill="#e7ded2" stroke="#b5a695" strokeWidth="1" />
              <circle cx="25" cy="79" r="3" fill="#f6f4f1" />
            </g>

            <g className="naruto-run-body">
              {/* Perna traseira (alternada) */}
              <g className="naruto-leg-back">
                <path
                  d="M44 60 L34 74 L26 78"
                  stroke="#ff6a13"
                  strokeWidth="7.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M44 60 L34 74 L26 78"
                  stroke="#111111"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.25"
                />
                {/* Sandália ninja azul */}
                <rect x="20" y="75" width="10" height="5.5" rx="2.5" fill="#1d3557" stroke="#111111" strokeWidth="1.8" />
              </g>

              {/* Braço traseiro esticado para trás (Naruto Run) */}
              <path
                d="M48 44 L17 34"
                stroke="#18181b"
                strokeWidth="6.5"
                strokeLinecap="round"
              />
              <path
                d="M36 40 L17 34"
                stroke="#ff6a13"
                strokeWidth="5.2"
                strokeLinecap="round"
              />
              {/* Mão estendida para trás */}
              <circle cx="15" cy="33.5" r="3.4" fill="#fcd5b5" stroke="#111111" strokeWidth="1.7" />

              {/* Perna dianteira (alternada) */}
              <g className="naruto-leg-front">
                <path
                  d="M48 60 L58 72 L52 82"
                  stroke="#ff6a13"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Faixa na perna + bolsa de kunai */}
                <rect x="51" y="66" width="6.5" height="4" rx="1" fill="#ffffff" stroke="#111111" strokeWidth="1.3" />
                {/* Sandália ninja azul */}
                <rect x="48" y="79" width="11" height="5.5" rx="2.5" fill="#1d3557" stroke="#111111" strokeWidth="1.8" />
              </g>

              {/* Tronco inclinado para frente (~38°) */}
              <g transform="translate(50 52) rotate(36)">
                {/* Jaqueta laranja e preta */}
                <rect
                  x="-10"
                  y="-16"
                  width="20"
                  height="25"
                  rx="7"
                  fill="#ff6a13"
                  stroke="#111111"
                  strokeWidth="2.2"
                />
                {/* Ombros pretos da jaqueta */}
                <path
                  d="M-9.5 -9 C-9.5 -14 -5 -16 0 -16 C5 -16 9.5 -14 9.5 -9 L9.5 -4 L-9.5 -4 Z"
                  fill="#18181b"
                  stroke="#111111"
                  strokeWidth="1.8"
                />
                {/* Zíper central branco */}
                <line x1="2" y1="-14" x2="2" y2="8" stroke="#ffffff" strokeWidth="1.8" />
                {/* Gola alta */}
                <path d="M-7 -15 L0 -19 L7 -15" fill="#ff6a13" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
              </g>

              {/* Braço dianteiro também lançado para trás (clássica corrida Naruto!) */}
              <path
                d="M52 46 L21 43"
                stroke="#18181b"
                strokeWidth="6.8"
                strokeLinecap="round"
              />
              <path
                d="M39 45 L21 43"
                stroke="#ff6a13"
                strokeWidth="5.4"
                strokeLinecap="round"
              />
              {/* Mão estendida para trás */}
              <circle cx="19" cy="43" r="3.6" fill="#fcd5b5" stroke="#111111" strokeWidth="1.8" />

              {/* Cabeça inclinada para frente */}
              <g transform="translate(65 30) rotate(14)">
                {/* Fitas da bandana esvoaçando para trás */}
                <g className="naruto-headband-tail">
                  <path
                    d="M-13 -3 Q-24 -7 -33 -2"
                    stroke="#1d3557"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M-13 0 Q-23 2 -31 6"
                    stroke="#1d3557"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </g>

                {/* Rosto */}
                <circle cx="0" cy="0" r="13.5" fill="#fcd5b5" stroke="#111111" strokeWidth="2.2" />

                {/* Cabelo amarelo espetado */}
                <path
                  d="M-14 -4 L-19 -11 L-10 -11 L-13 -20 L-3 -14 L2 -23 L7 -14 L15 -19 L12 -10 L19 -8 L13 -2 Z"
                  fill="#fbbf24"
                  stroke="#111111"
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                />

                {/* Bandana de Konoha */}
                <rect x="-13.5" y="-8.5" width="27" height="6.2" rx="2.5" fill="#1d3557" stroke="#111111" strokeWidth="1.9" />
                <rect x="-4.5" y="-7.6" width="12" height="4.4" rx="1.2" fill="#e2e8f0" stroke="#111111" strokeWidth="1.3" />
                {/* Símbolo simplificado da Folha */}
                <path d="M-1 -5.4 Q2 -6.8 4 -5.2 Q2 -4 0.5 -4.9" stroke="#111111" strokeWidth="1.1" strokeLinecap="round" />

                {/* Olho determinado */}
                <ellipse cx="6" cy="2" rx="2.4" ry="2.7" fill="#1d4ed8" stroke="#111111" strokeWidth="1.2" />
                <circle cx="6.7" cy="1.3" r="0.8" fill="#ffffff" />
                <path d="M2.5 -0.8 L9 -1.5" stroke="#111111" strokeWidth="1.8" strokeLinecap="round" />

                {/* Marquinhas nas bochechas (bigodes) */}
                <line x1="3" y1="5.5" x2="7.5" y2="5.2" stroke="#111111" strokeWidth="1.1" strokeLinecap="round" />
                <line x1="3" y1="7.8" x2="7.5" y2="7.6" stroke="#111111" strokeWidth="1.1" strokeLinecap="round" />

                {/* Sorriso confiante */}
                <path d="M6.5 9.2 Q9.5 10.5 11.2 8.6" stroke="#111111" strokeWidth="1.5" strokeLinecap="round" />
              </g>
            </g>
          </g>
        )}

        {/* ============================================================
            ESTADO 2: PARADO / PRONTIDÃO (IDLE)
           ============================================================ */}
        {estado === 'parado' && (
          <g className="naruto-idle">
            {/* Pernas firmes */}
            <rect x="37" y="61" width="9" height="19" rx="4" fill="#ff6a13" stroke="#111111" strokeWidth="2.1" />
            <rect x="50" y="61" width="9" height="19" rx="4" fill="#ff6a13" stroke="#111111" strokeWidth="2.1" />
            {/* Faixa branca na perna direita */}
            <rect x="50" y="67" width="9" height="4" fill="#ffffff" stroke="#111111" strokeWidth="1.4" />
            {/* Sandálias ninja */}
            <rect x="35.5" y="78" width="11.5" height="6" rx="2.5" fill="#1d3557" stroke="#111111" strokeWidth="2" />
            <rect x="49" y="78" width="11.5" height="6" rx="2.5" fill="#1d3557" stroke="#111111" strokeWidth="2" />

            {/* Tronco jaqueta laranja e preta */}
            <rect x="34" y="40" width="28" height="25" rx="8" fill="#ff6a13" stroke="#111111" strokeWidth="2.2" />
            <path
              d="M34.5 47 C34.5 42 39 40 48 40 C57 40 61.5 42 61.5 47 L61.5 51 L34.5 51 Z"
              fill="#18181b"
              stroke="#111111"
              strokeWidth="1.8"
            />
            <line x1="48" y1="41" x2="48" y2="64" stroke="#ffffff" strokeWidth="2" />

            {/* Braços relaxados em prontidão */}
            <path d="M35 45 L26 57" stroke="#18181b" strokeWidth="7" strokeLinecap="round" />
            <path d="M32 49 L26 57" stroke="#ff6a13" strokeWidth="5.2" strokeLinecap="round" />
            <circle cx="25.5" cy="58.5" r="3.6" fill="#fcd5b5" stroke="#111111" strokeWidth="1.8" />

            <path d="M61 45 L70 56" stroke="#18181b" strokeWidth="7" strokeLinecap="round" />
            <path d="M64 49 L70 56" stroke="#ff6a13" strokeWidth="5.2" strokeLinecap="round" />
            <circle cx="70.5" cy="57.5" r="3.6" fill="#fcd5b5" stroke="#111111" strokeWidth="1.8" />

            {/* Cabeça */}
            <g transform="translate(48 25)">
              {/* Fitas da bandana atrás */}
              <g className="naruto-headband-tail-idle">
                <path d="M-13 -2 Q-22 -4 -26 2" stroke="#1d3557" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M-13 1 Q-20 4 -24 9" stroke="#1d3557" strokeWidth="2.8" strokeLinecap="round" />
              </g>

              {/* Rosto */}
              <circle cx="0" cy="1" r="14.5" fill="#fcd5b5" stroke="#111111" strokeWidth="2.2" />

              {/* Cabelo amarelo espetado */}
              <path
                d="M-15 -3 L-20 -11 L-11 -11 L-13 -21 L-4 -15 L1 -24 L6 -15 L15 -20 L12 -11 L20 -9 L14 -2 Z"
                fill="#fbbf24"
                stroke="#111111"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />

              {/* Bandana Konoha */}
              <rect x="-14.5" y="-8.5" width="29" height="6.5" rx="2.5" fill="#1d3557" stroke="#111111" strokeWidth="2" />
              <rect x="-6.5" y="-7.5" width="13" height="4.5" rx="1.2" fill="#e2e8f0" stroke="#111111" strokeWidth="1.3" />
              <path d="M-2.2 -5.2 Q0.5 -6.8 2.8 -5.1 Q0.6 -3.8 -0.8 -4.8" stroke="#111111" strokeWidth="1.2" strokeLinecap="round" />

              {/* Olhos */}
              <ellipse cx="-5" cy="2.5" rx="2.3" ry="2.7" fill="#1d4ed8" stroke="#111111" strokeWidth="1.2" />
              <circle cx="-4.3" cy="1.8" r="0.8" fill="#ffffff" />
              <ellipse cx="5.5" cy="2.5" rx="2.3" ry="2.7" fill="#1d4ed8" stroke="#111111" strokeWidth="1.2" />
              <circle cx="6.2" cy="1.8" r="0.8" fill="#ffffff" />

              {/* Bigodes */}
              <line x1="-11.5" y1="5.5" x2="-7.2" y2="5.8" stroke="#111111" strokeWidth="1.1" strokeLinecap="round" />
              <line x1="-11.2" y1="7.8" x2="-7" y2="8" stroke="#111111" strokeWidth="1.1" strokeLinecap="round" />
              <line x1="7.2" y1="5.8" x2="11.5" y2="5.5" stroke="#111111" strokeWidth="1.1" strokeLinecap="round" />
              <line x1="7" y1="8" x2="11.2" y2="7.8" stroke="#111111" strokeWidth="1.1" strokeLinecap="round" />

              {/* Sorriso */}
              <path d="M-3.5 9.2 Q0.2 12 4 9.2" stroke="#111111" strokeWidth="1.6" strokeLinecap="round" />
            </g>
          </g>
        )}

        {/* ============================================================
            ESTADO 3: CHEGADA / COMEMORAÇÃO (CELEBRATING)
           ============================================================ */}
        {estado === 'comemorando' && (
          <g className="naruto-celebrate">
            {/* Brilho de chakra / estrelinhas */}
            <g className="naruto-chakra-spark">
              <circle cx="48" cy="42" r="32" stroke="#ff6a13" strokeWidth="2.2" strokeDasharray="6 6" opacity="0.65" />
              <path d="M16 20 L18 14 L20 20 L26 22 L20 24 L18 30 L16 24 L10 22 Z" fill="#ff6a13" stroke="#111111" strokeWidth="1.2" />
              <path d="M76 16 L77.5 11.5 L79 16 L83.5 17.5 L79 19 L77.5 23.5 L76 19 L71.5 17.5 Z" fill="#fbbf24" stroke="#111111" strokeWidth="1.2" />
            </g>

            {/* Pernas em salto alegre */}
            <path d="M41 61 L35 76" stroke="#ff6a13" strokeWidth="8.5" strokeLinecap="round" />
            <path d="M55 61 L61 76" stroke="#ff6a13" strokeWidth="8.5" strokeLinecap="round" />
            <rect x="29" y="74" width="11" height="5.5" rx="2.5" fill="#1d3557" stroke="#111111" strokeWidth="1.9" />
            <rect x="56" y="74" width="11" height="5.5" rx="2.5" fill="#1d3557" stroke="#111111" strokeWidth="1.9" />

            {/* Tronco */}
            <rect x="34" y="39" width="28" height="25" rx="8" fill="#ff6a13" stroke="#111111" strokeWidth="2.2" />
            <path
              d="M34.5 46 C34.5 41 39 39 48 39 C57 39 61.5 41 61.5 46 L61.5 50 L34.5 50 Z"
              fill="#18181b"
              stroke="#111111"
              strokeWidth="1.8"
            />
            <line x1="48" y1="40" x2="48" y2="63" stroke="#ffffff" strokeWidth="2" />

            {/* Braços erguidos em comemoração */}
            <path d="M35 44 L22 27" stroke="#18181b" strokeWidth="7" strokeLinecap="round" />
            <path d="M30 37 L22 27" stroke="#ff6a13" strokeWidth="5.2" strokeLinecap="round" />
            <circle cx="21" cy="25" r="4" fill="#fcd5b5" stroke="#111111" strokeWidth="1.8" />

            <path d="M61 44 L74 26" stroke="#18181b" strokeWidth="7" strokeLinecap="round" />
            <path d="M66 37 L74 26" stroke="#ff6a13" strokeWidth="5.2" strokeLinecap="round" />
            <circle cx="75" cy="24" r="4" fill="#fcd5b5" stroke="#111111" strokeWidth="1.8" />

            {/* Cabeça sorrindo */}
            <g transform="translate(48 24)">
              <circle cx="0" cy="1" r="14.5" fill="#fcd5b5" stroke="#111111" strokeWidth="2.2" />
              <path
                d="M-15 -3 L-20 -11 L-11 -11 L-13 -21 L-4 -15 L1 -24 L6 -15 L15 -20 L12 -11 L20 -9 L14 -2 Z"
                fill="#fbbf24"
                stroke="#111111"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              <rect x="-14.5" y="-8.5" width="29" height="6.5" rx="2.5" fill="#1d3557" stroke="#111111" strokeWidth="2" />
              <rect x="-6.5" y="-7.5" width="13" height="4.5" rx="1.2" fill="#e2e8f0" stroke="#111111" strokeWidth="1.3" />
              <path d="M-2.2 -5.2 Q0.5 -6.8 2.8 -5.1 Q0.6 -3.8 -0.8 -4.8" stroke="#111111" strokeWidth="1.2" strokeLinecap="round" />

              {/* Olhos felizes em arco */}
              <path d="M-7.5 3 Q-5 0 -2.5 3" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
              <path d="M2.5 3 Q5 0 7.5 3" stroke="#111111" strokeWidth="2" strokeLinecap="round" />

              {/* Bigodes */}
              <line x1="-11.5" y1="5.5" x2="-7.2" y2="5.8" stroke="#111111" strokeWidth="1.1" strokeLinecap="round" />
              <line x1="-11.2" y1="7.8" x2="-7" y2="8" stroke="#111111" strokeWidth="1.1" strokeLinecap="round" />
              <line x1="7.2" y1="5.8" x2="11.5" y2="5.5" stroke="#111111" strokeWidth="1.1" strokeLinecap="round" />
              <line x1="7" y1="8" x2="11.2" y2="7.8" stroke="#111111" strokeWidth="1.1" strokeLinecap="round" />

              {/* Sorrisão aberto */}
              <path d="M-5 8 Q0 14 5 8 Z" fill="#ffffff" stroke="#111111" strokeWidth="1.5" strokeLinejoin="round" />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
