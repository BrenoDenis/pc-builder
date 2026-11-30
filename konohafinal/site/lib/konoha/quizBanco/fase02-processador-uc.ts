import type { PerguntaBancoQuiz } from './tiposQuiz';

export const PERGUNTAS_FASE_02: readonly PerguntaBancoQuiz[] = [
  // =========================================================================
  // FASE 02 — ATIVAS (f02_q01 .. f02_q20)
  // =========================================================================
  {
    id: 'f02_q01',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Dentro da Unidade Central de Processamento (CPU), qual é a responsabilidade específica da Unidade de Controle (UC)?',
    alternativas: [
      'Armazenar permanentemente os arquivos do usuário em blocos magnéticos.',
      'Buscar instruções na memória, decodificá-las e emitir sinais de controle para coordenar a ULA, os registradores e os barramentos.',
      'Realizar exclusivamente operações de soma e subtração em ponto flutuante.',
      'Renderizar texturas tridimensionais para exibição direta no monitor.',
    ],
    correta: 1,
    explicacao:
      'A Unidade de Controle funciona como o "maestro" do processador: ela interpreta o código da instrução (opcode) e gera os sinais de controle que ditam o que cada parte da CPU deve fazer em cada pulso de clock.',
  },
  {
    id: 'f02_q02',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'O que representa o sinal de Clock (frequência medida em GHz) em um processador moderno?',
    alternativas: [
      'A quantidade máxima de memória RAM que o processador consegue endereçar.',
      'A temperatura limite que o silício suporta antes de desligar.',
      'Um pulso periódico sincronizador que determina o ritmo em que as etapas das instruções são executadas nos circuitos internos.',
      'A velocidade da conexão de internet recebida pela placa de rede.',
    ],
    correta: 2,
    explicacao:
      'O clock é gerado por um oscilador e serve como metrônomo digital para sincronizar a transição de estados nos transistores e registradores da CPU (1 GHz equivale a 1 bilhão de ciclos por segundo).',
  },
  {
    id: 'f02_q03',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Quando dizemos que um processador possui múltiplos núcleos (ex.: 6 Cores / 12 Threads), o que isso significa na arquitetura?',
    alternativas: [
      'Que ele possui 6 fontes de alimentação independentes dentro do gabinete.',
      'Que ele só funciona se houver 6 pentes de memória RAM instalados.',
      'Que a frequência básica é multiplicada por 6 automaticamente.',
      'Que o chip integra múltiplas unidades de processamento independentes capazes de executar instruções simultaneamente (paralelismo).',
    ],
    correta: 3,
    explicacao:
      'Um processador multicore contém vários núcleos de execução no mesmo encapsulamento, permitindo processar diversas tarefas ou threads em paralelo real.',
  },
  {
    id: 'f02_q04',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'O que significa a métrica IPC (Instruções Por Ciclo) ao comparar dois processadores de gerações diferentes?',
    alternativas: [
      'A quantidade média de instruções que um núcleo consegue concluir em cada pulso de clock, explicando por que CPUs mais novas vencem mesmo no mesmo GHz.',
      'O número máximo de dispositivos USB suportados pelo gabinete.',
      'A capacidade total de armazenamento do SSD NVMe instalado.',
      'A potência elétrica em Watts entregue pela fonte de alimentação.',
    ],
    correta: 0,
    explicacao:
      'Desempenho de CPU depende tanto da frequência (clock) quanto do IPC. Melhorias de microarquitetura aumentam quantas instruções são concluídas por ciclo.',
  },
  {
    id: 'f02_q05',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a função do recurso SMT (Simultaneous Multithreading, como Hyper-Threading) em um núcleo físico de CPU?',
    alternativas: [
      'Duplicar fisicamente o tamanho da placa-mãe.',
      'Permitir que um único núcleo físico gerencie dois fluxos lógicos de execução (threads), aproveitando unidades de execução que ficariam ociosas.',
      'Desligar a memória Cache L1 para economizar energia.',
      'Converter um processador x86 em uma placa de vídeo dedicada.',
    ],
    correta: 1,
    explicacao:
      'Com SMT, o núcleo mantém dois conjuntos de registradores arquiteturais, alimentando melhor o pipeline quando uma thread espera por dados da memória.',
  },
  {
    id: 'f02_q06',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'O que acontece durante a etapa de decodificação de instruções realizada pela Unidade de Controle?',
    alternativas: [
      'O computador converte arquivos de áudio MP3 em texto.',
      'A memória RAM apaga todos os programas abertos.',
      'O decodificador analisa os bits da instrução buscada (como o opcode) para identificar qual operação deve ser executada e quais operandos serão usados.',
      'A fonte de alimentação reduz a tensão da tomada residencial.',
    ],
    correta: 2,
    explicacao:
      'Decodificar significa traduzir o padrão binário da instrução em comandos elétricos específicos que acionam a ULA, registradores ou acessos à memória.',
  },
  {
    id: 'f02_q07',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual é o papel dos sinais de controle (control signals) gerados pela Unidade de Controle?',
    alternativas: [
      'Iluminar os LEDs RGB das ventoinhas do gabinete.',
      'Aumentar a capacidade física do SSD conectado à placa-mãe.',
      'Substituir a pasta térmica sob o dissipador.',
      'Ativar e sincronizar seletivamente registradores, multiplexadores, a ULA e operações de leitura/escrita na memória no instante exato.',
    ],
    correta: 3,
    explicacao:
      'Os sinais de controle funcionam como chaves elétricas coordenadas que abrem e fecham caminhos de dados dentro da CPU e nos barramentos.',
  },
  {
    id: 'f02_q08',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual é a diferença entre o "Clock Base" e o "Clock Boost" divulgados nas especificações de um processador?',
    alternativas: [
      'O Clock Base é a frequência padrão garantida sob carga sustentada dentro do TDP; o Clock Boost é a frequência máxima alcançada dinamicamente quando há margem térmica e elétrica.',
      'O Clock Base só funciona sem memória RAM e o Clock Boost só funciona com água gelada.',
      'O Clock Boost é sempre menor que o Clock Base para economizar energia.',
      'Não existe diferença técnica; ambos representam a velocidade da placa de rede.',
    ],
    correta: 0,
    explicacao:
      'Processadores modernos ajustam sua frequência em tempo real, subindo até o clock boost em picos de demanda desde que temperatura e potência permitam.',
  },
  {
    id: 'f02_q09',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'O que indica o valor de TDP (Thermal Design Power), expresso em Watts (ex.: 65W ou 125W), na ficha técnica de uma CPU?',
    alternativas: [
      'A velocidade máxima de transferência de arquivos no SSD.',
      'A referência média de calor que o sistema de refrigeração precisa dissipar sob carga nominal, servindo de guia para dimensionar o cooler.',
      'A quantidade de núcleos físicos dentro do processador.',
      'O limite máximo de memória RAM suportado pela placa-mãe.',
    ],
    correta: 1,
    explicacao:
      'O TDP orienta o projeto térmico do cooler e do gabinete; em picos de boost prolongado, o consumo real pode até ultrapassar temporariamente o TDP nominal.',
  },
  {
    id: 'f02_q10',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'O que é o fenômeno conhecido como Thermal Throttling (estrangulamento térmico) em um processador?',
    alternativas: [
      'Um aumento automático de velocidade quando o cooler é desligado.',
      'A queima imediata da placa-mãe ao abrir o navegador.',
      'Um mecanismo de autoproteção em que a CPU reduz automaticamente sua frequência e tensão para baixar a temperatura quando atinge o limite térmico seguro.',
      'A sincronização da taxa de quadros entre monitor e placa de vídeo.',
    ],
    correta: 2,
    explicacao:
      'O thermal throttling protege o silício contra danos permanentes, mas provoca queda perceptível de desempenho até que o resfriamento volte a ser adequado.',
  },
  {
    id: 'f02_q11',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual diferença conceitual distingue classicamente as arquiteturas CISC (como x86) e RISC (como ARM e RISC-V)?',
    alternativas: [
      'CISC não usa eletricidade, enquanto RISC usa apenas tubos de vácuo.',
      'RISC executa apenas textos, enquanto CISC executa apenas vídeos.',
      'CISC é exclusiva de celulares e RISC só existe em supercomputadores antigos.',
      'CISC adota instruções complexas de tamanho variável capazes de múltiplas ações; RISC prioriza um conjunto enxuto de instruções simples e uniformes para facilitar execução rápida e eficiente.',
    ],
    correta: 3,
    explicacao:
      'Embora CPUs x86 modernas decodifiquem instruções CISC em micro-operações internas parecidas com RISC, a filosofia original da ISA permanece distinta entre os dois modelos.',
  },
  {
    id: 'f02_q12',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença fundamental entre uma Unidade de Controle cablada (hardwired) e uma Unidade de Controle microprogramada?',
    alternativas: [
      'A cablada gera sinais diretamente por circuitos lógicos fixos (mais rápida, menos flexível); a microprogramada lê sequências de microinstruções de uma memória interna de controle (mais flexível para instruções complexas).',
      'A cablada usa cabos externos ligados à tomada e a microprogramada funciona via Wi-Fi.',
      'A microprogramada não precisa de sinal de clock para operar.',
      'A cablada só existe em memória RAM e nunca dentro da CPU.',
    ],
    correta: 0,
    explicacao:
      'Arquiteturas RISC simples favorecem controle hardwired pela alta velocidade, enquanto arquiteturas complexas combinam lógica cablada para instruções comuns com microcódigo para instruções complexas.',
  },
  {
    id: 'f02_q13',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual foi o principal ganho prático trazido pela arquitetura x86-64 (64 bits) em relação à antiga arquitetura x86 de 32 bits?',
    alternativas: [
      'Eliminar completamente a necessidade de cooler na CPU.',
      'Expandir drasticamente o espaço de endereçamento de memória (superando o limite de 4 GB dos 32 bits) e oferecer registradores mais largos e numerosos.',
      'Permitir que o PC funcione sem placa-mãe.',
      'Reduzir a frequência de clock para no máximo 64 MHz.',
    ],
    correta: 1,
    explicacao:
      'Um endereço de 32 bits endereça no máximo 2³² bytes (4 GB); com 64 bits e mais registradores de propósito geral, sistemas modernos gerenciam dezenas ou terabytes de RAM com eficiência.',
  },
  {
    id: 'f02_q14',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Por que processadores baseados na arquitetura ARM dominam smartphones, tablets e ganham espaço em notebooks ultraleves?',
    alternativas: [
      'Porque consomem mais de 300 Watts por núcleo.',
      'Porque não precisam de sistema operacional para funcionar.',
      'Porque sua filosofia RISC otimizada oferece excelente eficiência energética (desempenho por Watt), prolongando a autonomia da bateria e gerando menos calor.',
      'Porque utilizam exclusivamente discos rígidos mecânicos.',
    ],
    correta: 2,
    explicacao:
      'A simplicidade de decodificação e o foco em baixo consumo tornaram a arquitetura ARM ideal para dispositivos móveis e sistemas altamente eficientes.',
  },
  {
    id: 'f02_q15',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Na indústria de semicondutores, o que representa a evolução da litografia (como passar de 14 nm para 5 nm ou 3 nm) na fabricação de processadores?',
    alternativas: [
      'O comprimento físico do cabo de força da fonte.',
      'A distância máxima entre o computador e o roteador Wi-Fi.',
      'O peso total do dissipador de alumínio instalado sobre a CPU.',
      'Um processo de fabricação mais avançado que permite integrar transistores menores e mais densos no silício, melhorando desempenho e eficiência energética.',
    ],
    correta: 3,
    explicacao:
      'Embora o número em nanômetros hoje seja um nome comercial de nó litográfico, nós menores indicam maior densidade de transistores, menor capacitância e menor gasto energético por chaveamento.',
  },
  {
    id: 'f02_q16',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Como atuam tecnologias automáticas como Intel Turbo Boost e AMD Precision Boost durante o uso cotidiano do computador?',
    alternativas: [
      'Monitoram em tempo real temperatura, corrente elétrica e número de núcleos ativos para elevar o clock acima da frequência base sempre que houver folga segura.',
      'Desligam metade da memória RAM para acelerar o SSD.',
      'Forçam a ventoinha da fonte a parar de girar.',
      'Convertem automaticamente programas de 32 bits em gráficos 3D.',
    ],
    correta: 0,
    explicacao:
      'Esses algoritmos internos aproveitam a margem térmica e elétrica disponível para entregar mais desempenho instantâneo em tarefas exigentes sem exigir configuração manual.',
  },
  {
    id: 'f02_q17',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a principal ideia por trás da arquitetura de "chiplets" (em vez de um único die monolítico gigante) adotada em diversos processadores modernos?',
    alternativas: [
      'Remover todos os núcleos de processamento e deixar apenas memória cache.',
      'Dividir o processador em múltiplas pastilhas menores especializadas (como blocos de núcleos e um chip de E/S) interconectadas no mesmo encapsulamento, reduzindo custos e aumentando o rendimento de fabricação.',
      'Soldar a placa de vídeo diretamente no gabinete.',
      'Substituir o silício por placas de madeira isolante.',
    ],
    correta: 1,
    explicacao:
      'Dies menores sofrem menos perdas por defeitos no wafer de silício e permitem combinar nós litográficos diferentes (por exemplo, nó mais avançado nos núcleos e mais econômico no I/O).',
  },
  {
    id: 'f02_q18',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual registrador interno armazena temporariamente a instrução recém-buscada da memória para que a Unidade de Controle possa decodificá-la?',
    alternativas: [
      'Registrador de vídeo (Framebuffer)',
      'Ponte Sul (Southbridge)',
      'Registrador de Instrução (IR — Instruction Register)',
      'Controlador SATA',
    ],
    correta: 2,
    explicacao:
      'Após a busca na memória, a palavra de instrução é carregada no IR, cuja saída alimenta diretamente o circuito decodificador da Unidade de Controle.',
  },
  {
    id: 'f02_q19',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual é a função do Contador de Programa (PC — Program Counter) coordenado pela Unidade de Controle?',
    alternativas: [
      'Contar quantas horas o computador ficou ligado desde a compra.',
      'Medir a temperatura em graus Celsius da pasta térmica.',
      'Armazenar o resultado final de todas as multiplicações.',
      'Guardar o endereço de memória da próxima instrução a ser buscada pela CPU.',
    ],
    correta: 3,
    explicacao:
      'A cada ciclo de busca, a UC lê o endereço apontado pelo PC e normalmente o incrementa para a instrução seguinte, exceto quando ocorre um salto ou desvio.',
  },
  {
    id: 'f02_q20',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual sequência representa corretamente as três etapas fundamentais do ciclo básico de instrução gerenciado pela CPU?',
    alternativas: [
      'Busca (Fetch) → Decodificação (Decode) → Execução (Execute)',
      'Formatação → Impressão → Desligamento',
      'Renderização → Compressão → Gravação em DVD',
      'Execução → Desligamento → Busca',
    ],
    correta: 0,
    explicacao:
      'No ciclo clássico de von Neumann, a CPU busca a instrução na memória, a UC decodifica o que ela pede e as unidades funcionais executam a operação.',
  },

  // =========================================================================
  // FASE 02 — RESERVADAS (f02_q21 .. f02_q55)
  // =========================================================================
  {
    id: 'f02_q21',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Dentro de uma instrução em linguagem de máquina lida pela Unidade de Controle, o que identifica o campo chamado "opcode"?',
    alternativas: [
      'A marca do fabricante da placa-mãe.',
      'O código binário que especifica exatamente qual operação a CPU deve executar (como somar, mover dados ou saltar).',
      'A senha de acesso do usuário no sistema operacional.',
      'A velocidade de rotação do cooler em RPM.',
    ],
    correta: 1,
    explicacao:
      'O opcode (operation code) é a parte central interpretada pelo decodificador da UC para determinar quais sinais de controle serão ativados.',
  },
  {
    id: 'f02_q22',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Por que um processador moderno operando a 3,6 GHz frequentemente supera com folga um processador de 10 anos atrás operando a 4,5 GHz?',
    alternativas: [
      'Porque o GHz deixou de existir em computadores novos.',
      'Porque processadores antigos não possuem Unidade de Controle.',
      'Porque o processador moderno tem IPC muito superior, caches mais rápidos, melhor previsão de desvios e executa mais trabalho útil por ciclo de clock.',
      'Porque o processador moderno ignora as instruções do programa.',
    ],
    correta: 2,
    explicacao:
      'Comparar apenas GHz entre arquiteturas diferentes é um erro conhecido como "mito do megahertz"; o desempenho real resulta da combinação de clock, IPC e subsistema de memória.',
  },
  {
    id: 'f02_q23',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em processadores x86 modernos, qual é a função de traduzir instruções CISC complexas em micro-operações (µops) durante a decodificação?',
    alternativas: [
      'Reduzir a compatibilidade com softwares antigos.',
      'Aumentar o tamanho dos arquivos gravados no SSD.',
      'Desativar os núcleos extras do processador.',
      'Permitir que o núcleo execute internamente operações simples, padronizadas e altamente paralelizáveis, combinando compatibilidade x86 com eficiência interna tipo RISC.',
    ],
    correta: 3,
    explicacao:
      'O front-end da CPU quebra instruções complexas em µops simples que passam com facilidade por pipelines profundos e execução fora de ordem.',
  },
  {
    id: 'f02_q24',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em uma Unidade de Controle microprogramada, o que fica armazenado na memória de controle (Control Store)?',
    alternativas: [
      'Os microprogramas compostos por microinstruções que geram passo a passo os sinais de controle para executar instruções complexas da ISA.',
      'As fotos e vídeos pessoais do usuário.',
      'Os drivers da impressora e do mouse sem fio.',
      'O código-fonte do navegador de internet.',
    ],
    correta: 0,
    explicacao:
      'Cada instrução complexa aponta para uma pequena rotina interna na memória de controle, onde cada microinstrução define diretamente os bits dos sinais de controle.',
  },
  {
    id: 'f02_q25',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que fabricantes de processadores distribuem periodicamente atualizações de microcódigo via BIOS/UEFI ou sistema operacional?',
    alternativas: [
      'Para trocar fisicamente os pinos do soquete da CPU.',
      'Para corrigir bugs sutis de comportamento, ajustar tabelas de tensão/frequência e mitigar vulnerabilidades de segurança em nível de hardware sem precisar substituir o chip.',
      'Para dobrar a quantidade de memória RAM instalada na placa-mãe.',
      'Para converter uma CPU de 4 núcleos em uma GPU dedicada.',
    ],
    correta: 1,
    explicacao:
      'O microcódigo carregável permite corrigir erratas (falhas descobertas após a fabricação) na lógica de controle e execução do processador.',
  },
  {
    id: 'f02_q26',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o objetivo de uma arquitetura híbrida de CPU que combina núcleos de desempenho (P-Cores) e núcleos de eficiência (E-Cores) no mesmo chip?',
    alternativas: [
      'Fazer com que metade dos núcleos nunca seja utilizada.',
      'Impedir que o computador execute jogos modernos.',
      'Direcionar tarefas pesadas e sensíveis à latência aos P-Cores, enquanto tarefas em segundo plano e cargas paralelas leves rodam nos E-Cores economizando energia e área de silício.',
      'Substituir a placa-mãe por dois processadores separados.',
    ],
    correta: 2,
    explicacao:
      'O escalonador do sistema operacional em conjunto com o hardware aloca cada thread ao tipo de núcleo mais adequado, otimizando desempenho multi-thread e eficiência energética.',
  },
  {
    id: 'f02_q27',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'De acordo com a Lei de Amdahl, por que dobrar a quantidade de núcleos de uma CPU nem sempre dobra a velocidade de um programa?',
    alternativas: [
      'Porque metade dos núcleos fica bloqueada por padrão pela fonte.',
      'Porque a memória RAM só conversa com um núcleo por dia.',
      'Porque a Unidade de Controle não consegue trabalhar com mais de dois núcleos.',
      'Porque o ganho máximo de paralelização é limitado pela fração sequencial do código que não pode ser dividida entre vários núcleos.',
    ],
    correta: 3,
    explicacao:
      'Se 50% de um programa precisa rodar em sequência estrita, mesmo infinitos núcleos no restante só conseguiriam reduzir o tempo total no máximo pela metade.',
  },
  {
    id: 'f02_q28',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença prática entre desempenho "single-thread" e desempenho "multi-thread" ao avaliar um processador?',
    alternativas: [
      'Single-thread mede a velocidade de um único núcleo executando um fluxo sequencial (crucial em jogos e apps pouco paralelizados); multi-thread mede a força combinada de todos os núcleos/threads (crucial em renderização e compilação).',
      'Single-thread usa apenas o SSD e multi-thread usa apenas a placa de vídeo.',
      'Multi-thread só existe quando há dois monitores conectados.',
      'Não há relação entre quantidade de threads e tipo de tarefa executada.',
    ],
    correta: 0,
    explicacao:
      'Cargas como renderização 3D e codificação de vídeo escalam muito bem em multi-thread, enquanto tarefas pouco paralelizáveis dependem fortemente do desempenho por núcleo.',
  },
  {
    id: 'f02_q29',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Como a frequência final de operação de um processador moderno (por exemplo, 4,8 GHz) é normalmente obtida a partir do clock base de referência (BCLK, tipicamente 100 MHz)?',
    alternativas: [
      'Somando o BCLK com a capacidade da memória RAM.',
      'Multiplicando o clock base (100 MHz) por um fator multiplicador interno da CPU (neste caso, 48x).',
      'Dividindo a potência da fonte pela temperatura do gabinete.',
      'Conectando dois cabos EPS de 8 pinos em série.',
    ],
    correta: 1,
    explicacao:
      'Um circuito PLL interno multiplica o sinal de referência estável (geralmente 100 MHz) pelo multiplicador definido dinamicamente para atingir a frequência desejada.',
  },
  {
    id: 'f02_q30',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'O que é a prática de Overclocking em uma CPU e qual é sua principal consequência física?',
    alternativas: [
      'Reduzir o clock abaixo do mínimo para desligar o cooler.',
      'Trocar a pasta térmica por óleo mineral.',
      'Operar o processador acima das frequências oficiais de fábrica, o que geralmente exige maior tensão e eleva significativamente o consumo elétrico e a geração de calor.',
      'Aumentar fisicamente a quantidade de núcleos no silício via software.',
    ],
    correta: 2,
    explicacao:
      'O overclock busca extrair desempenho extra, mas exige VRM robusto, resfriamento dimensionado e testes de estabilidade para evitar travamentos ou degradação.',
  },
  {
    id: 'f02_q31',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o objetivo da técnica conhecida como Undervolting em um processador?',
    alternativas: [
      'Cortar completamente a energia da CPU para que ela rode mais rápido.',
      'Aumentar a tensão elétrica ao máximo possível para aquecer o silício.',
      'Substituir o processador por um modelo mais antigo.',
      'Reduzir levemente a tensão de alimentação mantendo a estabilidade nas frequências desejadas, diminuindo o consumo de energia, o aquecimento e até permitindo boosts mais sustentados.',
    ],
    correta: 3,
    explicacao:
      'Como fabricantes aplicam uma margem de segurança de tensão para garantir estabilidade em todos os chips, muitos exemplares operam estáveis com tensão menor, reduzindo calor e ruído.',
  },
  {
    id: 'f02_q32',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é a função da tampa metálica instalada sobre o silício da maioria dos processadores desktop, conhecida como IHS (Integrated Heat Spreader)?',
    alternativas: [
      'Proteger mecanicamente o frágil die de silício contra a pressão do cooler e distribuir o calor por uma área maior para facilitar a transferência térmica.',
      'Atuar como antena de rede sem fio integrada.',
      'Armazenar o firmware UEFI da placa-mãe.',
      'Impedir que a pasta térmica encoste no dissipador.',
    ],
    correta: 0,
    explicacao:
      'Sem o IHS, a pressão irregular da montagem de um cooler poderia lascar o cristal de silício; além disso, o cobre niquelado espalha o calor concentrado.',
  },
  {
    id: 'f02_q33',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'No contexto da fabricação de processadores, o que é o "die"?',
    alternativas: [
      'O cabo de energia que liga a fonte à tomada.',
      'A pequena pastilha de silício recortada do wafer onde estão efetivamente gravados os bilhões de transistores dos núcleos e caches.',
      'A caixa de papelão onde o processador é vendido.',
      'O suporte plástico que prende o cooler na placa-mãe.',
    ],
    correta: 1,
    explicacao:
      'O die é o coração semicondutor do processador, montado sobre o substrato do encapsulamento e protegido pelo IHS.',
  },
  {
    id: 'f02_q34',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Que vantagem arquitetural foi obtida ao mover o controlador de memória (IMC) do chipset da placa-mãe para dentro do próprio processador?',
    alternativas: [
      'Eliminou a necessidade de instalar memória RAM no computador.',
      'Tornou impossível usar placas de vídeo dedicadas.',
      'Reduziu drasticamente a latência e aumentou a largura de banda no acesso à memória RAM, eliminando o gargalo do antigo barramento frontal (FSB).',
      'Passou a exigir duas fontes de alimentação por placa-mãe.',
    ],
    correta: 2,
    explicacao:
      'Com o IMC integrado ao silício da CPU, os núcleos comunicam-se diretamente com os canais de memória sem atravessar um chip intermediário (Northbridge).',
  },
  {
    id: 'f02_q35',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em processadores AMD Ryzen compatíveis, o que o recurso PBO (Precision Boost Overdrive) faz quando ativado na UEFI?',
    alternativas: [
      'Trava todos os núcleos em 1,0 GHz para economizar energia.',
      'Desliga o vídeo integrado para aumentar o tamanho do SSD.',
      'Substitui a arquitetura x86 pela arquitetura ARM.',
      'Permite que o algoritmo de boost aproveite limites ampliados de potência e corrente da placa-mãe (PPT, TDC e EDC) para sustentar clocks mais altos enquanto houver folga térmica.',
    ],
    correta: 3,
    explicacao:
      'O PBO mantém as proteções térmicas da CPU, mas flexibiliza os limites elétricos padrão quando a placa-mãe e o cooler suportam maior dissipação.',
  },
  {
    id: 'f02_q36',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Como a Unidade de Controle altera o fluxo normal sequencial de um programa ao executar uma instrução de desvio condicional (branch) cuja condição é verdadeira?',
    alternativas: [
      'Substituindo o valor do Contador de Programa (PC) pelo endereço de destino do salto em vez de apenas avançar para a instrução seguinte.',
      'Reiniciando o computador inteiro a cada desvio.',
      'Apagando o conteúdo de todos os registradores da ULA.',
      'Enviando a instrução para a placa de som processar.',
    ],
    correta: 0,
    explicacao:
      'Estruturas como "if", "while" e chamadas de função dependem de a UC carregar novos endereços no PC conforme as flags de condição da ULA.',
  },
  {
    id: 'f02_q37',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que ocorre na CPU quando a Unidade de Controle recebe um sinal de interrupção de hardware (IRQ) de um dispositivo, como o teclado ou a placa de rede?',
    alternativas: [
      'O processador desliga imediatamente o monitor por segurança.',
      'A CPU conclui a instrução atual, salva o contexto de execução (como o PC e flags) e desvia para a rotina de tratamento da interrupção, retornando depois ao programa original.',
      'Todos os dados da memória RAM são perdidos.',
      'O clock da CPU é reduzido permanentemente à metade.',
    ],
    correta: 1,
    explicacao:
      'O mecanismo de interrupções evita que a CPU desperdice ciclos verificando periféricos continuamente (polling), respondendo sob demanda.',
  },
  {
    id: 'f02_q38',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença entre P-States (estados de desempenho) e C-States (estados de ociosidade) em processadores modernos?',
    alternativas: [
      'P-States controlam a cor do gabinete e C-States controlam o brilho do monitor.',
      'Ambos significam desligamento total da fonte de alimentação.',
      'P-States ajustam pares de frequência e tensão enquanto o núcleo está ativo; C-States desligam gradualmente o clock e a energia de partes do núcleo quando ele está ocioso.',
      'C-States aumentam o clock acima do limite e P-States desligam a RAM.',
    ],
    correta: 2,
    explicacao:
      'Gerenciar dinamicamente P-States (DVFS) e C-States reduz drasticamente o consumo elétrico e o aquecimento do PC em tarefas leves ou repouso.',
  },
  {
    id: 'f02_q39',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que uma Unidade de Controle cablada (hardwired) tende a alcançar menor latência na geração de sinais de controle do que uma puramente microprogramada?',
    alternativas: [
      'Porque não utiliza transistores em sua construção.',
      'Porque ignora a etapa de busca na memória.',
      'Porque opera sem precisar de energia elétrica da placa-mãe.',
      'Porque os sinais são produzidos diretamente por portas lógicas combinacionais em hardware dedicado, sem o atraso extra de buscar microinstruções em uma memória de controle.',
    ],
    correta: 3,
    explicacao:
      'A propagação direta por portas lógicas é extremamente veloz, embora exija reprojeto físico do circuito caso o conjunto de instruções seja alterado.',
  },
  {
    id: 'f02_q40',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Por que todo processador possui um limite térmico máximo especificado pelo fabricante (como TjMax de 95 °C ou 100 °C)?',
    alternativas: [
      'Porque temperaturas excessivas aumentam fugas de corrente, comprometem a confiabilidade do chaveamento dos transistores e aceleram a degradação física do silício.',
      'Porque acima de 95 °C o computador passa a rodar em 128 bits.',
      'Porque o cabo HDMI derrete a partir de 60 °C dentro da CPU.',
      'Porque a bateria CMOS descarrega em 2 segundos acima de 50 °C.',
    ],
    correta: 0,
    explicacao:
      'Sensores térmicos digitais dentro do die monitoram a temperatura em milissegundos, acionando throttling ou desligamento térmico (THERMTRIP) para evitar danos.',
  },
  {
    id: 'f02_q41',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'O que caracteriza um SoC (System on a Chip), muito comum em smartphones e notebooks modernos, em comparação a uma CPU desktop tradicional?',
    alternativas: [
      'Um SoC não possui núcleos de processamento.',
      'Um SoC integra no mesmo encapsulamento não apenas os núcleos de CPU, mas também GPU, controladores de memória, E/S e frequentemente aceleradores de IA (NPU).',
      'Um SoC exige obrigatoriamente uma placa-mãe ATX gigante.',
      'Um SoC funciona apenas conectado à energia trifásica.',
    ],
    correta: 1,
    explicacao:
      'A alta integração do SoC reduz o tamanho físico do dispositivo, encurta trilhas de comunicação e melhora a eficiência energética.',
  },
  {
    id: 'f02_q42',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o papel do oscilador de cristal de quartzo presente na placa-mãe no funcionamento síncrono do processador?',
    alternativas: [
      'Armazenar os arquivos temporários do sistema operacional.',
      'Resfriar o chipset por meio de vibração ultrassônica.',
      'Gerar uma oscilação elétrica extremamente estável que serve de frequência de referência para os circuitos geradores de clock da CPU e dos barramentos.',
      'Converter sinais Wi-Fi em energia contínua.',
    ],
    correta: 2,
    explicacao:
      'O cristal de quartzo vibra em uma frequência precisa quando energizado, garantindo estabilidade temporal ao clock base multiplicado internamente na CPU.',
  },
  {
    id: 'f02_q43',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em Arquitetura de Computadores, o que define exatamente a sigla ISA (Instruction Set Architecture)?',
    alternativas: [
      'A velocidade máxima de rotação das ventoinhas do gabinete.',
      'O tamanho em milímetros do soquete da placa-mãe.',
      'O modelo comercial da fonte de alimentação escolhida.',
      'A interface formal entre hardware e software, especificando o conjunto de instruções, registradores visíveis, tipos de dados e modos de endereçamento.',
    ],
    correta: 3,
    explicacao:
      'A ISA (como x86-64, ARMv9 ou RISC-V) estabelece o contrato que permite que programas compilados rodem em qualquer processador que implemente aquela especificação.',
  },
  {
    id: 'f02_q44',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Como dois processadores de fabricantes diferentes (ou gerações diferentes) que executam exatamente a mesma ISA x86-64 podem apresentar desempenhos e consumos bem distintos?',
    alternativas: [
      'Porque a ISA define "o que" as instruções fazem, mas cada processador adota uma microarquitetura própria (organização interna de decodificadores, pipeline, caches e unidades de execução) para definir "como" executá-las.',
      'Porque um deles executa apenas metade do código do programa.',
      'Porque a ISA muda automaticamente conforme a marca do gabinete.',
      'Porque o desempenho depende apenas da cor do PCB da placa-mãe.',
    ],
    correta: 0,
    explicacao:
      'Microarquitetura é a implementação física da ISA; inovações no projeto interno trazem grandes saltos de IPC e eficiência mantendo compatibilidade binária.',
  },
  {
    id: 'f02_q45',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que processadores modernos implementam níveis de privilégio de execução, como Modo Kernel (Ring 0) e Modo Usuário (Ring 3)?',
    alternativas: [
      'Para impedir que o usuário instale jogos no computador.',
      'Para isolar aplicativos comuns do acesso direto a instruções críticas e ao hardware, garantindo segurança e estabilidade sob controle do sistema operacional.',
      'Para desligar a Unidade de Controle durante tarefas simples.',
      'Para reduzir a velocidade da internet em programas gratuitos.',
    ],
    correta: 1,
    explicacao:
      'Se um aplicativo em Modo Usuário tentar executar uma instrução privilegiada ou invadir memória alheia, a CPU gera uma exceção e entrega o controle ao kernel.',
  },
  {
    id: 'f02_q46',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Na física dos circuitos digitais CMOS de uma CPU, por que elevar a tensão (V) para alcançar frequências maiores faz o consumo de energia e o calor dispararem rapidamente?',
    alternativas: [
      'Porque a potência dinâmica diminui quando a tensão aumenta.',
      'Porque a tensão elétrica não influencia a geração de calor.',
      'Porque a potência dinâmica cresce proporcionalmente à frequência e ao quadrado da tensão (P ∝ C · V² · f).',
      'Porque o silício passa a absorver calor do ambiente externo.',
    ],
    correta: 2,
    explicacao:
      'Como a potência depende de V², pequenos aumentos na tensão de alimentação produzem saltos desproporcionais no consumo em Watts e na dissipação térmica.',
  },
  {
    id: 'f02_q47',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que significa dizer que um núcleo de processador possui arquitetura "superescalar"?',
    alternativas: [
      'Que o processador tem tamanho físico maior que a placa-mãe.',
      'Que o núcleo só executa uma instrução a cada dez ciclos de clock.',
      'Que o chip exige refrigeração por nitrogênio líquido de fábrica.',
      'Que o núcleo possui múltiplos decodificadores e unidades funcionais em paralelo, permitindo despachar e concluir mais de uma instrução por ciclo de clock (IPC > 1).',
    ],
    correta: 3,
    explicacao:
      'Processadores superescalares exploram o paralelismo em nível de instrução (ILP) executando várias operações independentes no mesmo pulso de clock.',
  },
  {
    id: 'f02_q48',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Ao analisar o desempenho de execução de instruções na CPU, qual é a diferença entre "latência" e "vazão (throughput)"?',
    alternativas: [
      'Latência é o tempo total desde o início até a conclusão de uma única instrução; vazão é a quantidade de instruções concluídas por unidade de tempo.',
      'Latência mede o peso do processador e vazão mede o fluxo de água do radiador.',
      'Vazão é sempre medida em graus Celsius e latência em Watts.',
      'Os dois termos são sinônimos exatos sem diferença conceitual.',
    ],
    correta: 0,
    explicacao:
      'Técnicas como pipeline e execução superescalar aumentam drasticamente a vazão de instruções mesmo que a latência individual de uma instrução permaneça semelhante.',
  },
  {
    id: 'f02_q49',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é a função dos barramentos internos existentes dentro do próprio processador?',
    alternativas: [
      'Conectar o teclado e o mouse à parte traseira do gabinete.',
      'Interligar em altíssima velocidade a Unidade de Controle, a ULA e o banco de registradores, conduzindo dados, endereços e sinais de controle internamente.',
      'Transferir energia da tomada diretamente para o monitor.',
      'Armazenar arquivos de vídeo quando o SSD está cheio.',
    ],
    correta: 1,
    explicacao:
      'Os barramentos internos do núcleo permitem movimentar operandos entre registradores e unidades de execução em frações de nanossegundo sob comando da UC.',
  },
  {
    id: 'f02_q50',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que processadores voltados a servidores e data centers (como linhas Xeon e EPYC) costumam trazer dezenas de núcleos a clocks moderados em vez de poucos núcleos a clocks extremos?',
    alternativas: [
      'Porque servidores não conseguem operar acima de 1 GHz.',
      'Porque servidores não possuem memória RAM.',
      'Porque clocks moderados mantêm cada núcleo na faixa de melhor eficiência energética, permitindo concentrar altíssima vazão paralela para dezenas de máquinas virtuais e requisições simultâneas.',
      'Porque processadores de servidores não possuem Unidade de Controle.',
    ],
    correta: 2,
    explicacao:
      'Em data centers, desempenho por Watt e escalabilidade multi-thread são vitais; rodar muitos núcleos no ponto ótimo da curva tensão/frequência maximiza a capacidade total.',
  },
  {
    id: 'f02_q51',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que acontece internamente na CPU durante uma "troca de contexto" (context switch) quando um núcleo alterna rapidamente entre dois programas diferentes?',
    alternativas: [
      'O computador apaga o programa anterior do SSD.',
      'O cooler para de girar até a troca terminar.',
      'A frequência da CPU é zerada por cinco segundos.',
      'O estado dos registradores (incluindo PC e ponteiro de pilha) do processo atual é salvo na memória e o estado do próximo processo é restaurado nos registradores para continuar de onde parou.',
    ],
    correta: 3,
    explicacao:
      'A troca rápida de contexto cria a ilusão de execução simultânea de dezenas de processos mesmo quando há mais tarefas ativas do que núcleos físicos.',
  },
  {
    id: 'f02_q52',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o ganho proporcionado por extensões de instruções vetoriais SIMD (como SSE, AVX2 e AVX-512) decodificadas por CPUs modernas?',
    alternativas: [
      'Permitir que uma única instrução opere simultaneamente sobre múltiplos elementos de dados empacotados em registradores largos, acelerando multimídia, física e inteligência artificial.',
      'Reduzir a quantidade de pinos necessários no cabo ATX.',
      'Permitir que o computador funcione sem sistema operacional.',
      'Substituir a bateria CMOS da placa-mãe.',
    ],
    correta: 0,
    explicacao:
      'SIMD significa Single Instruction, Multiple Data: em vez de somar um par de números por vez, a CPU processa vetores inteiros em uma única operação.',
  },
  {
    id: 'f02_q53',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que a operação passo a passo de uma Unidade de Controle clássica costuma ser modelada como uma Máquina de Estados Finitos (FSM)?',
    alternativas: [
      'Porque a CPU só pode executar no máximo cinco programas em toda a sua vida.',
      'Porque, a cada pulso de clock, a UC transita de forma determinística entre estados bem definidos (como Busca, Decodificação, Leitura de Operando e Execução) emitindo os sinais correspondentes.',
      'Porque a memória RAM tem formato circular.',
      'Porque a placa-mãe só aceita um único tipo de cabo.',
    ],
    correta: 1,
    explicacao:
      'Na FSM, o estado atual combinado com o opcode e flags determina exatamente quais sinais de controle serão acionados e qual será o próximo estado.',
  },
  {
    id: 'f02_q54',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o papel da MMU (Unidade de Gerenciamento de Memória) integrada ao processador moderno?',
    alternativas: [
      'Controlar a velocidade de leitura de pendrives USB.',
      'Aumentar a voltagem das ventoinhas do gabinete.',
      'Traduzir endereços virtuais usados pelos programas em endereços físicos reais da memória RAM e impor permissões de isolamento entre processos.',
      'Renderizar sombras em jogos 3D.',
    ],
    correta: 2,
    explicacao:
      'A MMU (auxiliada pelo cache TLB) viabiliza a memória virtual, dando a cada programa seu próprio espaço isolado de endereços e impedindo invasões de memória.',
  },
  {
    id: 'f02_q55',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Por que a miniaturização contínua dos transistores (redução de litografia) foi decisiva para a evolução dos processadores modernos?',
    alternativas: [
      'Porque transistores menores eliminam completamente a geração de calor.',
      'Porque transistores menores impedem o uso de múltiplos núcleos.',
      'Porque transistores menores funcionam sem precisar de clock.',
      'Porque permite integrar bilhões de transistores em uma pequena pastilha de silício, possibilitando mais núcleos, caches maiores, chaveamento mais rápido e menor consumo por operação.',
    ],
    correta: 3,
    explicacao:
      'Maior densidade de transistores viabilizou arquiteturas multicore, grandes caches integrados e unidades especializadas no mesmo espaço físico do processador.',
  },
];
