import type { PerguntaBancoQuiz } from './tiposQuiz';

export const PERGUNTAS_FASE_07: readonly PerguntaBancoQuiz[] = [
  // =========================================================================
  // ATIVAS (20 perguntas: f07_q01 .. f07_q20)
  // =========================================================================
  {
    id: 'f07_q01',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual é o valor em Decimal (base 10) correspondente ao número binário 1101₂?',
    alternativas: [
      '11',
      '13',
      '14',
      '15',
    ],
    correta: 1,
    explicacao:
      'Em 1101₂, somamos as potências de 2 onde há bit 1: (1 × 2³) + (1 × 2²) + (0 × 2¹) + (1 × 2⁰) = 8 + 4 + 0 + 1 = 13.',
  },
  {
    id: 'f07_q02',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Por que o sistema Hexadecimal (base 16, dígitos 0-9 e A-F) é amplamente usado para exibir endereços de memória, e qual é o valor hexadecimal do byte binário 11110000₂?',
    alternativas: [
      'Porque cada dígito hexadecimal agrupa exatamente 4 bits; o valor de 11110000₂ é F0₁₆.',
      'Porque o processador executa operações lógicas nativamente em base 16; o valor é A0₁₆.',
      'Porque reduz a quantidade de bytes armazenados na memória RAM; o valor é 90₁₆.',
      'Porque substitui o sistema binário nos barramentos físicos; o valor é 0F₁₆.',
    ],
    correta: 0,
    explicacao:
      'Como 16 = 2⁴, cada grupo de 4 bits (um nibble) converte-se diretamente em um único dígito hexadecimal. Em 1111 0000₂, 1111₂ vale 15 (F) e 0000₂ vale 0, resultando em 0xF0.',
  },
  {
    id: 'f07_q03',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Como o número decimal 25₁₀ é representado no sistema binário de 5 bits?',
    alternativas: [
      '10101₂',
      '11100₂',
      '11001₂',
      '10011₂',
    ],
    correta: 2,
    explicacao:
      'Decompondo 25 em potências de 2: 16 (2⁴) + 8 (2³) + 0 (2²) + 0 (2¹) + 1 (2⁰) = 25. Portanto, a representação binária é 11001₂.',
  },
  {
    id: 'f07_q04',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o valor decimal correspondente ao número hexadecimal 2A₁₆?',
    alternativas: [
      '32',
      '40',
      '48',
      '42',
    ],
    correta: 3,
    explicacao:
      'No sistema hexadecimal, A equivale a 10 em decimal. Assim: (2 × 16¹) + (10 × 16⁰) = 32 + 10 = 42₁₀.',
  },
  {
    id: 'f07_q05',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'No sistema Octal (base 8), quantos bits binários são agrupados para formar cada dígito octal?',
    alternativas: [
      '2 bits (2² = 4)',
      '4 bits (2⁴ = 16)',
      '3 bits (2³ = 8)',
      '8 bits (2⁸ = 256)',
    ],
    correta: 2,
    explicacao:
      'Como 8 = 2³, cada grupo de 3 bits binários (de 000 a 111) corresponde exatamente a um dígito octal (de 0 a 7).',
  },
  {
    id: 'f07_q06',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Ao converter o número decimal 45₁₀ para binário pelo método das divisões sucessivas por 2, qual resultado é obtido?',
    alternativas: [
      '101011₂',
      '101101₂',
      '110101₂',
      '100111₂',
    ],
    correta: 1,
    explicacao:
      '45 = 32 + 8 + 4 + 1 = 2⁵ + 2³ + 2² + 2⁰, o que corresponde a 101101₂. Pelas divisões por 2: restos 1, 0, 1, 1, 0, 1 (lidos de trás para frente: 101101₂).',
  },
  {
    id: 'f07_q07',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a representação hexadecimal equivalente ao byte binário 10101100₂?',
    alternativas: [
      '0x9C',
      '0xCA',
      '0xBC',
      '0xAC',
    ],
    correta: 3,
    explicacao:
      'Dividindo em dois nibbles de 4 bits: 1010₂ = 10 = A e 1100₂ = 12 = C. Logo, 10101100₂ equivale a 0xAC.',
  },
  {
    id: 'f07_q08',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual sequência binária de 8 bits corresponde exatamente ao valor hexadecimal 0x3F?',
    alternativas: [
      '00111111₂',
      '00111110₂',
      '01111111₂',
      '11001111₂',
    ],
    correta: 0,
    explicacao:
      'Convertendo cada dígito hexadecimal em 4 bits: 3₁₆ = 0011₂ e F₁₆ (15) = 1111₂. Juntando os dois nibbles, obtemos 00111111₂ (63₁₀).',
  },
  {
    id: 'f07_q09',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o valor em base decimal correspondente ao número octal 75₈?',
    alternativas: [
      '59',
      '75',
      '63',
      '61',
    ],
    correta: 3,
    explicacao:
      'Aplicando o método posicional na base 8: (7 × 8¹) + (5 × 8⁰) = 56 + 5 = 61₁₀.',
  },
  {
    id: 'f07_q10',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual é a representação hexadecimal do maior valor armazenável em um byte sem sinal (255₁₀)?',
    alternativas: [
      '0xEE',
      '0xFE',
      '0xFF',
      '0x100',
    ],
    correta: 2,
    explicacao:
      '255 dividido por 16 dá quociente 15 (F) e resto 15 (F). Portanto, 255₁₀ = (15 × 16) + 15 = 0xFF.',
  },
  {
    id: 'f07_q11',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Em linguagens como C, Python e JavaScript, qual associação entre prefixo literal e base numérica está totalmente correta?',
    alternativas: [
      '0b indica binário, 0o indica octal e 0x indica hexadecimal.',
      '0x indica binário, 0b indica octal e 0o indica hexadecimal.',
      '0o indica binário, 0x indica octal e 0b indica decimal.',
      '0b indica decimal, 0o indica binário e 0x indica octal.',
    ],
    correta: 0,
    explicacao:
      'A convenção moderna usa 0b para binário (ex.: 0b1010), 0o para octal (ex.: 0o755) e 0x para hexadecimal (ex.: 0xFF).',
  },
  {
    id: 'f07_q12',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'No padrão de cores web RGB hexadecimal (#RRGGBB), quais são os valores decimais dos canais Vermelho (R), Verde (G) e Azul (B) para a cor #FF8000?',
    alternativas: [
      'R = 255, G = 80, B = 0',
      'R = 255, G = 128, B = 0',
      'R = 155, G = 128, B = 0',
      'R = 255, G = 160, B = 0',
    ],
    correta: 1,
    explicacao:
      'FF₁₆ = 15×16 + 15 = 255; 80₁₆ = 8×16 + 0 = 128; 00₁₆ = 0. Assim, #FF8000 corresponde a RGB(255, 128, 0), um tom de laranja.',
  },
  {
    id: 'f07_q13',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Qual é o valor decimal correspondente à fração binária 0,101₂?',
    alternativas: [
      '0,5',
      '0,625',
      '0,75',
      '0,875',
    ],
    correta: 1,
    explicacao:
      'Nas posições fracionárias binárias, os pesos são potências negativas de 2: (1 × 2⁻¹) + (0 × 2⁻²) + (1 × 2⁻³) = 0,5 + 0 + 0,125 = 0,625₁₀.',
  },
  {
    id: 'f07_q14',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Como o número decimal fracionário 0,75₁₀ é expresso em binário?',
    alternativas: [
      '0,11₂',
      '0,10₂',
      '0,01₂',
      '0,101₂',
    ],
    correta: 0,
    explicacao:
      'Multiplicando sucessivamente por 2: 0,75 × 2 = 1,5 (bit 1); 0,5 × 2 = 1,0 (bit 1). Verificação: 0,5 + 0,25 = 0,75. Logo, 0,11₂.',
  },
  {
    id: 'f07_q15',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'No código BCD (Binary-Coded Decimal), cada dígito decimal é codificado separadamente em 4 bits. Qual é a representação BCD do número 59₁₀?',
    alternativas: [
      '0011 1011',
      '0101 1010',
      '0101 1001',
      '1001 0101',
    ],
    correta: 2,
    explicacao:
      'Em BCD, o dígito 5 é codificado como 0101 e o dígito 9 como 1001, resultando em 0101 1001. Diferente do binário puro (0011 1011₂ = 59₁₀), o BCD preserva a separação decimal.',
  },
  {
    id: 'f07_q16',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Qual característica fundamental distingue o Código Gray do sistema binário natural em circuitos digitais?',
    alternativas: [
      'Usa apenas 3 bits para representar números de 0 a 15.',
      'Codifica cada dígito hexadecimal com paridade par obrigatória.',
      'Permite somar números negativos sem usar complemento de dois.',
      'Dois valores consecutivos diferem em exatamente um único bit.',
    ],
    correta: 3,
    explicacao:
      'No Código Gray (ou código refletido), a distância de Hamming entre dois valores adjacentes é sempre 1, reduzindo erros de transição simultânea de múltiplos bits em sensores e contadores.',
  },
  {
    id: 'f07_q17',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o valor octal correspondente ao número binário 110101₂?',
    alternativas: [
      '53₈',
      '67₈',
      '65₈',
      '75₈',
    ],
    correta: 2,
    explicacao:
      'Agrupando em blocos de 3 bits da direita para a esquerda: 110₂ = 6 e 101₂ = 5. Portanto, 110101₂ = 65₈ (53₁₀).',
  },
  {
    id: 'f07_q18',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o valor decimal correspondente ao número hexadecimal 100₁₆?',
    alternativas: [
      '100',
      '256',
      '160',
      '512',
    ],
    correta: 1,
    explicacao:
      'Em base 16, o dígito 1 na terceira posição (da direita para a esquerda) tem peso 16² = 256. Logo, 100₁₆ = 1 × 256 + 0 × 16 + 0 × 1 = 256₁₀.',
  },
  {
    id: 'f07_q19',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Em sistemas Unix/Linux, o comando `chmod 755` utiliza três dígitos octais para definir permissões (leitura=4, escrita=2, execução=1) de dono, grupo e outros. Qual sequência de 9 bits corresponde a `755₈`?',
    alternativas: [
      '110 101 101',
      '111 110 110',
      '101 111 101',
      '111 101 101',
    ],
    correta: 3,
    explicacao:
      'Em binário de 3 bits por dígito octal: 7 = 111 (rwx), 5 = 101 (r-x) e 5 = 101 (r-x), formando 111 101 101.',
  },
  {
    id: 'f07_q20',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Um endereço MAC de placa de rede possui 48 bits e é tradicionalmente exibido em hexadecimal (como `00:1A:2B:3C:4D:5E`). Quantos dígitos hexadecimais compõem um endereço MAC completo?',
    alternativas: [
      '12 dígitos',
      '8 dígitos',
      '6 dígitos',
      '16 dígitos',
    ],
    correta: 0,
    explicacao:
      'Como cada dígito hexadecimal representa 4 bits, um endereço de 48 bits requer 48 / 4 = 12 dígitos hexadecimais (agrupados em 6 pares ou octetos).',
  },

  // =========================================================================
  // RESERVADAS (35 perguntas: f07_q21 .. f07_q55)
  // =========================================================================
  {
    id: 'f07_q21',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Ao converter um número inteiro decimal para binário usando divisões sucessivas por 2, em que ordem os restos obtidos devem ser lidos?',
    alternativas: [
      'Do primeiro resto obtido para o último, pois o primeiro é o bit mais significativo (MSB).',
      'Somente os restos iguais a 1 são mantidos, descartando-se todos os restos iguais a 0.',
      'Em ordem crescente de valor numérico, colocando todos os zeros antes dos uns.',
      'Do último resto obtido para o primeiro, pois o último resto é o bit mais significativo (MSB).',
    ],
    correta: 3,
    explicacao:
      'A primeira divisão por 2 revela o bit menos significativo (LSB, peso 2⁰), enquanto a última divisão revela o bit mais significativo (MSB). Por isso, lemos os restos de baixo para cima (do último para o primeiro).',
  },
  {
    id: 'f07_q22',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o valor decimal correspondente ao número binário 100110₂?',
    alternativas: [
      '34',
      '36',
      '38',
      '42',
    ],
    correta: 2,
    explicacao:
      'Somando as potências de 2 com bit 1 em 100110₂: 2⁵ (32) + 2² (4) + 2¹ (2) = 38₁₀.',
  },
  {
    id: 'f07_q23',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Convertendo o número decimal 172₁₀ para hexadecimal, qual valor é obtido?',
    alternativas: [
      '0xAC',
      '0xA8',
      '0x9C',
      '0xBC',
    ],
    correta: 0,
    explicacao:
      '172 dividido por 16 resulta em quociente 10 (A em hexadecimal) e resto 12 (C em hexadecimal). Verificação: (10 × 16) + 12 = 160 + 12 = 172. Logo, 0xAC.',
  },
  {
    id: 'f07_q24',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual é a representação octal equivalente ao número hexadecimal 1F₁₆?',
    alternativas: [
      '35₈',
      '37₈',
      '47₈',
      '73₈',
    ],
    correta: 1,
    explicacao:
      'Convertendo primeiro para binário: 1F₁₆ = 0001 1111₂ = 11111₂. Agrupando em 3 bits da direita para a esquerda: 011 111₂ = 37₈ (31₁₀).',
  },
  {
    id: 'f07_q25',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o valor binário correspondente ao número octal 52₈?',
    alternativas: [
      '101100₂',
      '101010₂',
      '110010₂',
      '100101₂',
    ],
    correta: 1,
    explicacao:
      'Cada dígito octal gera 3 bits: 5₈ = 101₂ e 2₈ = 010₂. Concatenando os grupos, obtemos 101010₂ (42₁₀).',
  },
  {
    id: 'f07_q26',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Quantos valores inteiros distintos (incluindo o zero) podem ser representados com exatamente 2 dígitos hexadecimais?',
    alternativas: [
      '256',
      '128',
      '255',
      '32',
    ],
    correta: 0,
    explicacao:
      'Com 2 dígitos na base 16, temos 16² = 256 combinações distintas, indo de 0x00 (0) até 0xFF (255), o equivalente a 1 byte completo.',
  },
  {
    id: 'f07_q27',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual das sequências abaixo NÃO representa um número válido no sistema octal (base 8)?',
    alternativas: [
      '107₈',
      '776₈',
      '482₈',
      '305₈',
    ],
    correta: 2,
    explicacao:
      'O sistema octal admite exclusivamente os oito algarismos de 0 a 7. Portanto, o número 482₈ é inválido por conter o dígito 8.',
  },
  {
    id: 'f07_q28',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a representação do número decimal 100₁₀ no sistema octal (base 8)?',
    alternativas: [
      '124₈',
      '164₈',
      '154₈',
      '144₈',
    ],
    correta: 3,
    explicacao:
      'Divisões sucessivas por 8: 100 ÷ 8 = 12 (resto 4); 12 ÷ 8 = 1 (resto 4); 1 ÷ 8 = 0 (resto 1). Lendo de trás para frente: 144₈. Conferindo: 64 + 32 + 4 = 100.',
  },
  {
    id: 'f07_q29',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Ao converter o número binário de 6 bits 110110₂ para hexadecimal, qual valor é encontrado?',
    alternativas: [
      '0xD2',
      '0x6C',
      '0x36',
      '0x3E',
    ],
    correta: 2,
    explicacao:
      'Completando com zeros à esquerda para formar grupos de 4 bits: 0011 0110₂. Como 0011₂ = 3 e 0110₂ = 6, o resultado é 0x36 (54₁₀).',
  },
  {
    id: 'f07_q30',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual é o equivalente decimal do número hexadecimal 1A4₁₆?',
    alternativas: [
      '388',
      '420',
      '404',
      '436',
    ],
    correta: 1,
    explicacao:
      'Calculando pela expansão posicional: (1 × 16²) + (10 × 16¹) + (4 × 16⁰) = 256 + 160 + 4 = 420₁₀.',
  },
  {
    id: 'f07_q31',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o valor decimal do número binário com parte fracionária 10,11₂?',
    alternativas: [
      '2,25',
      '2,5',
      '3,75',
      '2,75',
    ],
    correta: 3,
    explicacao:
      'A parte inteira 10₂ vale 2; a parte fracionária ,11₂ vale 2⁻¹ + 2⁻² = 0,5 + 0,25 = 0,75. Somando ambas, obtemos 2,75₁₀.',
  },
  {
    id: 'f07_q32',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual é a representação binária exata da fração decimal 0,375₁₀?',
    alternativas: [
      '0,011₂',
      '0,101₂',
      '0,0101₂',
      '0,110₂',
    ],
    correta: 0,
    explicacao:
      'Multiplicando por 2 sucessivamente: 0,375 × 2 = 0,75 (0); 0,75 × 2 = 1,5 (1); 0,5 × 2 = 1,0 (1). Logo, 0,011₂ = 0 + 0,25 + 0,125 = 0,375.',
  },
  {
    id: 'f07_q33',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Por que o número decimal 0,1₁₀ (um décimo) não possui uma representação finita exata em binário puro?',
    alternativas: [
      'Porque o número 1 não pode ser representado após a vírgula em base 2.',
      'Porque o padrão IEEE 754 proíbe expoentes negativos para números menores que 0,5.',
      'Porque apenas números maiores que 1 podem ser convertidos para base 2.',
      'Porque a fração 1/10 possui o fator primo 5 no denominador, gerando uma dízima periódica binária (0,0001100110011...₂).',
    ],
    correta: 3,
    explicacao:
      'Uma fração irredutível só tem expansão finita em base 2 se seu denominador for uma potência de 2. Como 10 = 2 × 5, o fator 5 faz 0,1₁₀ virar uma dízima periódica em binário, explicando pequenos erros de arredondamento em ponto flutuante.',
  },
  {
    id: 'f07_q34',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Aplicando a regra padrão de conversão de Binário para Código Gray (mantém o MSB e faz XOR entre cada par de bits adjacentes do binário), qual é o Código Gray de 1011₂?',
    alternativas: [
      '1100',
      '1001',
      '1110',
      '1101',
    ],
    correta: 2,
    explicacao:
      'Para b = 1011: g₃ = b₃ = 1; g₂ = b₃ ⊕ b₂ = 1 ⊕ 0 = 1; g₁ = b₂ ⊕ b₁ = 0 ⊕ 1 = 1; g₀ = b₁ ⊕ b₀ = 1 ⊕ 1 = 0. Resultado: 1110 em Código Gray.',
  },
  {
    id: 'f07_q35',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual número binário natural corresponde ao valor 1101 expresso em Código Gray?',
    alternativas: [
      '1001₂',
      '1010₂',
      '1100₂',
      '1011₂',
    ],
    correta: 0,
    explicacao:
      'Na conversão de Gray para binário: b₃ = g₃ = 1; b₂ = b₃ ⊕ g₂ = 1 ⊕ 1 = 0; b₁ = b₂ ⊕ g₁ = 0 ⊕ 0 = 0; b₀ = b₁ ⊕ g₀ = 0 ⊕ 1 = 1. Resultado: 1001₂.',
  },
  {
    id: 'f07_q36',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'No código BCD padrão (8421), quantas combinações de 4 bits são consideradas inválidas por não corresponderem a nenhum dígito decimal de 0 a 9?',
    alternativas: [
      '4 combinações',
      '6 combinações',
      '5 combinações',
      '8 combinações',
    ],
    correta: 1,
    explicacao:
      'Com 4 bits existem 16 combinações (0000 a 1111). Como o BCD utiliza apenas 10 delas (0000 a 1001), as 6 restantes (1010 a 1111, equivalentes a 10..15) são inválidas.',
  },
  {
    id: 'f07_q37',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Comparando a quantidade mínima de bits para representar o número 99₁₀ em binário puro sem sinal versus em código BCD, qual afirmação está correta?',
    alternativas: [
      'Binário puro exige 8 bits e BCD exige 7 bits.',
      'Binário puro exige 7 bits e BCD exige 8 bits.',
      'Ambos exigem exatamente 6 bits.',
      'Binário puro exige 6 bits e BCD exige 10 bits.',
    ],
    correta: 1,
    explicacao:
      'Em binário puro, 99₁₀ = 1100011₂ (7 bits, pois 2⁷ = 128). Em BCD, cada dígito decimal usa 4 bits, logo 99 = 1001 1001 (8 bits).',
  },
  {
    id: 'f07_q38',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Ao depurar um programa compilado para arquitetura de 32 bits, quantos dígitos hexadecimais são necessários para exibir um endereço de memória completo de 32 bits?',
    alternativas: [
      '8 dígitos',
      '4 dígitos',
      '16 dígitos',
      '32 dígitos',
    ],
    correta: 0,
    explicacao:
      'Como cada dígito hexadecimal representa 4 bits, um endereço de 32 bits é exibido com 32 / 4 = 8 dígitos hexadecimais (por exemplo, 0x00401A2C).',
  },
  {
    id: 'f07_q39',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em uma arquitetura de 64 bits, quantos dígitos hexadecimais representam integralmente o conteúdo de um registrador de 64 bits?',
    alternativas: [
      '8 dígitos',
      '12 dígitos',
      '16 dígitos',
      '24 dígitos',
    ],
    correta: 2,
    explicacao:
      'Dividindo 64 bits por 4 bits por dígito hexadecimal, obtemos exatamente 16 dígitos hexadecimais (8 bytes).',
  },
  {
    id: 'f07_q40',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Acrescentar um zero à direita de um número inteiro em hexadecimal (por exemplo, transformar 0x1A em 0x1A0) equivale matematicamente a qual operação?',
    alternativas: [
      'Multiplicar o valor original por 2.',
      'Multiplicar o valor original por 8.',
      'Multiplicar o valor original por 10.',
      'Multiplicar o valor original por 16.',
    ],
    correta: 3,
    explicacao:
      'Em qualquer sistema posicional de base B, deslocar todos os dígitos uma casa para a esquerda e inserir 0 à direita multiplica o número pela própria base B. Na base 16, isso multiplica por 16 (ou 4 shifts binários à esquerda).',
  },
  {
    id: 'f07_q41',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual é o resultado da soma hexadecimal 0x19 + 0x08?',
    alternativas: [
      '0x1F',
      '0x23',
      '0x21',
      '0x27',
    ],
    correta: 2,
    explicacao:
      'Na coluna das unidades: 9 + 8 = 17₁₀ = 16 + 1, ou seja, fica 1 e vai 1 para a coluna seguinte. Na coluna dos 16: 1 + 0 + 1 (vai-um) = 2. Resultado: 0x21 (33₁₀).',
  },
  {
    id: 'f07_q42',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual é o resultado da subtração hexadecimal 0x30 - 0x05?',
    alternativas: [
      '0x25',
      '0x2B',
      '0x29',
      '0x2C',
    ],
    correta: 1,
    explicacao:
      '0x30 equivale a 48₁₀. Subtraindo 5, obtemos 43₁₀. Como 43 = (2 × 16) + 11 e 11 é B em hexadecimal, o resultado é 0x2B.',
  },
  {
    id: 'f07_q43',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'No número octal 421₈, qual é o valor decimal correspondente apenas à contribuição posicional do dígito 4?',
    alternativas: [
      '32',
      '64',
      '400',
      '256',
    ],
    correta: 3,
    explicacao:
      'O dígito 4 ocupa a posição de peso 8² = 64. Portanto, sua contribuição decimal é 4 × 64 = 256.',
  },
  {
    id: 'f07_q44',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'No número hexadecimal B05₁₆, qual é o valor decimal da contribuição posicional do dígito B?',
    alternativas: [
      '2816',
      '2560',
      '176',
      '3072',
    ],
    correta: 0,
    explicacao:
      'O dígito B vale 11 e está na posição 16² = 256. Logo, 11 × 256 = 2816.',
  },
  {
    id: 'f07_q45',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Na arquitetura de computadores, o que é um "nibble" e qual é sua relação com o sistema hexadecimal?',
    alternativas: [
      'Um conjunto de 2 bits que equivale a um dígito octal.',
      'Um conjunto de 16 bits usado apenas em placas de vídeo.',
      'Um conjunto de 8 bits que corresponde a um endereço de memória completo.',
      'Um conjunto de 4 bits que corresponde exatamente a um dígito hexadecimal.',
    ],
    correta: 3,
    explicacao:
      'Um nibble é metade de um byte (4 bits). Como 4 bits assumem 16 valores possíveis (0000 a 1111), cada nibble mapeia-se 1-para-1 em um dígito hexadecimal (0 a F).',
  },
  {
    id: 'f07_q46',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Uma cor definida em decimal como RGB(0, 255, 16) é convertida para a notação hexadecimal #RRGGBB. Qual código representa corretamente essa cor?',
    alternativas: [
      '#00EE10',
      '#00FF16',
      '#00FF10',
      '#00FF0F',
    ],
    correta: 2,
    explicacao:
      'Convertendo cada canal para 2 dígitos hexadecimais: 0₁₀ = 00₁₆, 255₁₀ = FF₁₆ e 16₁₀ = 10₁₆. Logo, o código completo é #00FF10.',
  },
  {
    id: 'f07_q47',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em um dump hexadecimal (hexdump) de depuração, aparecem os dois bytes `48 69`. Sabendo que na tabela ASCII `A` = 65₁₀ e `a` = 97₁₀, quais dois caracteres essa sequência representa?',
    alternativas: [
      '"Hi"',
      '"Go"',
      '"Ij"',
      '"Ha"',
    ],
    correta: 0,
    explicacao:
      '0x48 = (4×16) + 8 = 72₁₀, que é 7 posições após "A" (65), ou seja, "H". 0x69 = (6×16) + 9 = 105₁₀, que é 8 posições após "a" (97), ou seja, "i". Portanto, "Hi".',
  },
  {
    id: 'f07_q48',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o maior número inteiro sem sinal representável com exatamente 3 dígitos octais (777₈), expresso em decimal?',
    alternativas: [
      '255',
      '511',
      '512',
      '777',
    ],
    correta: 1,
    explicacao:
      'Com 3 dígitos na base 8, o maior valor é 8³ − 1 = 512 − 1 = 511. Verificando: (7 × 64) + (7 × 8) + 7 = 448 + 56 + 7 = 511.',
  },
  {
    id: 'f07_q49',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual é o valor decimal correspondente ao número hexadecimal FFF₁₆?',
    alternativas: [
      '2047',
      '4095',
      '4096',
      '65535',
    ],
    correta: 1,
    explicacao:
      'FFF₁₆ é o maior valor de 3 dígitos hexadecimais (12 bits): 16³ − 1 = 4096 − 1 = 4095₁₀.',
  },
  {
    id: 'f07_q50',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O número binário 10000000₂ (1 seguido de sete zeros) equivale a quais valores nas bases Decimal, Octal e Hexadecimal, respectivamente?',
    alternativas: [
      '128₁₀, 200₈ e 80₁₆',
      '128₁₀, 100₈ e 40₁₆',
      '256₁₀, 400₈ e 80₁₆',
      '127₁₀, 177₈ e 7F₁₆',
    ],
    correta: 0,
    explicacao:
      '10000000₂ = 2⁷ = 128₁₀. Em octal (grupos de 3 bits): 010 000 000₂ = 200₈. Em hexadecimal (grupos de 4 bits): 1000 0000₂ = 80₁₆.',
  },
  {
    id: 'f07_q51',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Por que sistemas de numeração posicionais (como binário, octal, decimal e hexadecimal) são fundamentais para a computação digital, em contraste com sistemas não posicionais como os algarismos romanos?',
    alternativas: [
      'Porque dispensam o uso do algarismo zero em qualquer cálculo.',
      'Porque utilizam apenas letras do alfabeto latino para evitar ambiguidade.',
      'Porque o valor de cada dígito depende de sua posição (potência da base), permitindo circuitos aritméticos regulares e escaláveis.',
      'Porque permitem armazenar números infinitos em um único byte.',
    ],
    correta: 2,
    explicacao:
      'Em sistemas posicionais, o peso de cada dígito segue potências ordenadas da base, o que possibilita regras uniformes de transporte (carry) e construção modular de somadores e multiplicadores em hardware.',
  },
  {
    id: 'f07_q52',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Um endereço IPv6 possui 128 bits e é escrito em notação hexadecimal separada por dois-pontos (8 grupos de 4 dígitos). Sem abreviações, quantos dígitos hexadecimais formam um endereço IPv6 completo?',
    alternativas: [
      '16 dígitos',
      '24 dígitos',
      '64 dígitos',
      '32 dígitos',
    ],
    correta: 3,
    explicacao:
      'Como cada dígito hexadecimal representa 4 bits, 128 bits correspondem a 128 / 4 = 32 dígitos hexadecimais (8 blocos de 4 dígitos).',
  },
  {
    id: 'f07_q53',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o valor em base decimal do número binário 111011₂?',
    alternativas: [
      '55',
      '57',
      '59',
      '61',
    ],
    correta: 2,
    explicacao:
      'Em 111011₂, somamos 32 + 16 + 8 + 0 + 2 + 1 = 59₁₀ (ou, de forma rápida, 111111₂ = 63 menos o bit 4 ausente = 59).',
  },
  {
    id: 'f07_q54',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual representação binária corresponde exatamente ao número decimal 86₁₀?',
    alternativas: [
      '1011010₂',
      '1010110₂',
      '1100110₂',
      '1001110₂',
    ],
    correta: 1,
    explicacao:
      'Decompondo 86 em potências de 2: 64 (2⁶) + 16 (2⁴) + 4 (2²) + 2 (2¹) = 86. Portanto, 1010110₂.',
  },
  {
    id: 'f07_q55',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Por que engenheiros de hardware utilizam Código Gray em encoders rotativos e na passagem de ponteiros de FIFO entre domínios de clock assíncronos (CDC)?',
    alternativas: [
      'Porque o Código Gray dobra a frequência de operação do barramento de dados.',
      'Porque reduz pela metade a quantidade de fios físicos necessários para transmitir o ponteiro.',
      'Porque elimina a necessidade de flip-flops sincronizadores no circuito receptor.',
      'Porque a transição de apenas 1 bit por passo evita leituras intermediárias espúrias (glitches) quando múltiplos bits mudam em instantes ligeiramente diferentes.',
    ],
    correta: 3,
    explicacao:
      'Em binário natural, uma transição como 0111 -> 1000 altera 4 bits ao mesmo tempo; se amostrada no meio da transição, pode gerar qualquer valor espúrio. No Código Gray, apenas 1 bit muda por vez, garantindo que a leitura resulte no valor antigo ou no novo, nunca em um estado inválido.',
  },
];
