import type { SiteContent } from '../models/site'
import logo from '../assets/logo.png'
import symbol from '../assets/icon.png'

export const site: SiteContent = {
  profile: {
    name: 'Júlia Milagres', profession: 'Psicóloga clínica',
    introduction: 'Conheça este espaço e encontre o seu próximo passo.',
    biography: "Sou Júlia Milagres, psicóloga (CRP-04/87783). Acompanho pessoas adultas que conciliam múltiplas responsabilidades e atravessam fases de sobrecarga, perdas, adoecimento, conflitos ou mudanças importantes na vida.",
    aboutDetails: [
      "Existem momentos em que o que antes dava conta já não funciona do mesmo jeito. Quando as demandas se acumulam, é comum sentir cansaço, culpa ou a sensação de precisar sustentar tudo por conta própria. Meu trabalho é oferecer um espaço seguro e acolhedor para que você compreenda o que está vivendo, reconheça seus limites e construa, no seu ritmo, caminhos mais possíveis com clareza e autonomia.",
      "Minha prática clínica parte da escuta atenta e do respeito à singularidade de cada história. Como psicóloga integrativa, uno diferentes recursos da psicologia para olhar para você por inteiro: seus pensamentos, suas emoções, seus comportamentos e os contextos familiares, relacionais e profissionais que fazem parte da sua vida.",
      "Minha vivência na área de Recursos Humanos também soma a esse olhar, ajudando a compreender conflitos, sobrecarga, exigências e transições no trabalho sem separá-los da sua história e dos seus vínculos.",
      "Além do consultório, fora da clínica, também escrevo, me conecto com a música e cultivo a meditação. Acredito que cuidar da saúde mental passa por respeitar nossos ritmos e encontrar espaços de respiro no dia a dia, um olhar que levo com leveza e coerência para o meu trabalho.",
      "Realizo atendimentos online e presenciais em Belo Horizonte, no bairro Ouro Preto. Se quiser saber mais sobre o funcionamento das sessões ou tirar dúvidas, o primeiro passo é uma conversa inicial pelo WhatsApp, pensada para nos conhecermos com calma e avaliarmos juntos se o acompanhamento faz sentido para você agora.",
    ],
    processDescription: 'Uma vez iniciado, o processo terapêutico será construído em conjunto, com base nas suas necessidades e objetivos. Utilizaremos as ferramentas da TCC e a compreensão sistêmica para promover seu autoconhecimento, desenvolvimento e bem-estar.',
    registration: 'CRP-04 / 87783', modalities: [], photo: null, status: 'draft',
  },
  sections: [
    { id: 'inicio', title: 'Início', navLabel: 'Início', order: 0 },
    { id: 'sobre-mim', title: 'Sobre mim', navLabel: 'Sobre mim', order: 1 },
    { id: 'como-funciona', title: 'Como funciona', navLabel: 'Como funciona', order: 2 },
    { id: 'agende-consulta', title: 'Agende consulta', navLabel: 'Agende consulta', order: 3 },
    { id: 'perguntas-frequentes', title: 'Perguntas frequentes', navLabel: 'Perguntas frequentes', order: 4 },
  ],
  booking: {
    label: 'WhatsApp',
    href: 'https://wa.me/5531995509080',
    displayContact: '+55 31 99550-9080',
    status: 'approved',
  },
  faq: [
    {
      id: 'indicacao-acompanhamento', question: 'Para quem o acompanhamento pode ser indicado?', topic: 'audience', order: 0, status: 'draft',
      answer: [
        'Atualmente, meu foco é o acompanhamento de pessoas adultas. Talvez você esteja vivendo uma fase como esta:',
        'Você continua cumprindo suas responsabilidades, mas sente que está funcionando no limite. Pode ser difícil:',
        '- descansar sem culpa;\n- pedir ajuda ou dividir responsabilidades;\n- estabelecer limites nas relações;\n- lidar com ansiedade, cansaço e irritabilidade;\n- tomar decisões profissionais;\n- adaptar-se depois de uma perda ou mudança;\n- cuidar de si sem sentir que está deixando alguém de lado.',
        'A psicoterapia pode ser um espaço para compreender essa experiência com mais cuidado, reconhecer seus limites e construir, em parceria, formas mais possíveis de lidar com o momento atual.',
        'Em situações específicas, avaliamos no primeiro contato se o formato do atendimento faz sentido para a demanda apresentada.',
      ].join('\n\n'),
    },
    {
      id: 'indicacao', question: 'Como posso ajudar?', topic: 'audience', order: 1, status: 'draft',
      answer: [
        'Estes são alguns temas que podem ser trabalhados em psicoterapia:',
        '- **Sobrecarga e autocuidado:** Para pessoas que se sentem responsáveis por tudo, têm dificuldade de descansar, pedir ajuda e cuidar de si.\n- **Limites, família e relacionamentos:** Para quem vive conflitos, cobranças, dificuldade de comunicação ou medo de decepcionar as pessoas.\n- **Trabalho, carreira e saúde mental:** Para quem enfrenta esgotamento, conflitos profissionais, dúvidas de carreira, transições ou dificuldade de separar vida pessoal e trabalho.\n- **Luto, perdas e adoecimento:** Para quem está elaborando a perda de uma pessoa, relação, projeto, condição de saúde, autonomia ou forma de vida.\n- **Ansiedade e processos de adaptação:** Para quem convive com preocupações persistentes, medo, insegurança ou dificuldade de se adaptar a uma nova realidade.',
      ].join('\n\n'),
    },
    {
      id: 'abordagens', question: 'Quais são suas abordagens terapêuticas?', topic: 'approaches', order: 2, status: 'draft',
      answer: [
        'Minha prática é fundamentada em uma **abordagem integrativa**, reunindo referências da **Terapia de Aceitação e Compromisso (ACT)**, da **Psicologia Sistêmica** e da abordagem **Humanista**.',
        'Na prática, isso significa olhar para você por inteiro: acolher sua história sem julgamentos, compreender como seus pensamentos, emoções e comportamentos se relacionam com o que você vive hoje e considerar o impacto dos seus vínculos, da família e do trabalho nesse processo, construindo, em parceria, caminhos possíveis e alinhados ao que faz sentido para você.',
      ].join('\n\n'),
    },
    {
      id: 'modalidades', question: 'Como funcionam os atendimentos? (Modalidade, duração e frequência)', topic: 'modalities', order: 3, status: 'draft',
      answer: [
        'Ofereço atendimento nas modalidades on-line e presencial:',
        '- **On-line:** realizado pela plataforma Microsoft Teams, com flexibilidade e comodidade para pessoas que estão em diferentes localidades.\n- **Presencial:** realizado no bairro Ouro Preto, em Belo Horizonte, Minas Gerais.',
        'As sessões têm duração de **50 minutos** e a frequência costuma ser **semanal**, podendo ser ajustada e revisada ao longo do processo. No nosso primeiro contato, conversamos juntos para definir a modalidade e o formato que fazem mais sentido para você.',
      ].join('\n\n'),
    },
    {
      id: 'valor', question: 'Qual o valor da sessão?', topic: 'pricing', order: 4, status: 'draft',
      answer: 'Os honorários, as formas de pagamento e as condições do atendimento são informados no primeiro contato. Essas informações também podem ser esclarecidas antes do agendamento, para que você conheça o funcionamento do serviço e possa decidir com tranquilidade sobre o início do acompanhamento.',
    },
    {
      id: 'primeiro-contato', question: 'Como posso dar o primeiro passo e agendar uma sessão?', topic: 'first-contact', order: 5, status: 'draft',
      answer: 'Para começar, basta clicar no botão de contato disponível aqui no site. Você será direcionado(a) para o meu WhatsApp profissional, onde eu mesma respondo às mensagens, tiro suas dúvidas iniciais e combinamos o melhor horário para uma conversa inicial ou para o agendamento da sua primeira sessão.',
    },
  ],
  brand: { logo, symbol, alternativeText: 'Júlia Milagres — psicóloga clínica' },
  seo: { title: 'Júlia Milagres | Psicóloga clínica integrativa em Belo Horizonte', description: 'Psicóloga clínica integrativa (CRP-04/87783). Atendimento on-line e presencial em Belo Horizonte para adultos em fases de sobrecarga, perda ou mudança.', locale: 'pt-BR', siteUrl: null },
  editorialStatus: 'draft', reviewedAt: null,
}
