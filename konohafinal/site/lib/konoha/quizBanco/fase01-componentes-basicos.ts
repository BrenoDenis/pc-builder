import type { PerguntaBancoQuiz } from './tiposQuiz';

export const PERGUNTAS_FASE_01: readonly PerguntaBancoQuiz[] = [
  // =========================================================================
  // FASE 01 — ATIVAS (f01_q01 .. f01_q20)
  // =========================================================================
  {
    id: 'f01_q01',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual componente físico atua como a plataforma central de interconexão, permitindo que o processador, a memória RAM, o armazenamento e a placa de vídeo troquem dados e recebam energia?',
    alternativas: [
      'Placa-mãe (Motherboard)',
      'Fonte de alimentação (PSU)',
      'Unidade de estado sólido (SSD)',
      'Memória Cache L1',
    ],
    correta: 0,
    explicacao:
      'A placa-mãe concentra as trilhas elétricas (barramentos), o chipset, os soquetes e os conectores que interligam todos os componentes internos do computador.',
  },
  {
    id: 'f01_q02',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual é a principal diferença funcional entre a Memória Principal (RAM) e o Armazenamento Secundário (SSD/HD)?',
    alternativas: [
      'O SSD perde todos os dados ao desligar o PC, enquanto a RAM mantém os arquivos permanentemente.',
      'A RAM é volátil e armazena temporariamente programas em execução; o SSD é não volátil e guarda arquivos permanentemente.',
      'A RAM processa cálculos gráficos 3D, enquanto o SSD controla a tensão elétrica do processador.',
      'Não há diferença técnica, ambos operam na mesma velocidade e com a mesma função.',
    ],
    correta: 1,
    explicacao:
      'A memória RAM é volátil (seus dados são apagados quando a energia é cortada) e serve como área de trabalho rápida para a CPU. O SSD é não volátil, mantendo o sistema operacional e os arquivos salvos mesmo com o PC desligado.',
  },
  {
    id: 'f01_q03',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual é o papel fundamental da fonte de alimentação (PSU) na arquitetura física de um computador?',
    alternativas: [
      'Aumentar a frequência do processador por meio de sinais digitais.',
      'Armazenar o BIOS e as configurações de inicialização da máquina.',
      'Converter a corrente alternada (AC) da tomada em tensões contínuas estabilizadas (DC, como +12V, +5V e +3.3V) para as peças.',
      'Resfriar diretamente o núcleo do processador através de tubos de cobre.',
    ],
    correta: 2,
    explicacao:
      'Os circuitos digitais do computador operam em corrente contínua de baixa tensão. A fonte retifica, filtra e regula a energia da rede elétrica (110V/220V AC) para linhas contínuas seguras (+12V, +5V e +3.3V).',
  },
  {
    id: 'f01_q04',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Para que serve o sistema de arrefecimento (cooler e pasta térmica) instalado sobre o processador?',
    alternativas: [
      'Aumentar a capacidade de armazenamento em gigabytes da placa-mãe.',
      'Substituir a memória RAM durante jogos pesados.',
      'Fornecer conexão Wi-Fi sem fio para o gabinete.',
      'Dissipar o calor gerado pelo silício em operação, mantendo a CPU dentro de temperaturas seguras.',
    ],
    correta: 3,
    explicacao:
      'A pasta térmica preenche microimperfeições entre o encapsulamento da CPU e a base do cooler, permitindo que o calor seja conduzido ao dissipador e removido pelo fluxo de ar ou líquido.',
  },
  {
    id: 'f01_q05',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual é a função principal da GPU (Unidade de Processamento Gráfico) em um computador?',
    alternativas: [
      'Executar milhares de operações paralelas voltadas à renderização de imagens, vídeo, modelos 3D e aceleração de cálculos vetoriais.',
      'Converter corrente alternada da tomada em corrente contínua.',
      'Guardar permanentemente os arquivos do sistema operacional.',
      'Substituir o chipset da placa-mãe no gerenciamento das portas USB.',
    ],
    correta: 0,
    explicacao:
      'A GPU possui centenas ou milhares de núcleos menores otimizados para paralelismo massivo, essenciais para gráficos 3D, edição de vídeo e cargas de inteligência artificial.',
  },
  {
    id: 'f01_q06',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual componente é responsável por buscar, decodificar e executar as instruções dos programas e do sistema operacional?',
    alternativas: [
      'Disco rígido mecânico (HDD)',
      'Unidade Central de Processamento (CPU)',
      'Controlador de ventoinhas do gabinete',
      'Bateria de lítio CMOS',
    ],
    correta: 1,
    explicacao:
      'A CPU (processador) interpreta e executa instruções lógicas, aritméticas e de controle, coordenando o processamento geral do computador.',
  },
  {
    id: 'f01_q07',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual é a função da pequena bateria redonda (geralmente CR2032) encaixada na placa-mãe?',
    alternativas: [
      'Alimentar a placa de vídeo caso falte luz na residência.',
      'Aumentar a velocidade de leitura dos módulos de memória RAM.',
      'Manter o relógio de tempo real (RTC) e preservar configurações do BIOS/UEFI quando o PC está fora da tomada.',
      'Acionar as ventoinhas do gabinete enquanto o sistema está desligado.',
    ],
    correta: 2,
    explicacao:
      'A bateria CMOS fornece energia mínima contínua para o relógio interno e para a memória que guarda as configurações do firmware quando o computador não recebe energia da rede.',
  },
  {
    id: 'f01_q08',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'O que é o firmware BIOS/UEFI armazenado em um chip não volátil na placa-mãe?',
    alternativas: [
      'Um aplicativo de edição de planilhas pré-instalado no SSD.',
      'O driver responsável exclusivamente pela impressora USB.',
      'Um cabo de força dedicado ao resfriamento líquido.',
      'O software de baixo nível que inicializa o hardware, executa o autoteste (POST) e carrega o sistema operacional.',
    ],
    correta: 3,
    explicacao:
      'Assim que o PC é ligado, o BIOS/UEFI verifica os componentes essenciais (CPU, RAM, vídeo) e transfere o controle para o carregador de boot do sistema operacional.',
  },
  {
    id: 'f01_q09',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual conector da fonte de alimentação fornece a energia elétrica principal para a placa-mãe e seus circuitos integrados?',
    alternativas: [
      'Conector ATX de 24 pinos',
      'Conector SATA de 15 pinos',
      'Conector de áudio P2 de 3,5 mm',
      'Conector RJ-45 de 8 vias',
    ],
    correta: 0,
    explicacao:
      'O conector ATX de 24 pinos é o maior cabo da fonte e entrega as linhas principais de tensão (+12V, +5V, +3.3V e +5VSB) diretamente à placa-mãe.',
  },
  {
    id: 'f01_q10',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Para que serve o conector EPS de 8 pinos (ou 4+4 pinos) localizado geralmente no canto superior esquerdo da placa-mãe, próximo ao soquete?',
    alternativas: [
      'Transferir dados de áudio para o painel frontal do gabinete.',
      'Fornecer alimentação elétrica dedicada de +12V ao circuito regulador de tensão (VRM) do processador.',
      'Conectar o monitor externo diretamente à placa-mãe.',
      'Interligar dois SSDs em modo RAID por hardware.',
    ],
    correta: 1,
    explicacao:
      'Processadores modernos consomem alta potência; o conector EPS 8 pinos entrega corrente +12V exclusiva ao VRM que alimenta a CPU.',
  },
  {
    id: 'f01_q11',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual é a diferença prática entre vídeo integrado (iGPU) e placa de vídeo dedicada (dGPU)?',
    alternativas: [
      'O vídeo integrado só funciona sem monitor, enquanto a placa dedicada dispensa energia elétrica.',
      'A placa dedicada compartilha sempre a RAM do sistema, enquanto o vídeo integrado possui 24 GB de VRAM própria.',
      'O vídeo integrado fica no mesmo encapsulamento da CPU e compartilha a RAM do sistema; a GPU dedicada é uma placa separada com chip e memória VRAM próprios.',
      'Não existe diferença de desempenho ou consumo entre os dois modelos.',
    ],
    correta: 2,
    explicacao:
      'A iGPU é econômica e atende tarefas cotidianas usando parte da RAM principal; já a dGPU traz processador gráfico mais robusto e VRAM dedicada de altíssima largura de banda.',
  },
  {
    id: 'f01_q12',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Em qual tipo de slot da placa-mãe são encaixados os módulos de memória RAM em um computador desktop padrão?',
    alternativas: [
      'Slot AGP',
      'Slot M.2 Key E',
      'Porta PS/2',
      'Slot DIMM',
    ],
    correta: 3,
    explicacao:
      'Desktops utilizam módulos DIMM (Dual In-line Memory Module) encaixados nos slots DIMM próximos ao processador; notebooks costumam usar a versão compacta SO-DIMM.',
  },
  {
    id: 'f01_q13',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual é o uso mais comum do slot PCIe x16 reforçado encontrado na placa-mãe?',
    alternativas: [
      'Instalar a placa de vídeo dedicada com máxima largura de banda direta ao processador.',
      'Encaixar a bateria CMOS da placa-mãe.',
      'Conectar o cabo de força da tomada residencial.',
      'Fixar o cooler a ar do processador.',
    ],
    correta: 0,
    explicacao:
      'O slot PCIe x16 principal oferece 16 pistas seriais de alta velocidade ligadas diretamente à CPU, sendo o padrão para placas de vídeo dedicadas.',
  },
  {
    id: 'f01_q14',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual é a principal vantagem do slot M.2 presente nas placas-mãe modernas para unidades de armazenamento?',
    alternativas: [
      'Exigir dois cabos externos extras para funcionar.',
      'Permitir instalar SSDs compactos diretamente na placa-mãe sem cabos de dados ou energia, atingindo altíssimas velocidades via NVMe.',
      'Substituir completamente a necessidade de memória RAM.',
      'Aumentar a capacidade de pratos giratórios de HDs mecânicos.',
    ],
    correta: 1,
    explicacao:
      'O formato M.2 elimina cabos SATA e de alimentação, fixando o SSD rente à placa-mãe e permitindo comunicação direta pelo barramento PCIe (protocolo NVMe).',
  },
  {
    id: 'f01_q15',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Além de abrigar esteticamente as peças, qual é a função técnica essencial do gabinete (case) em um PC?',
    alternativas: [
      'Processar instruções lógicas quando a CPU está ocupada.',
      'Armazenar o sistema operacional na chapa metálica.',
      'Oferecer sustentação mecânica, proteção física, aterramento e direcionamento adequado do fluxo de ar para refrigeração.',
      'Converter sinais digitais de vídeo em sinais analógicos.',
    ],
    correta: 2,
    explicacao:
      'Um bom gabinete protege os componentes contra impactos e poeira, organiza os cabos e canaliza o fluxo de ar frio sobre CPU, VRM e GPU.',
  },
  {
    id: 'f01_q16',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Por que um SSD (Solid State Drive) costuma ser muito mais rápido e silencioso do que um HD mecânico (HDD)?',
    alternativas: [
      'Porque o SSD gira seus discos magnéticos a 100.000 RPM.',
      'Porque o SSD usa fitas magnéticas resfriadas a nitrogênio.',
      'Porque o HD mecânico não consegue armazenar sistemas operacionais.',
      'Porque o SSD grava dados eletronicamente em chips de memória flash NAND sem partes móveis, eliminando o tempo de busca mecânica.',
    ],
    correta: 3,
    explicacao:
      'Sem agulhas ou pratos giratórios, o SSD acessa células de memória flash em microssegundos, sendo muito mais rápido, silencioso e resistente a impactos.',
  },
  {
    id: 'f01_q17',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a função do chipset (PCH / FCH) integrado à placa-mãe em arquiteturas atuais?',
    alternativas: [
      'Gerenciar a comunicação com periféricos e interfaces secundárias, como portas USB, SATA, áudio, rede e pistas PCIe adicionais.',
      'Substituir a ULA do processador em cálculos matemáticos.',
      'Fornecer energia de 220V diretamente para o monitor.',
      'Executar o resfriamento líquido da placa de vídeo.',
    ],
    correta: 0,
    explicacao:
      'Enquanto a CPU controla diretamente a RAM e o slot PCIe principal, o chipset expande a conectividade da plataforma gerenciando portas USB, SATA, rede e slots extras.',
  },
  {
    id: 'f01_q18',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'O que diferenciam os fatores de forma ATX, Micro-ATX e Mini-ITX em placas-mãe?',
    alternativas: [
      'A marca do sistema operacional que poderá ser instalado.',
      'As dimensões físicas da placa, o padrão de furação no gabinete e a quantidade disponível de slots de expansão e conectores.',
      'A voltagem da tomada residencial exigida pelo computador.',
      'A capacidade de exibir cores em monitores modernos.',
    ],
    correta: 1,
    explicacao:
      'ATX é o formato padrão maior (mais slots PCIe e conectores), Micro-ATX é intermediário e Mini-ITX é ultracompacto, exigindo verificação de compatibilidade com o gabinete.',
  },
  {
    id: 'f01_q19',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'O que indica a certificação 80 Plus (Bronze, Gold, Platinum, etc.) em uma fonte de alimentação?',
    alternativas: [
      'Que a fonte entrega obrigatoriamente 800 Watts de potência máxima.',
      'Que a fonte possui pelo menos 80 cabos modulares na caixa.',
      'Que a fonte mantém eficiência energética mínima de 80% sob cargas típicas, desperdiçando menos energia da tomada em forma de calor.',
      'Que o computador pode funcionar por 80 horas sem energia elétrica.',
    ],
    correta: 2,
    explicacao:
      'Uma fonte 80 Plus desperdiça menos eletricidade na conversão AC/DC, reduzindo o aquecimento interno, o ruído da ventoinha e o consumo na conta de luz.',
  },
  {
    id: 'f01_q20',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual é a orientação mais recomendada para o fluxo de ar (airflow) em um gabinete torre tradicional?',
    alternativas: [
      'Todas as ventoinhas soprando ar para dentro, sem nenhuma saída.',
      'Todas as ventoinhas puxando ar para fora, bloqueando a frente do gabinete.',
      'Ar quente entrando por cima e sendo empurrado para o chão.',
      'Entrada de ar frio pela frente e parte inferior, com exaustão do ar quente pela traseira e parte superior.',
    ],
    correta: 3,
    explicacao:
      'Como o ar quente tende a subir por convecção natural, puxar ar fresco pela frente/baixo e expulsar o ar aquecido por trás/cima cria um fluxo contínuo e eficiente.',
  },

  // =========================================================================
  // FASE 01 — RESERVADAS (f01_q21 .. f01_q55)
  // =========================================================================
  {
    id: 'f01_q21',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o papel do circuito VRM (Módulo Regulador de Tensão) posicionado ao redor do soquete do processador na placa-mãe?',
    alternativas: [
      'Converter a linha de +12V vinda da fonte em uma tensão baixa e extremamente estável (geralmente entre 0,8V e 1,4V) exigida pela CPU.',
      'Armazenar temporariamente arquivos baixados da internet.',
      'Controlar a resolução nativa do monitor conectado à GPU.',
      'Aumentar a velocidade de rotação dos discos de um HDD.',
    ],
    correta: 0,
    explicacao:
      'O VRM usa fases com MOSFETs, indutores e capacitores para entregar corrente elevada e tensão precisa à CPU sem oscilações que causem travamentos.',
  },
  {
    id: 'f01_q22',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a principal diferença física entre um soquete de processador do tipo LGA e um do tipo PGA?',
    alternativas: [
      'No LGA o processador é soldado permanentemente, enquanto no PGA ele usa cabos externos.',
      'No LGA os pinos de contato ficam no soquete da placa-mãe e a CPU tem superfícies planas; no PGA os pinos ficam na base do próprio processador.',
      'O LGA funciona apenas com memória DDR3 e o PGA apenas com DDR5.',
      'Não há diferença física; ambos possuem pinos exclusivamente na placa-mãe.',
    ],
    correta: 1,
    explicacao:
      'LGA (Land Grid Array) coloca os pinos flexíveis no soquete da placa-mãe, enquanto PGA (Pin Grid Array) possui os pinos metálicos presos ao encapsulamento da CPU.',
  },
  {
    id: 'f01_q23',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Ao instalar um SSD ou HD no padrão SATA de 2,5" ou 3,5", quais dois cabos precisam ser conectados à unidade?',
    alternativas: [
      'Um cabo HDMI e um cabo de rede RJ-45.',
      'Dois cabos EPS de 8 pinos ligados ao processador.',
      'Um cabo SATA de dados ligado à placa-mãe e um cabo de alimentação SATA vindo da fonte.',
      'Apenas um cabo USB conectado ao painel frontal.',
    ],
    correta: 2,
    explicacao:
      'Unidades SATA tradicionais possuem um conector menor de 7 pinos para transferência de dados com a placa-mãe e um conector mais largo de 15 pinos para receber energia da fonte.',
  },
  {
    id: 'f01_q24',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que um SSD M.2 NVMe consegue atingir taxas de leitura muito superiores às de um SSD SATA III?',
    alternativas: [
      'Porque o SSD SATA III usa peças mecânicas giratórias.',
      'Porque o SSD NVMe utiliza a bateria CMOS como fonte auxiliar.',
      'Porque o protocolo SATA III não permite leitura aleatória.',
      'Porque o NVMe trafega diretamente por múltiplas pistas PCIe de alta largura de banda, superando o teto aproximado de 600 MB/s do barramento SATA III.',
    ],
    correta: 3,
    explicacao:
      'O SATA III foi projetado originalmente para HDs e limita-se a 6 Gbps (~600 MB/s), enquanto o NVMe sobre PCIe 3.0/4.0/5.0 alcança vários gigabytes por segundo.',
  },
  {
    id: 'f01_q25',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Para que servem os pequenos conectores do painel frontal (F_PANEL), como Power SW, Reset SW e HDD LED, ligados na borda inferior da placa-mãe?',
    alternativas: [
      'Integrar os botões de ligar/reiniciar e os indicadores luminosos do gabinete aos circuitos de controle da placa-mãe.',
      'Fornecer energia de +12V para a placa de vídeo dedicada.',
      'Transmitir sinal de vídeo 4K para o monitor principal.',
      'Conectar a placa-mãe à rede elétrica da parede.',
    ],
    correta: 0,
    explicacao:
      'Os cabos do painel frontal fecham o contato dos botões físicos do gabinete (ligar/resetar) e acendem os LEDs de energia e atividade de disco.',
  },
  {
    id: 'f01_q26',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é a diferença estrutural entre um Air Cooler e um Water Cooler AIO (All-in-One) para processadores?',
    alternativas: [
      'O Air Cooler usa água destilada e o Water Cooler usa apenas blocos de plástico.',
      'O Air Cooler transfere calor por blocos metálicos e heatpipes dissipados por ventoinhas; o Water Cooler AIO usa uma bomba e fluido refrigerante para levar o calor até um radiador.',
      'O Water Cooler não utiliza ventoinhas em nenhuma parte do gabinete.',
      'O Air Cooler só funciona em placas-mãe Mini-ITX.',
    ],
    correta: 1,
    explicacao:
      'No Water Cooler AIO, o fluido aquecido no bloco sobre a CPU circula por mangueiras até o radiador, onde ventoinhas dissipam o calor para fora do gabinete.',
  },
  {
    id: 'f01_q27',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Por que é obrigatório instalar os espaçadores metálicos (standoffs) entre a bandeja do gabinete e a placa-mãe antes de parafusá-la?',
    alternativas: [
      'Para aumentar a velocidade do clock do processador.',
      'Para servir como antenas de sinal Bluetooth.',
      'Para manter a parte traseira da placa-mãe afastada da chapa metálica do gabinete, evitando curtos-circuitos nas soldas.',
      'Para fixar a fonte de alimentação acima da memória RAM.',
    ],
    correta: 2,
    explicacao:
      'Se as soldas e trilhas da face inferior da placa-mãe encostarem diretamente no metal do gabinete, ocorrerá curto-circuito ao energizar o sistema.',
  },
  {
    id: 'f01_q28',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é a utilidade do espelho traseiro (I/O Shield) instalado na abertura posterior do gabinete ao montar a placa-mãe?',
    alternativas: [
      'Aumentar a quantidade de portas USB disponíveis no chipset.',
      'Armazenar o firmware UEFI fora da placa-mãe.',
      'Substituir o dissipador do processador.',
      'Vedar o espaço ao redor das portas traseiras contra poeira, melhorar o direcionamento de ar e auxiliar na blindagem contra interferência eletromagnética (EMI).',
    ],
    correta: 3,
    explicacao:
      'O I/O Shield protege o interior contra poeira e objetos estranhos, identifica as portas e ajuda no aterramento/blindagem EMI dos conectores traseiros.',
  },
  {
    id: 'f01_q29',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'O que caracteriza uma fonte de alimentação totalmente modular em comparação com uma fonte não modular?',
    alternativas: [
      'Todos os cabos de energia podem ser destacados da carcaça da fonte, permitindo conectar apenas os cabos necessários e melhorando a organização interna.',
      'A fonte modular dispensa conexão com a tomada elétrica.',
      'A fonte modular sempre fornece o dobro da potência nominal.',
      'A fonte não modular não possui conector ATX de 24 pinos.',
    ],
    correta: 0,
    explicacao:
      'Fontes modulares reduzem o excesso de cabos ociosos dentro do gabinete, facilitando o cable management e desobstruindo o fluxo de ar.',
  },
  {
    id: 'f01_q30',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual benefício prático o circuito de PFC Ativo (Correção do Fator de Potência) traz para uma fonte de alimentação moderna?',
    alternativas: [
      'Transforma a fonte em um nobreak com bateria de 4 horas.',
      'Melhora o aproveitamento da energia elétrica da rede, reduz distorções harmônicas e geralmente permite operação automática em ampla faixa de tensão (full range, 100V–240V).',
      'Elimina a necessidade de ventoinha na placa de vídeo.',
      'Aumenta a capacidade de armazenamento do SSD.',
    ],
    correta: 1,
    explicacao:
      'O PFC Ativo aproxima o fator de potência de 1, reduzindo perdas na rede elétrica e dispensando a antiga chave seletora manual de 115V/230V.',
  },
  {
    id: 'f01_q31',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em uma placa-mãe com quatro slots de memória RAM, por que o manual recomenda instalar dois pentes em slots alternados (como A2 e B2)?',
    alternativas: [
      'Apenas por estética, sem qualquer impacto no desempenho.',
      'Para impedir que a CPU acesse o segundo pente de memória.',
      'Para ativar o modo Dual Channel, dobrando a largura de banda de comunicação entre a memória RAM e o controlador de memória da CPU.',
      'Para evitar que a placa-mãe reconheça o SSD M.2.',
    ],
    correta: 2,
    explicacao:
      'Distribuir os dois módulos em canais distintos (Canal A e Canal B) habilita o Dual Channel, permitindo transferências simultâneas em paralelo.',
  },
  {
    id: 'f01_q32',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Por que não é possível encaixar um módulo de memória DDR4 em um slot projetado para DDR5?',
    alternativas: [
      'Porque a DDR5 é feita de plástico transparente sem contatos metálicos.',
      'Porque os módulos DDR4 são circulares.',
      'Porque o slot DDR5 fica localizado dentro da fonte de alimentação.',
      'Porque, além das diferenças elétricas e de protocolo, o entalhe (chanfro) físico nos contatos fica em posição diferente para impedir encaixe incompatível.',
    ],
    correta: 3,
    explicacao:
      'Cada geração DDR possui um chanfro posicionado em local distinto justamente como trava mecânica (poka-yoke) para evitar danos por instalação incorreta.',
  },
  {
    id: 'f01_q33',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'O que é o processo chamado POST (Power-On Self-Test) que ocorre segundos após pressionar o botão de ligar do computador?',
    alternativas: [
      'Uma rotina de autodiagnóstico do BIOS/UEFI que verifica se componentes vitais como CPU, RAM e vídeo estão presentes e respondendo corretamente.',
      'A instalação automática de atualizações do sistema operacional.',
      'O processo de limpeza de poeira das ventoinhas por rotação reversa.',
      'A formatação completa do disco rígido a cada inicialização.',
    ],
    correta: 0,
    explicacao:
      'Se algum componente essencial falhar durante o POST, o computador interrompe o boot e sinaliza o erro por meio de LEDs de diagnóstico, código hexadecimal ou bipes.',
  },
  {
    id: 'f01_q34',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Quando uma placa-mãe moderna acende e mantém fixo o LED de diagnóstico marcado como "DRAM" e não exibe imagem, o que isso geralmente indica?',
    alternativas: [
      'Que o cabo de rede Ethernet está desconectado.',
      'Que houve falha na detecção ou inicialização da memória RAM durante o POST, exigindo verificar encaixe, slots ou compatibilidade dos módulos.',
      'Que o sistema operacional foi atualizado com sucesso.',
      'Que a bateria do mouse sem fio acabou.',
    ],
    correta: 1,
    explicacao:
      'Os LEDs de diagnóstico (CPU, DRAM, VGA, BOOT) apontam exatamente em qual etapa do POST a placa-mãe encontrou obstáculo.',
  },
  {
    id: 'f01_q35',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Por que muitas placas de vídeo dedicadas de médio e alto desempenho exigem cabos PCIe de 6+2 pinos (ou conector 12VHPWR/12V-2x6) vindos da fonte?',
    alternativas: [
      'Para enviar sinal de áudio para os alto-falantes do gabinete.',
      'Porque o slot PCIe x16 não transmite dados, apenas segura a placa.',
      'Porque o slot PCIe x16 fornece no máximo 75W, sendo necessária alimentação auxiliar direta da fonte para GPUs que consomem mais energia.',
      'Para carregar a bateria CMOS durante jogos.',
    ],
    correta: 2,
    explicacao:
      'A especificação do slot PCIe x16 limita o fornecimento elétrico a 75W; placas mais potentes recebem a energia adicional pelos conectores dedicados da PSU.',
  },
  {
    id: 'f01_q36',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual cuidado básico protege os componentes eletrônicos contra descarga eletrostática (ESD) durante a montagem de um PC?',
    alternativas: [
      'Montar o computador sobre um tapete felpudo usando meias de lã.',
      'Segurar a placa-mãe diretamente pelos pinos do soquete da CPU.',
      'Lavar a memória RAM com água corrente antes de encaixar.',
      'Descarregar a estática tocando em uma superfície metálica aterrada (ou usar pulseira antiestática) e segurar as placas sempre pelas bordas.',
    ],
    correta: 3,
    explicacao:
      'Pequenas descargas eletrostáticas imperceptíveis ao toque humano podem danificar transistores microscópicos na RAM, placa-mãe ou CPU.',
  },
  {
    id: 'f01_q37',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a vantagem de uma ventoinha de gabinete ou cooler com conector de 4 pinos (PWM) sobre uma de 3 pinos (DC)?',
    alternativas: [
      'O quarto pino recebe um sinal PWM que permite controlar a velocidade de rotação com muito mais precisão e em faixas mais baixas de RPM sem reduzir a tensão de alimentação.',
      'A ventoinha de 4 pinos gira no sentido inverso automaticamente.',
      'O conector de 3 pinos não possui sensor de rotação (tacômetro).',
      'A ventoinha de 4 pinos dispensa energia elétrica da placa-mãe.',
    ],
    correta: 0,
    explicacao:
      'No controle PWM (Pulse Width Modulation), a ventoinha recebe +12V constantes e varia sua rotação conforme a largura dos pulsos enviados pelo 4º pino.',
  },
  {
    id: 'f01_q38',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Por que o cabo da ventoinha do cooler do processador deve ser conectado especificamente ao conector marcado como CPU_FAN na placa-mãe?',
    alternativas: [
      'Porque os outros conectores não fornecem energia elétrica.',
      'Para que a placa-mãe ajuste a rotação conforme a temperatura da CPU e emita alertas (ou impeça superaquecimento) caso a ventoinha pare de girar.',
      'Para habilitar o sinal Wi-Fi da placa-mãe.',
      'Porque o conector CPU_FAN transfere dados de vídeo para o monitor.',
    ],
    correta: 1,
    explicacao:
      'O header CPU_FAN é monitorado pelo firmware no boot; se nenhuma rotação for detectada, o BIOS/UEFI avisa o usuário sobre possível falha no resfriamento do processador.',
  },
  {
    id: 'f01_q39',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Como funcionam os tubos metálicos selados (heatpipes) presentes em air coolers modernos do tipo torre?',
    alternativas: [
      'São apenas hastes decorativas de plástico cromado.',
      'Conduzem energia elétrica da placa-mãe até as aletas de alumínio.',
      'Contêm um fluido em baixa pressão que evapora na base quente junto à CPU, sobe até as aletas frias, condensa liberando calor e retorna por capilaridade.',
      'Sugam poeira de dentro do soquete do processador.',
    ],
    correta: 2,
    explicacao:
      'O ciclo contínuo de evaporação e condensação dentro dos heatpipes de cobre transfere calor muito mais rápido do que um bloco metálico maciço.',
  },
  {
    id: 'f01_q40',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que significa a especificação de formato "2280" na descrição de um SSD M.2?',
    alternativas: [
      'Que o SSD tem velocidade fixa de 2.280 MB/s.',
      'Que a capacidade total de armazenamento é de 2.280 GB.',
      'Que o SSD consome 22,80 Watts em repouso.',
      'Que o módulo mede 22 mm de largura por 80 mm de comprimento.',
    ],
    correta: 3,
    explicacao:
      'Nos códigos M.2 (como 2230, 2242, 2260 e 2280), os dois primeiros dígitos indicam a largura em milímetros e os dois últimos o comprimento.',
  },
  {
    id: 'f01_q41',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Em um PC com placa de vídeo dedicada instalada, o que acontece se o usuário conectar o cabo do monitor na saída HDMI da placa-mãe em vez da saída da GPU?',
    alternativas: [
      'O sistema usará o vídeo integrado da CPU (perdendo o desempenho da GPU dedicada) ou simplesmente não exibirá imagem caso o processador não possua gráfico integrado.',
      'O desempenho da placa de vídeo dedicada será dobrado automaticamente.',
      'A memória RAM será convertida em armazenamento SSD.',
      'A fonte de alimentação entrará em curto-circuito imediatamente.',
    ],
    correta: 0,
    explicacao:
      'As saídas de vídeo da placa-mãe respondem apenas ao vídeo integrado do processador; para usar a GPU dedicada, o monitor deve ser plugado diretamente nela.',
  },
  {
    id: 'f01_q42',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é a função da memória VRAM (como GDDR6 ou GDDR6X) presente nas placas de vídeo dedicadas?',
    alternativas: [
      'Guardar permanentemente documentos de texto e fotos pessoais.',
      'Armazenar temporariamente texturas, geometrias, shaders e quadros renderizados com altíssima largura de banda para acesso imediato da GPU.',
      'Substituir o BIOS da placa-mãe durante a inicialização.',
      'Controlar a velocidade das portas USB traseiras.',
    ],
    correta: 1,
    explicacao:
      'A VRAM é uma memória volátil otimizada para altíssima vazão de dados, evitando que a GPU fique ociosa esperando texturas e quadros.',
  },
  {
    id: 'f01_q43',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que placas-mãe intermediárias e avançadas trazem blocos metálicos (dissipadores) instalados sobre o VRM e o chipset?',
    alternativas: [
      'Apenas para aumentar o peso do gabinete.',
      'Para bloquear o sinal de redes Wi-Fi vizinhas.',
      'Para absorver e dissipar o calor gerado pelos transistores MOSFET e pelo chipset, mantendo estabilidade elétrica sob carga prolongada.',
      'Para armazenar energia extra como se fossem baterias.',
    ],
    correta: 2,
    explicacao:
      'VRMs superaquecidos podem acionar proteção térmica e reduzir o desempenho do processador (VRM throttling); dissipadores com thermal pads evitam esse problema.',
  },
  {
    id: 'f01_q44',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que significa configurar um gabinete com "pressão positiva" de fluxo de ar?',
    alternativas: [
      'Colocar o gabinete dentro de uma câmara selada sem ventilação.',
      'Instalar mais ventoinhas de exaustão do que de entrada.',
      'Usar apenas resfriamento passivo sem nenhuma ventoinha.',
      'Ter um volume ligeiramente maior de ar entrando (preferencialmente por filtros) do que saindo, reduzindo a sucção de poeira por frestas não filtradas.',
    ],
    correta: 3,
    explicacao:
      'Na pressão positiva, o ar entra controlado pelas entradas com filtro e o excedente escapa suavemente pelas aberturas, diminuindo o acúmulo interno de poeira.',
  },
  {
    id: 'f01_q45',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é a principal melhoria prática das portas USB 3.0 / 3.2 em relação às portas USB 2.0 tradicionais no painel da placa-mãe?',
    alternativas: [
      'Taxas de transferência de dados muito maiores (a partir de 5 Gbps contra 480 Mbps do USB 2.0) e maior capacidade de fornecimento de corrente elétrica.',
      'Incompatibilidade total com teclados e mouses antigos.',
      'Capacidade de alimentar diretamente a placa-mãe sem fonte.',
      'Transmissão exclusiva de sinais analógicos de rádio.',
    ],
    correta: 0,
    explicacao:
      'O padrão USB 3.x adiciona pinos extras para comunicação full-duplex em alta velocidade, mantendo retrocompatibilidade física com conectores USB 2.0 Tipo A.',
  },
  {
    id: 'f01_q46',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é o papel do codec de áudio integrado à placa-mãe (ligado às saídas P2 traseiras e ao conector HD_AUDIO frontal)?',
    alternativas: [
      'Aumentar a taxa de quadros em jogos 3D.',
      'Converter sinais digitais de áudio em sinais analógicos para fones/caixas de som (DAC) e converter sinais do microfone em dados digitais (ADC).',
      'Controlar a rotação das ventoinhas do radiador.',
      'Gerenciar a comunicação com discos NVMe.',
    ],
    correta: 1,
    explicacao:
      'O chip de áudio (codec) realiza a conversão digital-analógica para reprodução sonora e analógico-digital para captação de voz.',
  },
  {
    id: 'f01_q47',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Para qual finalidade serve a porta RJ-45 localizada no painel traseiro da placa-mãe?',
    alternativas: [
      'Conectar a fonte de alimentação secundária.',
      'Encaixar módulos externos de memória RAM.',
      'Conectar o computador a uma rede local ou à internet via cabo Ethernet, oferecendo conexão estável e de baixa latência.',
      'Ligar o monitor principal em resolução 8K.',
    ],
    correta: 2,
    explicacao:
      'A interface RJ-45 conecta-se ao controlador de rede (NIC) da placa-mãe, entregando velocidades como 1 Gbps ou 2,5 Gbps com menos interferência que o Wi-Fi.',
  },
  {
    id: 'f01_q48',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'O que ocorre se um montador esquecer de remover a película plástica protetora da base de um cooler novo antes de instalá-lo sobre o processador?',
    alternativas: [
      'O plástico melhora o isolamento elétrico e reduz a temperatura em 10 °C.',
      'Nada muda, pois o plástico derrete e vira pasta térmica.',
      'A placa-mãe aumenta automaticamente a velocidade da RAM para compensar.',
      'A película bloqueia a condução térmica entre a CPU e o dissipador, causando superaquecimento rápido e queda severa de desempenho ou desligamento.',
    ],
    correta: 3,
    explicacao:
      'O plástico é um péssimo condutor de calor; deixá-lo entre o IHS da CPU e a base metálica do cooler impede a dissipação térmica adequada.',
  },
  {
    id: 'f01_q49',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é a função das travas plásticas articuladas presentes nas extremidades dos slots DIMM e no final do slot PCIe x16?',
    alternativas: [
      'Garantir que o módulo de RAM ou a placa de vídeo fique firmemente fixado e alinhado aos contatos elétricos, evitando mau contato por vibração ou peso.',
      'Cortar a energia elétrica quando o PC entra em modo de suspensão.',
      'Medir a temperatura interna do silício.',
      'Servir como dissipadores de calor para o SSD.',
    ],
    correta: 0,
    explicacao:
      'O clique da trava confirma o encaixe completo do componente; ao remover uma placa de vídeo, é indispensável destravar a presilha antes de puxá-la.',
  },
  {
    id: 'f01_q50',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em relação às interfaces digitais de vídeo HDMI e DisplayPort presentes nas placas de vídeo modernas, qual afirmação é correta?',
    alternativas: [
      'Apenas o HDMI transmite áudio; o DisplayPort transmite somente imagem em preto e branco.',
      'Ambas transmitem vídeo e áudio digitais em alta definição, sendo o DisplayPort amplamente adotado em monitores de PC por suportar altas taxas de atualização e recursos como encadeamento (MST).',
      'O DisplayPort funciona exclusivamente em televisores de tubo antigos.',
      'O HDMI é um padrão analógico que substituiu o VGA sem melhorias de resolução.',
    ],
    correta: 1,
    explicacao:
      'Tanto HDMI quanto DisplayPort são padrões digitais de áudio e vídeo; no ecossistema de monitores de PC, o DisplayPort se destaca em altas frequências e sincronização adaptativa.',
  },
  {
    id: 'f01_q51',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que um kit de memória RAM anunciado como 3200 MHz ou 6000 MHz frequentemente inicia em uma frequência menor (padrão JEDEC) até que o usuário ative o perfil XMP ou EXPO na UEFI?',
    alternativas: [
      'Porque a memória está com defeito de fábrica.',
      'Porque o sistema operacional bloqueia metade dos pentes instalados.',
      'Porque a placa-mãe carrega inicialmente uma frequência conservadora universal para garantir boot seguro; ativar XMP/EXPO aplica a frequência e as latências testadas pelo fabricante.',
      'Porque a fonte de alimentação limita a frequência da RAM abaixo de 1000 MHz.',
    ],
    correta: 2,
    explicacao:
      'Os perfis XMP (Intel) e EXPO (AMD) gravados no chip SPD do módulo informam à UEFI os parâmetros ideais de clock, latência e tensão da memória.',
  },
  {
    id: 'f01_q52',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Por que a maioria dos gabinetes modernos posiciona a fonte de alimentação (PSU) na parte inferior com uma grade ventilada voltada para baixo?',
    alternativas: [
      'Para que a fonte receba o ar mais quente liberado pela placa de vídeo.',
      'Apenas para esconder o cabo de energia da tomada.',
      'Porque fontes modernas não podem ficar na horizontal.',
      'Para permitir que a fonte puxe ar frio externo diretamente de fora do gabinete em um circuito térmico independente, aumentando sua vida útil e reduzindo ruído.',
    ],
    correta: 3,
    explicacao:
      'Isolar o fluxo de ar da PSU impede que ela aspire o ar já aquecido pela CPU e pela GPU, mantendo seus componentes internos mais frios.',
  },
  {
    id: 'f01_q53',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é o papel prático dos filtros de poeira removíveis nas entradas de ar do gabinete?',
    alternativas: [
      'Reter partículas suspensas antes que se acumulem nas aletas dos dissipadores e ventoinhas, preservando a eficiência térmica ao longo do tempo.',
      'Aumentar a velocidade da conexão Wi-Fi.',
      'Impedir que o ar frio entre no gabinete.',
      'Substituir a pasta térmica do processador.',
    ],
    correta: 0,
    explicacao:
      'O acúmulo de poeira age como isolante térmico nos dissipadores; filtros laváveis ou magnéticos facilitam a manutenção preventiva do computador.',
  },
  {
    id: 'f01_q54',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Para que serve o procedimento de "Clear CMOS" (por meio de jumper, botão dedicado ou remoção temporária da bateria) na placa-mãe?',
    alternativas: [
      'Apagar todos os arquivos pessoais armazenados no SSD.',
      'Restaurar as configurações do BIOS/UEFI para os padrões seguros de fábrica quando algum ajuste incorreto impede o computador de inicializar.',
      'Atualizar o sistema operacional para uma versão mais recente.',
      'Aumentar permanentemente a quantidade de memória RAM física.',
    ],
    correta: 1,
    explicacao:
      'Se um overclock ou perfil de memória instável impedir o POST, o Clear CMOS limpa os parâmetros salvos e devolve a placa-mãe ao estado padrão de boot.',
  },
  {
    id: 'f01_q55',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Antes de comprar um gabinete, por que é fundamental conferir nas especificações técnicas a "altura máxima do cooler de CPU" e o "comprimento máximo da GPU"?',
    alternativas: [
      'Para saber quantas portas USB a placa-mãe terá.',
      'Para definir qual sistema operacional será compatível.',
      'Para assegurar compatibilidade física, garantindo que o air cooler permita fechar a tampa lateral e que a placa de vídeo caiba sem colidir com o painel frontal ou radiador.',
      'Para calcular a voltagem correta da bateria CMOS.',
    ],
    correta: 2,
    explicacao:
      'Coolers torre altos e GPUs com três ventoinhas podem exceder as folgas internas de gabinetes compactos, impedindo a montagem adequada.',
  },
];
