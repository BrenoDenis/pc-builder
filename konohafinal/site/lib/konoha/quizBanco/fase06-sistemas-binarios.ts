import type { PerguntaBancoQuiz } from './tiposQuiz';

export const PERGUNTAS_FASE_06: readonly PerguntaBancoQuiz[] = [
  // =========================================================================
  // ATIVAS (f06_q01 .. f06_q20)
  // =========================================================================
  {
    id: 'f06_q01',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Por que os computadores digitais modernos utilizam o sistema binário (base 2: dígitos 0 e 1) em seus circuitos internos?',
    alternativas: [
      'Porque os transistores operam de modo muito mais confiável e imune a ruídos distinguindo apenas dois estados físicos: corte (desligado/nível baixo) e saturação (ligado/nível alto).',
      'Porque o sistema binário consome mais energia elétrica que o sistema decimal.',
      'Porque os seres humanos fazem contas de cabeça mais rápido em binário.',
      'Porque cabos de cobre só conseguem conduzir exatamente dois elétrons por vez.',
    ],
    correta: 0,
    explicacao:
      'Representar dois estados elétricos distintos (presença ou ausência de tensão acima de um limiar) garante altíssima confiabilidade, ampla margem de ruído e altíssima velocidade de chaveamento nos transistores CMOS.',
  },
  {
    id: 'f06_q02',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Quantos valores distintos podem ser representados por 1 Byte (conjunto padrão de 8 bits)?',
    alternativas: [
      '8 valores distintos (de 0 a 7)',
      '16 valores distintos (de 0 a 15)',
      '128 valores distintos (de 0 a 127)',
      '256 valores distintos (de 0 a 255 em inteiros sem sinal)',
    ],
    correta: 3,
    explicacao:
      'Com n bits é possível representar 2^n combinações. Para 1 Byte (8 bits), temos 2^8 = 256 combinações diferentes (de 00000000 a 11111111, correspondendo aos decimais 0 a 255).',
  },
  {
    id: 'f06_q03',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual representação é padrão na arquitetura de computadores para armazenar números inteiros negativos em binário, facilitando a operação de subtração na ULA?',
    alternativas: [
      'Código Morse Binário',
      'Complemento de 2 (Two’s Complement)',
      'Ponto Flutuante ASCII',
      'Numeração Romana Digital',
    ],
    correta: 1,
    explicacao:
      'O Complemento de 2 (inverter todos os bits e somar 1) é usado universalmente nas CPUs porque permite que a ULA realize subtrações usando o mesmo circuito somador dos números positivos, além de possuir apenas uma representação para o zero.',
  },
  {
    id: 'f06_q04',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Na arquitetura digital, qual é o nome dado ao grupo de exatamente 4 bits (metade de 1 Byte)?',
    alternativas: [
      'Kilobit',
      'Cluster',
      'Nibble',
      'Sector',
    ],
    correta: 2,
    explicacao:
      'Um Nibble corresponde a 4 bits (capaz de representar 16 valores, de 0 a 15), o que equivale exatamente a um único dígito em notação hexadecimal.',
  },
  {
    id: 'f06_q05',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Ao deslocar todos os bits de um número inteiro sem sinal 1 posição para a esquerda (bit shift `<< 1`), qual operação matemática equivalente ocorre (sem overflow)?',
    alternativas: [
      'Divisão por 4.',
      'Multiplicação por 2.',
      'Soma de 10 ao valor decimal.',
      'Inversão do sinal do número.',
    ],
    correta: 1,
    explicacao:
      'Como cada casa binária representa uma potência de 2, deslocar os bits uma posição à esquerda multiplica o número por 2 de forma extremamente rápida no hardware.',
  },
  {
    id: 'f06_q06',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Em um número binário de 8 bits como `10010110`, o que representam as siglas MSB e LSB?',
    alternativas: [
      'MSB é o bit mais significativo (mais à esquerda, maior peso) e LSB é o bit menos significativo (mais à direita, menor peso).',
      'MSB é o bit de menor peso e LSB é o bit de maior peso.',
      'MSB significa Memória Secundária Binária e LSB significa Leitura Sequencial de Bytes.',
      'Ambas referem-se exclusivamente ao bit central do byte.',
    ],
    correta: 0,
    explicacao:
      'O MSB (Most Significant Bit) fica na posição de maior potência de 2 (à esquerda, peso 2^7 em 8 bits sem sinal) e o LSB (Least Significant Bit) fica à direita (peso 2^0 = 1), determinando inclusive se o número é par ou ímpar.',
  },
  {
    id: 'f06_q07',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Em arquitetura de computadores, o que significa o conceito de "Word" (palavra de máquina) de 32 bits ou 64 bits?',
    alternativas: [
      'Um documento de texto salvo em formato proprietário.',
      'A quantidade fixa de bits que a CPU processa nativamente em seus registradores de propósito geral e operações da ULA.',
      'O número máximo de letras que o teclado aceita por segundo.',
      'A capacidade total do disco rígido medida em megabytes.',
    ],
    correta: 1,
    explicacao:
      'A palavra de máquina (word size) define o tamanho natural dos dados manipulados pelos registradores da CPU e frequentemente influencia o tamanho dos ponteiros e o espaço de endereçamento virtual.',
  },
  {
    id: 'f06_q08',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a faixa de valores decimais que pode ser representada por um inteiro COM SINAL de 8 bits usando Complemento de 2?',
    alternativas: [
      'De 0 até +255',
      'De -127 até +127',
      'De -128 até +127',
      'De -256 até +255',
    ],
    correta: 2,
    explicacao:
      'Em Complemento de 2 com n bits, a faixa é de -2^(n-1) até +2^(n-1) - 1. Para 8 bits: de -128 (10000000) até +127 (01111111), totalizando 256 valores com apenas um zero.',
  },
  {
    id: 'f06_q09',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual é o resultado da porta lógica XOR (OU Exclusivo) quando suas duas entradas são iguais (ambas 0 ou ambas 1)?',
    alternativas: [
      'Sempre 1',
      'Indefinido',
      'Alterna entre 0 e 1 a cada ciclo',
      'Sempre 0',
    ],
    correta: 3,
    explicacao:
      'A porta XOR produz saída 1 somente quando as entradas são diferentes (0 e 1, ou 1 e 0). Quando ambas são iguais (0 e 0, ou 1 e 1), a saída é 0.',
  },
  {
    id: 'f06_q10',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Na tabela-verdade da porta lógica AND (E) de duas entradas, em qual condição a saída será 1?',
    alternativas: [
      'Somente quando ambas as entradas forem iguais a 1.',
      'Quando pelo menos uma das entradas for igual a 1.',
      'Somente quando ambas as entradas forem iguais a 0.',
      'Sempre que as entradas forem diferentes entre si.',
    ],
    correta: 0,
    explicacao:
      'A porta AND implementa a conjunção lógica: basta uma entrada ser 0 para a saída ser 0; ela só resulta em 1 quando todas as entradas estão em nível lógico alto (1).',
  },
  {
    id: 'f06_q11',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença entre os prefixos KiB (kibibyte) e KB (kilobyte) segundo os padrões IEC e SI?',
    alternativas: [
      'Não há diferença: ambos equivalem exatamente a 1.000 bytes.',
      '1 KiB equivale a 1.024 bytes (2^10), enquanto 1 KB no padrão SI equivale a 1.000 bytes (10^3).',
      '1 KB equivale a 1.024 bits e 1 KiB equivale a 1.000 bytes.',
      'KiB é usado apenas para velocidade de rede e KB apenas para processadores.',
    ],
    correta: 1,
    explicacao:
      'A IEC criou os prefixos binários (KiB, MiB, GiB, TiB) baseados em potências de 2 (1024) para evitar ambiguidade com os prefixos decimais do SI (KB, MB, GB, TB) baseados em potências de 10 (1000).',
  },
  {
    id: 'f06_q12',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Por que um SSD vendido comercialmente como "1 TB" aparece no Windows com aproximadamente "931 GB" (na prática, 931 GiB) de espaço total?',
    alternativas: [
      'Porque o fabricante esquece de instalar 69 GB de chips de memória.',
      'Porque a placa-mãe reserva 7% do SSD para a memória Cache L1.',
      'Porque fabricantes usam base decimal (1 TB = 10^12 bytes), enquanto o sistema exibe o valor em base binária (1 GiB = 2^30 bytes; 10^12 / 2^30 ≈ 931,32 GiB).',
      'Porque arquivos binários ocupam sempre 7% a menos que arquivos decimais.',
    ],
    correta: 2,
    explicacao:
      'O SSD tem exatamente 1 trilhão de bytes (10^12). Ao dividir esse valor por 1.073.741.824 (2^30 bytes por GiB), obtém-se cerca de 931,3 GiB.',
  },
  {
    id: 'f06_q13',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'O que ocorre em uma operação de soma binária quando há "Overflow Aritmético"?',
    alternativas: [
      'O resultado é exato, mas o processador entra em modo de economia de energia.',
      'Os bits são automaticamente convertidos para texto UTF-8.',
      'A memória RAM dobra sua largura de barramento para comportar o número.',
      'O resultado excede a faixa representável pela quantidade fixa de bits disponível, produzindo um valor incorreto (como a soma de dois positivos resultar em negativo em complemento de 2).',
    ],
    correta: 3,
    explicacao:
      'Como registradores têm largura fixa (8, 16, 32 ou 64 bits), ultrapassar o limite máximo ou mínimo faz os bits extras serem descartados ou invadirem o bit de sinal, causando overflow.',
  },
  {
    id: 'f06_q14',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o resultado da soma binária `0101 + 0011` (em 4 bits sem sinal)?',
    alternativas: [
      '1000 (que equivale a 8 em decimal)',
      '0111 (que equivale a 7 em decimal)',
      '1001 (que equivale a 9 em decimal)',
      '0110 (que equivale a 6 em decimal)',
    ],
    correta: 0,
    explicacao:
      '0101 (5) + 0011 (3): somando da direita para a esquerda com vai-um (carry), 1+1=10 (fica 0, vai 1), 0+1+1=10 (fica 0, vai 1), 1+0+1=10 (fica 0, vai 1), 0+0+1=1 -> resultado 1000 (8).',
  },
  {
    id: 'f06_q15',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Na arquitetura de computadores, o que define a diferença entre ordenação de bytes "Big-Endian" e "Little-Endian"?',
    alternativas: [
      'Big-Endian usa bytes de 16 bits e Little-Endian usa bytes de 4 bits.',
      'Em Big-Endian o byte mais significativo fica no menor endereço de memória; em Little-Endian o byte menos significativo fica no menor endereço.',
      'Big-Endian armazena apenas números negativos e Little-Endian apenas positivos.',
      'Little-Endian só pode ser usado em servidores mainframe antigos.',
    ],
    correta: 1,
    explicacao:
      'Endianness define a ordem em que os bytes de uma palavra multibyte são gravados na memória. Processadores x86-64 usam Little-Endian, enquanto protocolos de rede TCP/IP adotam Big-Endian (network byte order).',
  },
  {
    id: 'f06_q16',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual é a principal vantagem da codificação UTF-8 (Unicode) em relação à tabela ASCII original de 7 bits?',
    alternativas: [
      'UTF-8 consegue representar apenas letras maiúsculas do alfabeto inglês.',
      'UTF-8 elimina a necessidade de usar zeros e uns na memória.',
      'UTF-8 representa todos os caracteres do padrão Unicode (acentos, emojis, alfabetos mundiais) usando de 1 a 4 bytes, mantendo total compatibilidade retroativa com os 128 caracteres do ASCII.',
      'UTF-8 utiliza sempre exatamente 1 bit por caractere.',
    ],
    correta: 2,
    explicacao:
      'No UTF-8, os caracteres ASCII básicos (0 a 127) continuam ocupando exatamente 1 byte idêntico ao ASCII, enquanto caracteres acentuados e símbolos internacionais usam 2, 3 ou 4 bytes.',
  },
  {
    id: 'f06_q17',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'No padrão IEEE 754 para números de ponto flutuante de precisão simples (32 bits / `float`), quais são os três campos que compõem a representação binária?',
    alternativas: [
      'Paridade, Endereço e Checksum',
      'Parte Inteira, Vírgula Fixa e Resto',
      'Nibble, Byte e Word',
      'Bit de Sinal (1 bit), Expoente com viés (8 bits) e Mantissa/Fração (23 bits)',
    ],
    correta: 3,
    explicacao:
      'O formato IEEE 754 binary32 divide os 32 bits em 1 bit de sinal, 8 bits para o expoente (com bias de 127) e 23 bits para a parte fracionária (mantissa), funcionando como notação científica em base 2.',
  },
  {
    id: 'f06_q18',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'De acordo com as Leis de De Morgan na álgebra booleana, a expressão `NOT (A AND B)` é logicamente equivalente a:',
    alternativas: [
      '(NOT A) OR (NOT B)',
      '(NOT A) AND (NOT B)',
      'A OR B',
      'A XOR B',
    ],
    correta: 0,
    explicacao:
      'A primeira Lei de De Morgan estabelece que negar uma conjunção (AND) equivale à disjunção (OR) das negações: ¬(A · B) = (¬A) + (¬B).',
  },
  {
    id: 'f06_q19',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Por que as portas lógicas NAND e NOR são chamadas de "portas universais" na eletrônica digital?',
    alternativas: [
      'Porque funcionam em qualquer voltagem, inclusive 220V alternada.',
      'Porque qualquer outra porta lógica (NOT, AND, OR, XOR) e qualquer circuito combinacional podem ser construídos usando exclusivamente portas NAND ou exclusivamente portas NOR.',
      'Porque são as únicas portas capazes de armazenar terabytes de dados.',
      'Porque não precisam de transistores para funcionar.',
    ],
    correta: 1,
    explicacao:
      'Com apenas portas NAND (ou apenas NOR) combinadas adequadamente é possível sintetizar inversão (NOT), conjunção (AND) e disjunção (OR), simplificando a fabricação de circuitos integrados.',
  },
  {
    id: 'f06_q20',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o complemento de 2 em 8 bits do número decimal `-5` (sabendo que `+5` em binário de 8 bits é `00000101`)?',
    alternativas: [
      '10000101',
      '11111010',
      '11111011',
      '00001010',
    ],
    correta: 2,
    explicacao:
      'Para obter -5 em complemento de 2: parte-se de +5 (`00000101`), invertem-se todos os bits (`11111010`, complemento de 1) e soma-se 1, obtendo `11111011`.',
  },

  // =========================================================================
  // RESERVADAS (f06_q21 .. f06_q55)
  // =========================================================================
  {
    id: 'f06_q21',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é o significado literal da palavra "bit" na computação?',
    alternativas: [
      'Basic Integrated Transistor',
      'Byte Instruction Table',
      'Bus Interface Transfer',
      'Binary Digit (dígito binário)',
    ],
    correta: 3,
    explicacao:
      'O termo "bit" é a contração de "Binary Digit", popularizado por Claude Shannon em 1948, representando a menor unidade de informação digital (0 ou 1).',
  },
  {
    id: 'f06_q22',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Quantas combinações binárias distintas podem ser formadas com exatamente 10 bits?',
    alternativas: [
      '1.024 combinações (2^10)',
      '100 combinações (10^2)',
      '512 combinações (2^9)',
      '20 combinações (2 × 10)',
    ],
    correta: 0,
    explicacao:
      'Cada bit dobra o número de combinações possíveis. Com 10 bits temos 2^10 = 1.024 combinações distintas (de 0 a 1.023 em inteiros sem sinal).',
  },
  {
    id: 'f06_q23',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Em um número binário inteiro positivo, como é possível saber instantaneamente se ele é PAR ou ÍMPAR apenas olhando um único bit?',
    alternativas: [
      'Olhando o MSB: se for 1, o número é sempre par.',
      'Olhando o LSB (bit mais à direita): se for 0, o número é par; se for 1, é ímpar.',
      'Contando quantos bits 1 existem no número inteiro.',
      'Não é possível saber sem converter o número inteiro para decimal.',
    ],
    correta: 1,
    explicacao:
      'Todas as posições à esquerda do LSB são potências de 2 pares (2, 4, 8, 16...). Apenas o LSB vale 2^0 = 1, portanto ele sozinho define a paridade do número.',
  },
  {
    id: 'f06_q24',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual problema clássico existe nas representações "Sinal-Magnitude" e "Complemento de 1" que foi resolvido pelo Complemento de 2?',
    alternativas: [
      'Elas não conseguem representar o número 1.',
      'Elas exigem obrigatoriamente 128 bits para qualquer número.',
      'Elas possuem duas representações diferentes para o zero (+0 e -0), complicando comparações e a aritmética da ULA.',
      'Elas só funcionam em computadores quânticos.',
    ],
    correta: 2,
    explicacao:
      'Em sinal-magnitude (00000000 e 10000000) e complemento de 1 (00000000 e 11111111), existem dois zeros distintos. O complemento de 2 elimina o -0 e ganha um valor negativo extra.',
  },
  {
    id: 'f06_q25',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a faixa de valores de um inteiro SEM SINAL de 16 bits (`uint16_t`)?',
    alternativas: [
      'De 0 até 16.384',
      'De -32.768 até +32.767',
      'De 0 até 32.767',
      'De 0 até 65.535',
    ],
    correta: 3,
    explicacao:
      'Com 16 bits sem sinal temos 2^16 = 65.536 valores distintos, variando de 0 até 2^16 - 1 = 65.535.',
  },
  {
    id: 'f06_q26',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a faixa de valores de um inteiro COM SINAL de 16 bits (`int16_t`) em Complemento de 2?',
    alternativas: [
      'De -32.768 até +32.767',
      'De -65.535 até +65.535',
      'De -16.384 até +16.383',
      'De 0 até 65.535',
    ],
    correta: 0,
    explicacao:
      'Para n = 16 bits em complemento de 2, o menor valor é -2^15 = -32.768 e o maior valor é 2^15 - 1 = +32.767.',
  },
  {
    id: 'f06_q27',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em um sistema de 8 bits com sinal (Complemento de 2), o que acontece se somarmos `01111111` (+127) com `00000001` (+1)?',
    alternativas: [
      'O resultado é +128 representado corretamente em 8 bits.',
      'Ocorre overflow aritmético: o padrão de bits gerado é `10000000`, que em complemento de 2 de 8 bits representa `-128`.',
      'O resultado é `00000000` (zero).',
      'O processador converte automaticamente a soma para 16 bits sem sinal.',
    ],
    correta: 1,
    explicacao:
      'Ao somar 1 ao maior positivo de 8 bits (+127), o vai-um invade o bit de sinal (MSB), gerando `10000000` (-128). A CPU sinaliza esse erro na flag de Overflow (OF).',
  },
  {
    id: 'f06_q28',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual porta lógica inverte o estado da sua única entrada (transformando 0 em 1 e 1 em 0)?',
    alternativas: [
      'Porta AND',
      'Porta OR',
      'Porta NOT (Inversora)',
      'Porta XOR',
    ],
    correta: 2,
    explicacao:
      'A porta NOT realiza a negação booleana (complemento lógico): se a entrada é 1, a saída é 0; se a entrada é 0, a saída é 1.',
  },
  {
    id: 'f06_q29',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Na tabela-verdade da porta lógica OR (OU) de duas entradas, em qual situação a saída será 0?',
    alternativas: [
      'Quando as duas entradas forem iguais a 1.',
      'Quando apenas uma entrada for 1 e a outra for 0.',
      'Sempre que houver pelo menos um dígito 1.',
      'Somente quando ambas as entradas forem iguais a 0.',
    ],
    correta: 3,
    explicacao:
      'A porta OR produz saída 1 se qualquer uma das entradas (ou ambas) for 1; o único caso de saída 0 é quando todas as entradas são 0.',
  },
  {
    id: 'f06_q30',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual porta lógica produz saída 0 SOMENTE quando todas as suas entradas são 1 (ou seja, é o inverso exato da porta AND)?',
    alternativas: [
      'Porta NAND',
      'Porta NOR',
      'Porta XNOR',
      'Porta Buffer',
    ],
    correta: 0,
    explicacao:
      'NAND significa "NOT AND": sua saída é 1 em todas as combinações de entrada, exceto quando todas as entradas são 1 simultaneamente.',
  },
  {
    id: 'f06_q31',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual porta lógica produz saída 1 SOMENTE quando todas as suas entradas são 0?',
    alternativas: [
      'Porta NAND',
      'Porta NOR',
      'Porta XOR',
      'Porta AND',
    ],
    correta: 1,
    explicacao:
      'NOR significa "NOT OR": como a porta OR só dá 0 quando todas as entradas são 0, ao negar essa saída a porta NOR entrega 1 exclusivamente nesse caso.',
  },
  {
    id: 'f06_q32',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Aplicando a segunda Lei de De Morgan, a expressão `NOT (A OR B)` equivale a qual expressão booleana?',
    alternativas: [
      '(NOT A) OR (NOT B)',
      'A AND B',
      '(NOT A) AND (NOT B)',
      'A XOR (NOT B)',
    ],
    correta: 2,
    explicacao:
      'A segunda Lei de De Morgan afirma que a negação de uma disjunção (OR) é equivalente à conjunção (AND) das negações: ¬(A + B) = (¬A) · (¬B).',
  },
  {
    id: 'f06_q33',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Na aritmética digital, qual é a diferença entre um Meio-Somador (Half Adder) e um Somador Completo (Full Adder)?',
    alternativas: [
      'O meio-somador soma apenas números ímpares e o somador completo apenas pares.',
      'O meio-somador trabalha em decimal e o somador completo em binário.',
      'O somador completo não possui saída de vai-um (Carry Out).',
      'O meio-somador soma apenas dois bits (A e B), enquanto o somador completo soma três bits (A, B e o vai-um de entrada, Carry In), permitindo encadear somadores de múltiplos bits.',
    ],
    correta: 3,
    explicacao:
      'Para somar números de 8, 32 ou 64 bits, cada coluna após o LSB precisa receber o carry gerado pela coluna anterior; por isso o Full Adder inclui a entrada Carry In.',
  },
  {
    id: 'f06_q34',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em circuitos digitais, quais duas portas lógicas básicas formam um Meio-Somador (Half Adder) de 1 bit?',
    alternativas: [
      'Uma porta XOR para calcular a Soma (Sum) e uma porta AND para calcular o Vai-um (Carry).',
      'Uma porta OR para a Soma e uma porta NOT para o Vai-um.',
      'Duas portas NOR em série.',
      'Uma porta AND para a Soma e uma porta XOR para o Vai-um.',
    ],
    correta: 0,
    explicacao:
      'Na soma de dois bits: 0+0=0 (carry 0), 0+1=1 (carry 0), 1+0=1 (carry 0), 1+1=0 (carry 1). A saída de soma segue exatamente a tabela XOR, e o carry segue exatamente a tabela AND.',
  },
  {
    id: 'f06_q35',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que em linguagens como JavaScript, Python e C a expressão em ponto flutuante IEEE 754 `0.1 + 0.2 === 0.3` frequentemente resulta em `false`?',
    alternativas: [
      'Porque computadores não conseguem somar números menores que 1.',
      'Porque frações decimais como 0,1 e 0,2 são dízimas periódicas infinitas em base 2, sofrendo pequeno erro de arredondamento ao serem armazenadas em bits finitos.',
      'Porque o padrão IEEE 754 ignora a mantissa em somas.',
      'Porque o operador de soma converte 0.1 e 0.2 para caracteres ASCII.',
    ],
    correta: 1,
    explicacao:
      'Assim como 1/3 não tem representação decimal finita (0,333...), 1/10 (0,1) é uma dízima periódica em binário (0,0001100110011...). O arredondamento na mantissa produz algo como 0.30000000000000004.',
  },
  {
    id: 'f06_q36',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'No padrão IEEE 754, quantos bits tem o formato de precisão dupla (`double` / binary64) e como eles são distribuídos?',
    alternativas: [
      '64 bits: 32 bits de sinal e 32 bits de mantissa.',
      '32 bits: 1 bit de sinal, 11 de expoente e 20 de mantissa.',
      '64 bits: 1 bit de sinal, 11 bits de expoente (com viés 1023) e 52 bits de mantissa.',
      '128 bits: 1 bit de sinal, 15 de expoente e 112 de mantissa.',
    ],
    correta: 2,
    explicacao:
      'O formato binary64 usa 1 + 11 + 52 = 64 bits, oferecendo aproximadamente 15 a 17 dígitos decimais significativos e faixa de expoentes muito mais ampla que o `float` de 32 bits.',
  },
  {
    id: 'f06_q37',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'No padrão IEEE 754, o que significa o valor especial `NaN` (Not a Number)?',
    alternativas: [
      'Um erro de falta de espaço no disco rígido.',
      'Um caractere de controle da tabela ASCII.',
      'O número zero negativo (-0.0).',
      'O resultado de operações matematicamente indefinidas em ponto flutuante, como `0.0 / 0.0` ou raiz quadrada de número negativo.',
    ],
    correta: 3,
    explicacao:
      'O padrão IEEE 754 reserva padrões específicos de bits (todos os bits do expoente iguais a 1 e mantissa diferente de zero) para representar NaN, permitindo propagar erros sem travar o cálculo imediatamente.',
  },
  {
    id: 'f06_q38',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Ao armazenar o inteiro de 32 bits `0x12345678` em uma arquitetura Little-Endian (como x86-64) a partir do endereço de memória `0x1000`, qual byte ficará gravado no endereço `0x1000`?',
    alternativas: [
      '0x78 (o byte menos significativo)',
      '0x12 (o byte mais significativo)',
      '0x34',
      '0x56',
    ],
    correta: 0,
    explicacao:
      'Em Little-Endian, o byte menos significativo (`0x78`) é armazenado no menor endereço (`0x1000`), seguido por `0x56` em `0x1001`, `0x34` em `0x1002` e `0x12` em `0x1003`.',
  },
  {
    id: 'f06_q39',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'O que significa "margem de ruído" (noise margin) em circuitos digitais CMOS baseados em sistema binário?',
    alternativas: [
      'O volume em decibéis das ventoinhas do gabinete.',
      'A faixa de tolerância de variação na tensão elétrica que um circuito suporta sem interpretar erroneamente um nível lógico 0 como 1 (ou vice-versa).',
      'A diferença entre a velocidade da RAM e do SSD.',
      'O número de bits perdidos intencionalmente em cada byte.',
    ],
    correta: 1,
    explicacao:
      'Separar claramente a faixa de tensão do estado 0 e a do estado 1 cria uma zona intermediária de segurança (margem de ruído), garantindo que interferências eletromagnéticas não corrompam os dados.',
  },
  {
    id: 'f06_q40',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual operação bit a bit (bitwise) é usada com uma máscara (bitmask) para FORÇAR determinados bits de um registrador a ficarem em `0`, preservando os demais?',
    alternativas: [
      'Operação OR bit a bit (`|`) com 1 nas posições a zerar.',
      'Operação XOR bit a bit (`^`) com 0 nas posições a zerar.',
      'Operação AND bit a bit (`&`) com `0` nas posições desejadas para limpar e `1` nas posições a preservar.',
      'Deslocamento para a esquerda (`<< 8`).',
    ],
    correta: 2,
    explicacao:
      'Como `X AND 0 = 0` e `X AND 1 = X`, aplicar uma máscara com operação AND zera exatamente os bits marcados com 0 na máscara e mantém intactos os marcados com 1.',
  },
  {
    id: 'f06_q41',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual operação bit a bit é utilizada com uma máscara para ATIVAR (colocar em `1`) bits específicos de uma flag sem alterar os outros bits?',
    alternativas: [
      'AND bit a bit (`&`)',
      'NOT bit a bit (`~`)',
      'Divisão inteira (`/`)',
      'OR bit a bit (`|`) com `1` nas posições desejadas e `0` nas demais',
    ],
    correta: 3,
    explicacao:
      'Como `X OR 1 = 1` e `X OR 0 = X`, a operação OR com uma máscara liga apenas os bits escolhidos e preserva o estado anterior de todos os outros.',
  },
  {
    id: 'f06_q42',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o efeito de aplicar a operação XOR bit a bit de um número `X` com ele mesmo (`X ^ X`)?',
    alternativas: [
      'O resultado é sempre `0` (todos os bits zerados), truque muito usado em Assembly (`XOR EAX, EAX`) para zerar registradores rapidamente.',
      'O resultado é sempre `X` multiplicado por 2.',
      'O resultado inverte todos os bits de `X`.',
      'O resultado gera overflow aritmético imediato.',
    ],
    correta: 0,
    explicacao:
      'Como `0 XOR 0 = 0` e `1 XOR 1 = 0`, aplicar XOR de qualquer valor consigo mesmo zera todos os bits de maneira compacta e muito rápida na CPU.',
  },
  {
    id: 'f06_q43',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença entre o deslocamento à direita LÓGICO e o deslocamento à direita ARITMÉTICO em números inteiros?',
    alternativas: [
      'O deslocamento lógico multiplica por 2 e o aritmético divide por 10.',
      'O deslocamento lógico sempre preenche o bit mais significativo (MSB) com `0`, enquanto o deslocamento aritmético replica o bit de sinal original para preservar o sinal de números negativos.',
      'O deslocamento aritmético só funciona em números sem sinal.',
      'Não existe diferença prática entre eles para números negativos.',
    ],
    correta: 1,
    explicacao:
      'Ao dividir um número negativo em complemento de 2 por 2 via deslocamento à direita, preencher o MSB com 0 o transformaria em positivo. O shift aritmético mantém o bit de sinal (estende o sinal).',
  },
  {
    id: 'f06_q44',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Quantos caracteres distintos a tabela ASCII padrão original (de 7 bits) consegue representar?',
    alternativas: [
      '64 caracteres',
      '256 caracteres',
      '128 caracteres (códigos de 0 a 127)',
      '65.536 caracteres',
    ],
    correta: 2,
    explicacao:
      'Com 7 bits (2^7 = 128), o padrão ASCII original define 128 códigos: 33 caracteres de controle não imprimíveis e 95 caracteres imprimíveis (letras inglesas, dígitos e pontuação).',
  },
  {
    id: 'f06_q45',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Para que serve um "Bit de Paridade" adicionado a um conjunto de 7 ou 8 bits durante uma transmissão de dados ou em memórias simples?',
    alternativas: [
      'Para duplicar a taxa de transferência em megabytes por segundo.',
      'Para criptografar senhas com segurança militar.',
      'Para converter números inteiros em ponto flutuante.',
      'Para detectar erros simples de 1 bit verificando se a quantidade total de bits `1` permanece par (paridade par) ou ímpar (paridade ímpar).',
    ],
    correta: 3,
    explicacao:
      'O bit de paridade é um mecanismo leve de detecção de erro: se um único bit inverter por ruído, a contagem de uns muda de par para ímpar (ou vice-versa), acusando a corrupção do dado.',
  },
  {
    id: 'f06_q46',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual propriedade fundamental caracteriza o "Código Gray" (binário refletido), muito usado em sensores de posição (encoders) e circuitos digitais?',
    alternativas: [
      'Dois valores consecutivos diferem em exatamente 1 único bit, evitando leituras falsas durante transições mecânicas ou elétricas.',
      'Todos os números no Código Gray terminam sempre com o bit 1.',
      'O Código Gray utiliza base 10 em vez de base 2.',
      'Ele comprime vídeos 4K pela metade do tamanho.',
    ],
    correta: 0,
    explicacao:
      'Na contagem binária comum, passar de 3 (`011`) para 4 (`100`) muda 3 bits ao mesmo tempo; se não mudarem exatamente juntos, surgem estados espúrios. No Código Gray, apenas 1 bit muda por passo.',
  },
  {
    id: 'f06_q47',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Na codificação BCD (Binary-Coded Decimal), como é representado o número decimal `25`?',
    alternativas: [
      'Como `11001` em binário puro de 5 bits.',
      'Como dois grupos de 4 bits (nibbles) independentes: `0010` (para o 2) seguido de `0101` (para o 5), formando `0010 0101`.',
      'Como `1010 0101`.',
      'Como 25 bits iguais a 1 em sequência.',
    ],
    correta: 1,
    explicacao:
      'No BCD, cada dígito decimal (0 a 9) é codificado separadamente em 4 bits. É muito usado em relógios digitais, displays de 7 segmentos e cálculos financeiros que exigem exatidão decimal.',
  },
  {
    id: 'f06_q48',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é o resultado da soma binária `1010 + 0110` em 4 bits (observando o bit de vai-um final)?',
    alternativas: [
      '1111 sem vai-um',
      '1001 sem vai-um',
      '0000 com vai-um (Carry Out = 1), correspondendo a `10000` (16 em decimal)',
      '0100 sem vai-um',
    ],
    correta: 2,
    explicacao:
      '1010 (10) + 0110 (6) = 16 (`10000` em binário). Em um registrador de 4 bits sem sinal, os 4 bits armazenados ficam `0000` e a flag de Carry (CF) é ativada em 1.',
  },
  {
    id: 'f06_q49',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Em um sistema de 32 bits, qual é o número máximo de endereços de memória distintos (em bytes) que podem ser endereçados diretamente com 32 linhas de endereço?',
    alternativas: [
      '32 megabytes (32 MiB)',
      '1 gigabyte (1 GiB)',
      '2 terabytes (2 TiB)',
      '4 gigabytes (4 GiB, pois 2^32 = 4.294.967.296 bytes)',
    ],
    correta: 3,
    explicacao:
      'Com 32 bits de endereço, existem 2^32 = 4.294.967.296 combinações únicas. Em memória endereçável a byte, isso equivale exatamente a 4 GiB (4 × 1.024³ bytes).',
  },
  {
    id: 'f06_q50',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Na álgebra booleana, qual é o resultado simplificado das expressões `A AND 1` e `A OR 0`, respectivamente (Leis da Identidade)?',
    alternativas: [
      'A e A',
      '1 e 0',
      '0 e 1',
      'NOT A e NOT A',
    ],
    correta: 0,
    explicacao:
      'O elemento neutro do AND é 1 (`A · 1 = A`) e o elemento neutro do OR é 0 (`A + 0 = A`), mantendo o valor lógico original de A.',
  },
  {
    id: 'f06_q51',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Na álgebra booleana, qual é o resultado das expressões `A AND (NOT A)` e `A OR (NOT A)`, respectivamente (Leis do Complemento)?',
    alternativas: [
      'A e NOT A',
      '0 e 1',
      '1 e 0',
      'A e 0',
    ],
    correta: 1,
    explicacao:
      'Uma variável nunca pode ser 0 e 1 ao mesmo tempo, logo `A AND (NOT A) = 0`. Por outro lado, ela sempre é 0 ou 1, logo `A OR (NOT A) = 1`.',
  },
  {
    id: 'f06_q52',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Como a ULA realiza a subtração `A - B` utilizando apenas um circuito somador binário e Complemento de 2?',
    alternativas: [
      'Multiplicando A por B e dividindo por 2.',
      'Deslocando A para a direita B vezes.',
      'Somando `A` com o complemento de 2 de `B` (isto é, invertendo todos os bits de `B` e injetando `Carry In = 1` no somador).',
      'Convertendo A e B para código ASCII antes de somar.',
    ],
    correta: 2,
    explicacao:
      'Como `-B = (~B) + 1`, basta passar `B` por inversores (ou portas XOR controladas por um sinal de subtração) e ligar `Carry In = 1` no somador completo; assim o mesmo hardware soma e subtrai.',
  },
  {
    id: 'f06_q53',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Se uma imagem digital usa profundidade de cor de 8 bits por canal (R, G e B), totalizando 24 bits por pixel (True Color), quantas cores distintas cada pixel pode exibir?',
    alternativas: [
      '24 cores',
      '256 cores',
      '65.536 cores',
      '16.777.216 cores (2^24)',
    ],
    correta: 3,
    explicacao:
      'Cada canal (vermelho, verde, azul) possui 2^8 = 256 intensidades. Combinando os três canais, obtemos 256 × 256 × 256 = 2^24 = 16.777.216 cores possíveis.',
  },
  {
    id: 'f06_q54',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Ao estender um número negativo de 8 bits em Complemento de 2 (por exemplo, `11111100`, que vale `-4`) para um registrador de 16 bits, qual técnica preserva exatamente o valor `-4`?',
    alternativas: [
      'Extensão de sinal (Sign Extension): copiar o bit de sinal (`1`) para todos os 8 bits novos à esquerda, obtendo `11111111 11111100`.',
      'Extensão com zeros (Zero Extension): preencher os 8 bits novos à esquerda com `0`, obtendo `00000000 11111100`.',
      'Inverter todos os bits originais e adicionar zeros à direita.',
      'Mover os 8 bits para a metade esquerda e preencher a direita com zeros.',
    ],
    correta: 0,
    explicacao:
      'Na extensão de sinal em complemento de 2, replicar o MSB à esquerda mantém o valor matemático inalterado (`11111111 11111100` continua valendo -4). Preencher com zeros mudaria o número para +252.',
  },
  {
    id: 'f06_q55',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é a diferença correta entre "Mbps" (megabits por segundo) e "MB/s" (megabytes por segundo) frequentemente confundida ao contratar planos de internet?',
    alternativas: [
      'Não existe diferença: 100 Mbps equivalem exatamente a 100 MB/s.',
      'Como 1 Byte equivale a 8 bits, 1 MB/s corresponde a 8 Mbps; assim, uma conexão de 100 Mbps transfere no máximo cerca de 12,5 MB/s.',
      '1 bit equivale a 8 bytes, portanto 100 Mbps equivalem a 800 MB/s.',
      'Mbps mede apenas uploads e MB/s mede apenas downloads.',
    ],
    correta: 1,
    explicacao:
      'Por convenção, "b" minúsculo indica bits (usado em telecomunicações) e "B" maiúsculo indica Bytes (usado em tamanho de arquivos). Dividir Mbps por 8 fornece a taxa aproximada em MB/s.',
  },
];
