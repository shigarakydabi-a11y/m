export type Vaga = {
  id: string;
  titulo: string;
  setor: string;
  descricao: string;
  turno: string;
};

export const VAGAS: Vaga[] = [
  {
    id: "recepcao",
    titulo: "Recepcionista",
    setor: "Atendimento",
    descricao: "Recepção de clientes e fornecedores, telefonia e apoio administrativo da loja.",
    turno: "Segunda a sábado · 08h às 16h20",
  },
  {
    id: "portaria",
    titulo: "Porteiro(a)",
    setor: "Segurança",
    descricao: "Controle de acesso de veículos e pessoas, conferência de cargas na doca.",
    turno: "Escala 12x36 · Diurno e noturno",
  },
  {
    id: "operador-caixa",
    titulo: "Operador(a) de Caixa",
    setor: "Frente de Loja",
    descricao: "Registro de compras, recebimento de valores e atendimento no checkout.",
    turno: "Segunda a domingo · Folga na semana",
  },
  {
    id: "repositor",
    titulo: "Repositor(a) de Mercadorias",
    setor: "Salão de Vendas",
    descricao: "Abastecimento de gôndolas, validade dos produtos e organização do estoque.",
    turno: "Segunda a sábado · 06h às 14h20",
  },
  {
    id: "servicos-gerais",
    titulo: "Auxiliar de Serviços Gerais",
    setor: "Limpeza e Conservação",
    descricao: "Higienização das áreas de venda, banheiros, depósito e apoio geral.",
    turno: "Segunda a sábado · 14h às 22h20",
  },
];

export type Questao = {
  pergunta: string;
  alternativas: string[];
  correta: number;
};

export const QUESTOES: Questao[] = [
  {
    pergunta:
      "Um cliente chega à recepção irritado porque foi mal atendido no caixa. Qual a atitude correta?",
    alternativas: [
      "Dizer que o problema não é do seu setor",
      "Ouvir com atenção, registrar a reclamação e encaminhar ao gerente responsável",
      "Discutir para mostrar que o caixa estava certo",
      "Pedir para o cliente voltar outro dia",
    ],
    correta: 1,
  },
  {
    pergunta: "Na portaria, um caminhão chega para descarga sem nota fiscal. O que fazer?",
    alternativas: [
      "Liberar a entrada porque o motorista é conhecido",
      "Barrar e mandar embora sem avisar ninguém",
      "Reter na área externa e comunicar imediatamente o recebimento/fiscal da loja",
      "Deixar entrar e pedir a nota depois da descarga",
    ],
    correta: 2,
  },
  {
    pergunta: "Qual documento é obrigatório registrar no controle de acesso de visitantes?",
    alternativas: [
      "Apenas o primeiro nome",
      "Nome completo, documento com foto, empresa, horário de entrada e saída",
      "Somente a placa do carro",
      "Nenhum registro é necessário em supermercados",
    ],
    correta: 1,
  },
  {
    pergunta: "Ao atender o telefone da loja, a saudação mais adequada é:",
    alternativas: [
      "\"Alô, quem fala?\"",
      "\"Oi, pois não.\"",
      "\"Supermercado, bom dia! Meu nome é [nome], em que posso ajudar?\"",
      "\"Fala!\"",
    ],
    correta: 2,
  },
  {
    pergunta: "Produto perecível deve ser reposto seguindo qual critério?",
    alternativas: [
      "PVPS/PEPS – primeiro que vence, primeiro que sai",
      "O mais bonito na frente da gôndola",
      "O mais caro sempre à frente",
      "Ordem alfabética das marcas",
    ],
    correta: 0,
  },
  {
    pergunta: "Cliente relata que caiu no chão molhado do corredor. A primeira providência é:",
    alternativas: [
      "Limpar rápido antes que alguém veja",
      "Prestar socorro, isolar a área com placa de piso molhado e comunicar a liderança",
      "Pedir para o cliente assinar um papel",
      "Ignorar, pois havia uma placa",
    ],
    correta: 1,
  },
  {
    pergunta: "Sobre uso de EPI e uniforme na portaria e serviços gerais:",
    alternativas: [
      "É opcional em dias de calor",
      "Só é exigido quando o fiscal do trabalho visita a loja",
      "É obrigatório durante toda a jornada, conforme a função",
      "Vale apenas para o açougue",
    ],
    correta: 2,
  },
  {
    pergunta: "Você percebe um colega retirando mercadoria sem passar pelo caixa. O correto é:",
    alternativas: [
      "Fingir que não viu para evitar conflito",
      "Comunicar a prevenção de perdas ou a gerência de forma imediata e discreta",
      "Contar para os outros colegas",
      "Pedir uma parte da mercadoria",
    ],
    correta: 1,
  },
  {
    pergunta: "No caixa, o cliente questiona um preço diferente do exposto na gôndola. Você deve:",
    alternativas: [
      "Manter o preço do sistema e seguir o atendimento",
      "Cancelar a compra inteira",
      "Chamar o fiscal de caixa para conferir; havendo divergência, prevalece o preço menor ao consumidor",
      "Dizer que a etiqueta está errada e ignorar",
    ],
    correta: 2,
  },
  {
    pergunta: "Postura profissional adequada no atendimento ao público inclui:",
    alternativas: [
      "Usar o celular pessoal durante o atendimento",
      "Higiene, crachá visível, cordialidade e linguagem respeitosa",
      "Chamar o cliente de \"amor\" e \"querido\" sempre",
      "Comer no posto de trabalho",
    ],
    correta: 1,
  },
  {
    pergunta: "Em caso de princípio de incêndio na área de vendas, a prioridade é:",
    alternativas: [
      "Salvar o dinheiro do caixa",
      "Acionar o alarme/brigada, orientar a evacuação pelas saídas de emergência e chamar os bombeiros",
      "Tentar apagar sozinho sem avisar",
      "Fechar as portas e continuar trabalhando",
    ],
    correta: 1,
  },
  {
    pergunta: "LGPD: dados pessoais de clientes coletados na recepção podem ser:",
    alternativas: [
      "Compartilhados em grupos de WhatsApp da equipe",
      "Usados apenas para a finalidade informada, com sigilo e segurança",
      "Publicados nas redes sociais da loja",
      "Vendidos a parceiros comerciais",
    ],
    correta: 1,
  },
];

export const TEMPO_LIMITE_SEG = 15 * 60;

export const EMPRESA = {
  nome: "Rede Bom Preço Supermercados",
  cnpj: "90.675.408/0001-56",
  endereco: "Central de Recrutamento e Seleção",
};
