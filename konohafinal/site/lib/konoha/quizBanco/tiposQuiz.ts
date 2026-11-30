export type RegiaoMapaNinja = 'konoha' | 'floresta' | 'chunin' | 'hokage';
export type RankMissaoNinja = 'D' | 'C' | 'B' | 'A' | 'S';
export type StatusPerguntaQuiz = 'ativa' | 'reservada';
export type DificuldadePerguntaQuiz = 'basico' | 'intermediario' | 'avancado';

export interface PerguntaBancoQuiz {
  id: string;
  faseId: string;
  ativa: boolean;
  status: StatusPerguntaQuiz;
  dificuldade: DificuldadePerguntaQuiz;
  enunciado: string;
  alternativas: string[];
  correta: number;
  explicacao: string;
}
