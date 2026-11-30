'use client';

import { useMemo, useState } from 'react';
import {
  EVOLUCOES_FUTURAS,
  FRENTES_ORGANIZACAO,
  INTEGRANTES_PROJETO,
  METRICAS_PROJETO,
  MODULOS_IMPLEMENTADOS,
  STACK_TECNOLOGICA,
  type FrenteOrganizacao,
  type IntegranteEquipe,
} from '@/lib/konoha/sobreProjeto';
import { irPara } from '@/lib/rotas';

type FiltroEquipe = 'todos' | 'lideres' | FrenteOrganizacao;

const FILTROS_EQUIPE: { id: FiltroEquipe; rotulo: string }[] = [
  { id: 'todos', rotulo: 'Todos os integrantes' },
  { id: 'lideres', rotulo: 'Lideranças (3)' },
  { id: 'desenvolvimento', rotulo: 'Desenvolvimento' },
  { id: 'documentacao', rotulo: 'Documentação' },
  { id: 'github', rotulo: 'GitHub' },
];

const ESTILO_FRENTE: Record<FrenteOrganizacao, { badge: string; icone: string }> = {
  desenvolvimento: {
    badge: 'border-[rgba(255,106,19,0.4)] bg-[rgba(255,106,19,0.1)] text-[var(--lilac)]',
    icone: '⚡',
  },
  documentacao: {
    badge: 'border-[rgba(17,17,17,0.16)] bg-[var(--ink)] text-[var(--fg)]',
    icone: '📜',
  },
  github: {
    badge: 'border-[rgba(17,17,17,0.22)] bg-[#111] text-white',
    icone: '🔀',
  },
};

function CardIntegrante({ integrante }: { integrante: IntegranteEquipe }) {
  const estiloFrente = ESTILO_FRENTE[integrante.frente];

  return (
    <li
      className={`cartao group relative flex flex-col justify-between overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1 ${
        integrante.lider
          ? 'border-[1.5px] border-[#111] shadow-[4px_4px_0_var(--violet)]'
          : 'hover:border-[rgba(17,17,17,0.35)] hover:shadow-md'
      }`}
    >
      {/* Faixa superior discreta para lideranças */}
      {integrante.lider && (
        <div
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#ff6a13] via-[#ff8c3a] to-[#111]"
          aria-hidden
        />
      )}

      <div>
        {/* Espaço preparado para foto + cabeçalho do integrante */}
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            {integrante.foto ? (
              <img
                src={integrante.foto}
                alt={`Fotografia de ${integrante.nome}`}
                className="h-20 w-20 rounded-2xl border-[1.5px] border-[#111] object-cover shadow-sm"
              />
            ) : (
              <div
                className={`relative grid h-20 w-20 place-items-center overflow-hidden rounded-2xl border-[1.5px] transition-transform duration-300 group-hover:scale-[1.03] ${
                  integrante.lider
                    ? 'border-[#111] bg-gradient-to-br from-[#fff3eb] via-[#ffe2cc] to-[#ffd2b3] text-[#111]'
                    : 'border-dashed border-[rgba(17,17,17,0.26)] bg-[var(--ink)] text-[var(--fg)]'
                }`}
                aria-label={`Espaço reservado para fotografia de ${integrante.nome}`}
              >
                <span className="display text-[1.25rem] font-extrabold tracking-tight">
                  {integrante.iniciais}
                </span>
                <span className="mono absolute inset-x-0 bottom-0 bg-[rgba(17,17,17,0.07)] py-0.5 text-center text-[0.55rem] font-bold uppercase tracking-wider text-[var(--muted)]">
                  Foto
                </span>
              </div>
            )}
            {integrante.lider && (
              <span
                className="absolute -right-1.5 -top-1.5 grid h-6 w-6 place-items-center rounded-full border border-[#111] bg-[var(--violet)] text-[0.72rem] shadow-xs"
                title="Líder de Frente"
                aria-hidden
              >
                ★
              </span>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              {integrante.lider && (
                <span className="mono inline-flex items-center rounded-full border border-[#111] bg-[var(--violet)] px-2 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-wider text-[#111]">
                  Liderança
                </span>
              )}
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[0.68rem] font-bold ${estiloFrente.badge}`}
              >
                <span aria-hidden>{estiloFrente.icone}</span>
                <span>{integrante.frenteRotulo}</span>
              </span>
            </div>

            <h3 className="mt-1.5 text-[1.02rem] font-extrabold leading-snug text-[var(--fg)]">
              {integrante.nome}
            </h3>
            <p className="mt-0.5 text-[0.82rem] font-bold text-[var(--lilac)]">{integrante.cargo}</p>
          </div>
        </div>

        {/* Descrição breve da atuação */}
        <p className="mt-4 text-[0.86rem] leading-relaxed text-[var(--fg2)]">{integrante.descricao}</p>

        {/* Responsabilidades documentadas */}
        {integrante.responsabilidades.length > 0 && (
          <ul className="lista-pontos mt-3.5 space-y-1 text-[0.8rem] leading-snug text-[var(--fg2)]">
            {integrante.responsabilidades.map((resp) => (
              <li key={resp}>{resp}</li>
            ))}
          </ul>
        )}
      </div>

      {/* Rodapé preparado para dados complementares futuros */}
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--line)] pt-3 text-[0.74rem] text-[var(--muted)]">
        <span className="mono font-semibold">Hardware Quest · Konoha</span>
        {integrante.complemento ? (
          <span className="truncate font-medium text-[var(--fg2)]">{integrante.complemento}</span>
        ) : (
          <span className="text-[0.72rem] text-[var(--muted)]">Perfil preparado para foto</span>
        )}
      </div>
    </li>
  );
}

export default function Equipe() {
  const [filtro, setFiltro] = useState<FiltroEquipe>('todos');

  const integrantesFiltrados = useMemo(() => {
    if (filtro === 'todos') return INTEGRANTES_PROJETO;
    if (filtro === 'lideres') return INTEGRANTES_PROJETO.filter((m) => m.lider);
    return INTEGRANTES_PROJETO.filter((m) => m.frente === filtro);
  }, [filtro]);

  return (
    <div className="gutter tela">
      <div className="mx-auto max-w-[1180px] space-y-16">
        {/* ================================================================ */}
        {/* BLOCO 1 — SOBRE O HARDWARE QUEST                                 */}
        {/* ================================================================ */}
        <section aria-labelledby="titulo-sobre-projeto">
          {/* Hero institucional com textura PCB sutil da identidade do site */}
          <div className="relative overflow-hidden rounded-[24px] border-[1.5px] border-[#111] bg-white p-6 shadow-[6px_6px_0_var(--violet)] sm:p-9">
            <div className="bg-pcb pointer-events-none absolute inset-0 opacity-45" aria-hidden />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-2">
                <span className="eyebrow">Projeto Acadêmico · Engenharia de Software</span>
                <span className="mono rounded-full border border-[rgba(255,106,19,0.4)] bg-[rgba(255,106,19,0.1)] px-2.5 py-0.5 text-[0.68rem] font-bold uppercase tracking-wider text-[var(--lilac)]">
                  Vila da Folha · Hardware Quest
                </span>
              </div>

              <h1 id="titulo-sobre-projeto" className="titulo-tela mt-2.5">
                Sobre o <span className="text-gradient">Hardware Quest</span>
              </h1>

              <p className="mt-3 max-w-[74ch] text-[1rem] leading-relaxed text-[var(--fg2)] sm:text-[1.05rem]">
                O <strong>Hardware Quest (Konoha Hardware)</strong> é uma plataforma web educacional e simulador
                interativo de montagem de computadores desenvolvido por estudantes de Engenharia de Software. Ele
                unifica o estudo visual de <strong>Arquitetura da Computação</strong> com uma ferramenta prática que
                orienta a escolha de peças reais e valida automaticamente a compatibilidade do conjunto.
              </p>

              {/* Métricas reais da plataforma */}
              <dl className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {METRICAS_PROJETO.map((item) => (
                  <div
                    key={item.rotulo}
                    className="rounded-2xl border border-[var(--line)] bg-[var(--ink)]/90 px-4 py-3.5"
                  >
                    <dt className="mono text-[0.7rem] font-bold uppercase tracking-wider text-[var(--muted)]">
                      {item.rotulo}
                    </dt>
                    <dd className="display tnum mt-1 text-[1.7rem] font-extrabold text-[var(--fg)]">
                      {item.valor}
                    </dd>
                    <p className="mt-0.5 text-[0.78rem] text-[var(--fg2)]">{item.detalhe}</p>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Proposta, Problema Resolvido e Gamificação */}
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <article className="cartao p-6">
              <span className="mono text-[0.7rem] font-bold uppercase tracking-widest text-[var(--lilac)]">
                01 · Problema &amp; Necessidade
              </span>
              <h2 className="mt-1.5 text-[1.08rem] font-extrabold text-[var(--fg)]">
                Montar um PC sem errar na compatibilidade
              </h2>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-[var(--fg2)]">
                Quem está começando no universo de hardware costuma enfrentar dúvidas sobre soquetes de CPU, gerações
                de memória DDR4 e DDR5, potência real da fonte e espaço físico no gabinete. O Hardware Quest traduz
                essas regras técnicas em feedback imediato e transparente.
              </p>
            </article>

            <article className="cartao p-6">
              <span className="mono text-[0.7rem] font-bold uppercase tracking-widest text-[var(--lilac)]">
                02 · Objetivos Educacionais
              </span>
              <h2 className="mt-1.5 text-[1.08rem] font-extrabold text-[var(--fg)]">
                Da teoria de Von Neumann à prática real
              </h2>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-[var(--fg2)]">
                Projetado especialmente para estudantes e jovens de 15 a 24 anos, o sistema aproxima conceitos
                fundamentais de Arquitetura de Computadores — processador, ULA, cache, registradores, barramentos e
                DMA — de componentes reais do mercado.
              </p>
            </article>

            <article className="cartao p-6">
              <span className="mono text-[0.7rem] font-bold uppercase tracking-widest text-[var(--lilac)]">
                03 · Interatividade &amp; Gamificação
              </span>
              <h2 className="mt-1.5 text-[1.08rem] font-extrabold text-[var(--fg)]">
                Aprender explorando, jogando e evoluindo
              </h2>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-[var(--fg2)]">
                A temática inspirada em Naruto atua de forma madura e funcional: o usuário progride por patentes
                shinobi, acumula XP no Quiz de 12 fases, manipula peças na bancada 3D e pratica a montagem no
                mini-game 2D, tornando o aprendizado ativo e memorável.
              </p>
            </article>
          </div>

          {/* Principais Funcionalidades Implementadas */}
          <div className="mt-10">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="eyebrow">Recursos disponíveis hoje na plataforma</span>
                <h2 className="mt-1 text-[1.35rem] font-extrabold tracking-tight text-[var(--fg)]">
                  Principais Módulos e Funcionalidades
                </h2>
              </div>
              <span className="mono rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-[0.72rem] font-bold text-emerald-800">
                ✓ Módulos implementados e ativos
              </span>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {MODULOS_IMPLEMENTADOS.map((mod) => (
                <article
                  key={mod.id}
                  className="cartao flex flex-col justify-between p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[rgba(17,17,17,0.3)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="grid h-10 w-10 place-items-center rounded-xl border border-[rgba(255,106,19,0.35)] bg-[rgba(255,106,19,0.1)] text-[1.2rem]"
                        aria-hidden
                      >
                        {mod.icone}
                      </span>
                      <span className="mono rounded-full bg-[var(--ink)] px-2.5 py-0.5 text-[0.68rem] font-bold text-[var(--muted)]">
                        {mod.etiqueta}
                      </span>
                    </div>

                    <h3 className="mt-3 text-[1.04rem] font-extrabold text-[var(--fg)]">{mod.titulo}</h3>
                    <p className="mt-1.5 text-[0.86rem] leading-relaxed text-[var(--fg2)]">{mod.descricao}</p>

                    <ul className="lista-pontos mt-3 space-y-1 text-[0.8rem] text-[var(--fg2)]">
                      {mod.destaques.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 border-t border-[var(--line)] pt-3">
                    <button
                      type="button"
                      onClick={() => irPara(mod.destinoHash)}
                      className="link-texto inline-flex items-center gap-1 text-[0.84rem]"
                    >
                      <span>{mod.rotuloAcao}</span>
                      <span aria-hidden>→</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Stack Tecnológica + Evoluções Futuras (distinção clara entre atual e roadmap) */}
          <div className="mt-6 grid gap-4 lg:grid-cols-12">
            <div className="rounded-[22px] border border-[var(--line)] bg-[var(--ink)] p-6 lg:col-span-7">
              <span className="eyebrow">Engenharia &amp; Tecnologias</span>
              <h3 className="mt-1 text-[1.1rem] font-extrabold text-[var(--fg)]">Stack Tecnológica Utilizada</h3>
              <p className="mt-1.5 text-[0.86rem] leading-relaxed text-[var(--fg2)]">
                Construído como aplicação SPA estática em Next.js com tipagem estrita, renderização 3D em WebGL e
                ambiente containerizado em Docker com suporte a Python para execução local.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {STACK_TECNOLOGICA.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-[var(--line)] bg-white px-3 py-1.5 text-[0.8rem] font-semibold text-[var(--fg)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[22px] border border-dashed border-[rgba(17,17,17,0.22)] bg-white p-6 lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <span className="eyebrow">Roadmap Documentado (v2.0)</span>
                <span className="mono rounded-full bg-[var(--ink)] px-2.5 py-0.5 text-[0.68rem] font-bold text-[var(--muted)]">
                  Em planejamento
                </span>
              </div>
              <h3 className="mt-1 text-[1.1rem] font-extrabold text-[var(--fg)]">Evoluções Futuras Previstas</h3>
              <ul className="mt-3 space-y-2.5 text-[0.83rem] text-[var(--fg2)]">
                {EVOLUCOES_FUTURAS.map((item) => (
                  <li key={item.titulo} className="rounded-xl bg-[var(--ink)]/70 p-3">
                    <strong className="block text-[var(--fg)]">{item.titulo}</strong>
                    <span className="mt-0.5 block leading-snug">{item.descricao}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* BLOCO 2 — NOSSO TIME DE DESENVOLVIMENTO                          */}
        {/* ================================================================ */}
        <section aria-labelledby="titulo-nosso-time">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow">Colaboração Multidisciplinar · {INTEGRANTES_PROJETO.length} Integrantes</span>
              <h2 id="titulo-nosso-time" className="titulo-tela mt-1 text-[clamp(1.45rem,3vw,2.1rem)]">
                Nosso Time de Desenvolvimento
              </h2>
              <p className="subtitulo-tela">
                Conheça os integrantes responsáveis pela idealização, programação, documentação e governança do
                Hardware Quest. Os três líderes de frente aparecem em destaque, e todos os cards já estão preparados
                para receber as fotografias oficiais da equipe.
              </p>
            </div>

            {/* Filtro rápido por frente sem esconder ninguém por padrão */}
            <div
              className="segmentado self-start md:self-auto"
              role="tablist"
              aria-label="Filtrar integrantes por frente"
            >
              {FILTROS_EQUIPE.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={filtro === item.id}
                  onClick={() => setFiltro(item.id)}
                >
                  {item.rotulo}
                </button>
              ))}
            </div>
          </div>

          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {integrantesFiltrados.map((integrante) => (
              <CardIntegrante key={integrante.id} integrante={integrante} />
            ))}
          </ul>
        </section>

        {/* ================================================================ */}
        {/* BLOCO 3 — ORGANIZAÇÃO DO PROJETO (3 FRENTES PRINCIPAIS)          */}
        {/* ================================================================ */}
        <section aria-labelledby="titulo-organizacao-projeto">
          <div>
            <span className="eyebrow">Estrutura &amp; Governança</span>
            <h2 id="titulo-organizacao-projeto" className="titulo-tela mt-1 text-[clamp(1.45rem,3vw,2.1rem)]">
              Organização do Projeto
            </h2>
            <p className="subtitulo-tela">
              O trabalho foi dividido em três frentes complementares para garantir qualidade técnica, documentação
              consistente e versionamento seguro do código-fonte.
            </p>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {FRENTES_ORGANIZACAO.map((frente) => (
              <article
                key={frente.id}
                className="cartao flex flex-col justify-between overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#111] hover:shadow-[4px_4px_0_var(--violet)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-[1.5px] border-[#111] bg-[var(--violet)] text-[1.35rem]"
                      aria-hidden
                    >
                      {frente.icone}
                    </span>
                    <span className="mono rounded-full bg-[var(--ink)] px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-[var(--muted)]">
                      {frente.subtitulo}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[1.2rem] font-extrabold text-[var(--fg)]">{frente.titulo}</h3>

                  {/* Bloco de liderança da frente */}
                  <div className="mt-3 rounded-xl border border-[rgba(255,106,19,0.35)] bg-[#fff7f0] px-3.5 py-2.5">
                    <p className="mono text-[0.66rem] font-bold uppercase tracking-wider text-[var(--lilac)]">
                      {frente.liderCargo}
                    </p>
                    <p className="mt-0.5 text-[0.94rem] font-extrabold text-[var(--fg)]">{frente.liderNome}</p>
                  </div>

                  <p className="mt-3.5 text-[0.87rem] leading-relaxed text-[var(--fg2)]">{frente.descricao}</p>

                  <ul className="lista-pontos mt-3.5 space-y-1.5 text-[0.82rem] leading-snug text-[var(--fg2)]">
                    {frente.pontos.map((ponto) => (
                      <li key={ponto}>{ponto}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-[var(--line)] pt-4">
                  <p className="mono text-[0.7rem] font-bold uppercase tracking-wider text-[var(--muted)]">
                    {frente.itensExtrasTitulo}
                  </p>
                  <ul className="mt-2 space-y-1 text-[0.8rem] text-[var(--fg2)]">
                    {frente.itensExtras.map((extra) => (
                      <li key={extra} className="truncate" title={extra}>
                        • {extra}
                      </li>
                    ))}
                  </ul>

                  {frente.linkExterno && (
                    <a
                      href={frente.linkExterno.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-escuro btn-pequeno mt-4 w-full"
                    >
                      <span>{frente.linkExterno.rotulo}</span>
                      <span aria-hidden>↗</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
