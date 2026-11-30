import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const outDir = join(tmpdir(), 'konoha-quiz-check');
execFileSync(
  'npx',
  [
    'tsc',
    '--outDir',
    outDir,
    '--module',
    'commonjs',
    '--moduleResolution',
    'node',
    '--target',
    'es2022',
    '--esModuleInterop',
    '--skipLibCheck',
    'lib/konoha/quiz.ts',
  ],
  { stdio: 'inherit' }
);

const require = createRequire(import.meta.url);
const {
  BANCO_PERGUNTAS_QUIZ,
  PERGUNTAS_ATIVAS_QUIZ,
  PERGUNTAS_RESERVADAS_QUIZ,
  PERGUNTAS_POR_FASE_QUIZ,
  ESTATISTICAS_BANCO_QUIZ,
  FASES_MAPA_QUIZ,
  obterPerguntasAtivasDaFase,
  obterPerguntasReservadasDaFase,
} = require(join(outDir, 'quiz.js'));

let falhas = 0;
function check(cond, msg) {
  if (!cond) {
    console.error(`FALHA: ${msg}`);
    falhas++;
  } else {
    console.log(`OK   : ${msg}`);
  }
}

console.log('=== VALIDAÇÃO DO BANCO DE PERGUNTAS DO QUIZ (12 MÓDULOS × 55 PERGUNTAS) ===\n');

check(FASES_MAPA_QUIZ.length === 12, `Total de módulos = ${FASES_MAPA_QUIZ.length} (esperado: 12)`);
check(BANCO_PERGUNTAS_QUIZ.length === 660, `Total cadastradas = ${BANCO_PERGUNTAS_QUIZ.length} (esperado: 660)`);
check(PERGUNTAS_ATIVAS_QUIZ.length === 240, `Total ativas = ${PERGUNTAS_ATIVAS_QUIZ.length} (esperado: 240)`);
check(PERGUNTAS_RESERVADAS_QUIZ.length === 420, `Total reservadas = ${PERGUNTAS_RESERVADAS_QUIZ.length} (esperado: 420)`);
check(
  ESTATISTICAS_BANCO_QUIZ.perguntasPorFase === 55 &&
    ESTATISTICAS_BANCO_QUIZ.perguntasAtivasPorFase === 20 &&
    ESTATISTICAS_BANCO_QUIZ.perguntasReservadasPorFase === 35,
  'ESTATISTICAS_BANCO_QUIZ consistente (55/20/35 por fase)'
);

const idsGlobais = new Set();
const enunciadosGlobais = new Map();
const enunciadosReservados = new Set(
  PERGUNTAS_RESERVADAS_QUIZ.map((q) => q.enunciado.trim().toLowerCase())
);

for (const fase of FASES_MAPA_QUIZ) {
  const todasDaFase = BANCO_PERGUNTAS_QUIZ.filter((q) => q.faseId === fase.id);
  const doMapaPorFase = PERGUNTAS_POR_FASE_QUIZ[fase.id] || [];
  const ativasDaFase = obterPerguntasAtivasDaFase(fase.id);
  const reservadasDaFase = obterPerguntasReservadasDaFase(fase.id);

  const faseOk =
    todasDaFase.length === 55 &&
    doMapaPorFase.length === 55 &&
    ativasDaFase.length === 20 &&
    reservadasDaFase.length === 35 &&
    fase.perguntas.length === 20;

  check(
    faseOk,
    `Fase ${String(fase.numero).padStart(2, '0')} (${fase.id}): ${todasDaFase.length} cadastradas | ${ativasDaFase.length} ativas | ${reservadasDaFase.length} reservadas | ${fase.perguntas.length} expostas ao jogador`
  );

  const vazouReservada = fase.perguntas.some((p) =>
    enunciadosReservados.has(p.enunciado.trim().toLowerCase())
  );
  check(!vazouReservada, `Fase ${String(fase.numero).padStart(2, '0')}: 0 perguntas reservadas expostas`);

  let errosFase = 0;
  for (const q of todasDaFase) {
    if (q.faseId !== fase.id) errosFase++;
    if (q.ativa && q.status !== 'ativa') errosFase++;
    if (!q.ativa && q.status !== 'reservada') errosFase++;
    if (!Array.isArray(q.alternativas) || q.alternativas.length !== 4) errosFase++;
    if (new Set(q.alternativas.map((a) => a.trim())).size !== 4) errosFase++;
    if (!Number.isInteger(q.correta) || q.correta < 0 || q.correta > 3) errosFase++;
    if (!q.enunciado?.trim() || !q.explicacao?.trim()) errosFase++;

    if (idsGlobais.has(q.id)) {
      console.error(`FALHA: ID duplicado: ${q.id}`);
      falhas++;
    }
    idsGlobais.add(q.id);

    const norm = q.enunciado.trim().toLowerCase();
    if (enunciadosGlobais.has(norm)) {
      console.error(`FALHA: Enunciado duplicado entre ${enunciadosGlobais.get(norm)} e ${q.id}: "${q.enunciado}"`);
      falhas++;
    } else {
      enunciadosGlobais.set(norm, q.id);
    }
  }
  if (errosFase > 0) {
    console.error(`FALHA: ${errosFase} erros de integridade na fase ${fase.id}`);
    falhas += errosFase;
  }
}

console.log(`\nResumo final: ${idsGlobais.size} IDs únicos | ${enunciadosGlobais.size} enunciados únicos | ${falhas} falhas.`);
process.exit(falhas === 0 ? 0 : 1);
