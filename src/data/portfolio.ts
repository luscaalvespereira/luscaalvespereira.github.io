export interface NavItem {
  id: string
  label: string
}

export interface HeroData {
  initials: string
  name: string
  subtitle: string
  identification: string
  presentation: string
  githubUrl: string
}

export interface ExperienceItem {
  id: string
  institution: string
  role: string
  badgeType: 'Estagiário' | 'Bolsista' | 'Editor'
  period: string
  bullets: string[]
}

export interface TechCategory {
  title: string
  items: string[]
}

export interface RepositoryItem {
  name: string
  url: string
  description: string
}

export interface EducationItem {
  degree: string
  institution: string
  period: string
}

export interface NonDegreeStudy {
  course: string
  institution: string
}

export interface ResearchItem {
  id: string
  title: string
  period?: string
  bullets?: string[]
  note?: string
}

export interface LanguageItem {
  language: string
  description: string
}

export interface ContactData {
  location: string
  institutionalEmail: string
  personalEmail: string
  githubUrl: string
  linkedinUrl: string
  lattesUrl: string
  citationName: string
  lattesId: string
}

export interface PortfolioData {
  pageTitle: string
  navItems: NavItem[]
  hero: HeroData
  about: string
  experiences: ExperienceItem[]
  techCategories: TechCategory[]
  githubRepositories: RepositoryItem[]
  education: {
    primary: EducationItem[]
    nonCompleted: NonDegreeStudy[]
    complementary: string[]
  }
  researchAndExtension: ResearchItem[]
  languages: LanguageItem[]
  contact: ContactData
}

export const portfolioData: PortfolioData = {
  pageTitle: 'Lucas Alves Pereira | Direito, Pesquisa e Tecnologia',
  navItems: [
    { id: 'inicio', label: 'Início' },
    { id: 'sobre', label: 'Sobre' },
    { id: 'experiencia', label: 'Experiência' },
    { id: 'tecnologia', label: 'Tecnologia' },
    { id: 'formacao', label: 'Formação' },
    { id: 'pesquisa-e-extensao', label: 'Pesquisa e Extensão' },
    { id: 'contato', label: 'Contato' },
  ],
  hero: {
    initials: 'LAP',
    name: 'Lucas Alves Pereira',
    subtitle: 'Direito, pesquisa e tecnologia.',
    identification:
      'Bacharel em Direito pela UFPE | Pesquisa, IA aplicada e desenvolvimento — Recife, Pernambuco, Brasil',
    presentation:
      'Bacharel em Direito pela Universidade Federal de Pernambuco, com experiência em instituições públicas, pesquisa científica (PIBIC), extensão universitária, desenvolvimento de software, agentes de IA e inovação em hackathons.',
    githubUrl: 'https://github.com/luscaalvespereira',
  },
  about:
    'Sou Lucas Alves Pereira, bacharel em Direito pela Universidade Federal de Pernambuco (Faculdade de Direito do Recife, colação de grau em 29 de julho de 2026), com disciplinas isoladas cursadas como Aluno Especial no Programa de Pós-Graduação em Direito da UFPE (PPGD, 2024.2, CR 4.0) e estudos interdisciplinares em Oceanografia (UFPE) e Gestão Ambiental (IFPE). Minha trajetória combina estágios em instituições públicas — Ministério Público de Pernambuco, Procuradoria Geral do Estado, Defensoria Pública, Prefeitura do Recife e Programa Vivências SAJ da Presidência da República — com quatro monitorias oficiais na UFPE, três projetos de pesquisa registrados na PROPESQI/UFPE, extensão universitária, adaptação de materiais acessíveis e suporte no Laboratório de Informática da FDR. Na tecnologia, desenvolvo soluções em TypeScript, React, Next.js e Python voltadas a compliance, inteligência territorial, automação jurídica, economia circular (ReCircuito) e agentes de IA, tendo conquistado o 2º lugar no Ideathon P&D 2026 (CapibaQuest) e desenvolvido o Lexora Compliance no HackaLab Glina 2026.',
  experiences: [
    {
      id: 'mppe',
      institution: 'Ministério Público de Pernambuco',
      role: 'Estagiário Jurídico',
      badgeType: 'Estagiário',
      period: '04/2025–07/2026',
      bullets: [
        'Atuação na Central de Inquéritos da Capital, junto à 53ª Promotoria de Justiça Criminal',
        'Análise de procedimentos e inquéritos policiais sob supervisão do Dr. Sérgio Pereira e do Assessor Paulo Maranhão',
        'Elaboração de minutas terminativas, interlocutórias e peças processuais de alta complexidade',
      ],
    },
    {
      id: 'pge-pe',
      institution: 'Procuradoria Geral do Estado de Pernambuco',
      role: 'Estagiário de Direito',
      badgeType: 'Estagiário',
      period: '06/2023–04/2025',
      bullets: [
        'Suporte técnico-jurídico e processual no Contencioso Cível, sob auxílio da Dra. Inês Canavello',
        'Utilização do sistema SAJ Procuradorias',
        'Gestão administrativa, acompanhamento de processos e elaboração de Requisições de Pequeno Valor (RPVs)',
      ],
    },
    {
      id: 'lab-info-fdr',
      institution: 'Laboratório de Informática da FDR/UFPE (LABIN)',
      role: 'Bolsista ProMulti',
      badgeType: 'Bolsista',
      period: '03/2023–03/2025',
      bullets: [
        'Administração de hardware, software e redes',
        'Suporte técnico e orientação a estudantes na utilização dos equipamentos',
        'Configuração de acessos à rede e gestão de recursos tecnológicos do laboratório',
      ],
    },
    {
      id: 'dp-pe',
      institution: 'Defensoria Pública de Pernambuco',
      role: 'Estagiário Jurídico Voluntário',
      badgeType: 'Estagiário',
      period: '05/2023–07/2023',
      bullets: [
        'Atuação no Núcleo da Fazenda Pública da Capital, sob supervisão da Dra. Juliana Paranhos',
        'Atendimento consultivo e escuta de cidadãos',
        'Triagem documental, redução a termo de demandas e utilização do sistema SOLAR',
        'Suporte à instrução probatória e à estruturação inicial de litígios',
      ],
    },
    {
      id: 'bib-fdr',
      institution: 'Biblioteca Setorial da FDR/UFPE — NACE & Projeto Memória',
      role: 'Bolsista / Analista de Acessibilidade Digital',
      badgeType: 'Bolsista',
      period: '09/2022–11/2022',
      bullets: [
        'Atuação no Núcleo de Acessibilidade (NACE), sob supervisão de Ana Vieira, em cooperação com a REBECA/UFRN',
        'Adaptação e edição de livros, capítulos e artigos em formatos acessíveis com ABBYY FineReader PDF',
        'Apoio ao Projeto Memória junto ao acervo de obras raras da Biblioteca da FDR/UFPE',
      ],
    },
    {
      id: 'pref-recife',
      institution:
        'Prefeitura do Recife — Secretaria de Infraestrutura e Habitação (GGAF)',
      role: 'Estagiário / Analista Processual',
      badgeType: 'Estagiário',
      period: '05/2022–10/2022',
      bullets: [
        'Análise de processos administrativos e fiscais junto ao gabinete da Conselheira Relatora Maria Santos',
        'Elaboração de relatórios circunstanciados, ofícios e minutas de pareceres deliberativos',
        'Apoio à verificação de trâmites de licitações, contratações públicas e revisões administrativas',
      ],
    },
    {
      id: 'lab-oceanografia',
      institution: 'Laboratório de Oceanografia Geológica da UFPE (LABOGEO)',
      role: 'Estagiário',
      badgeType: 'Estagiário',
      period: '2014–2017',
      bullets: ['Apoio à pesquisa de doutorado em Oceanografia de Silvio Eduardo Matos Martins'],
    },
    {
      id: 'revista-to',
      institution: 'Revista Tropical Oceanography / UFPE',
      role: 'Editor Assistente / Webmaster',
      badgeType: 'Editor',
      period: '2012–2014',
      bullets: [
        'Gerenciamento, revisão editorial e atualização de publicações do portal científico',
        'Atuação junto ao Prof. Dr. José Zanon de Oliveira Passavante',
      ],
    },
  ],
  techCategories: [
    {
      title: 'Sistemas jurídicos',
      items: ['PJe', 'SAJ', 'SAJ Procuradorias', 'SOLAR'],
    },
    {
      title: 'Desenvolvimento & Dados',
      items: [
        'TypeScript, React 19 & Next.js 16',
        'Python & SQLite',
        'PowerShell & Automação',
        'Vite, Git, GitHub & Vercel',
      ],
    },
    {
      title: 'IA, Inovação & Hardware',
      items: [
        'Agentes de IA, RAG & MCP',
        'Pipelines Neuro-Simbólicos & Legal Design (ISO 24495-1)',
        'Computação Quântica (pyQPanda)',
        'Arduino, Raspberry Pi & FFmpeg',
      ],
    },
    {
      title: 'Ferramentas & Acessibilidade',
      items: [
        'Microsoft Office, Canva & WordPress',
        'ABBYY FineReader PDF & Materiais Acessíveis',
        'Suporte a usuários e redes',
        'Organização e cruzamento de dados',
      ],
    },
    {
      title: 'Competências jurídicas',
      items: [
        'Pesquisa e redação jurídica',
        'Compliance & Governança',
        'Acompanhamento processual',
        'Organização documental',
      ],
    },
  ],
  githubRepositories: [
    {
      name: 'curriculo-lucas-alves-pereira',
      url: 'https://github.com/luscaalvespereira/curriculo-lucas-alves-pereira',
      description:
        'Currículo Vitae interativo e verificável (https://curriculo-lucas-alves-pereira.vercel.app/) com modos ATS, Memorial Forense, gamificação e verificação oficial SIGAA/UFPE.',
    },
    {
      name: 'LEXORA-Compliance',
      url: 'https://github.com/luscaalvespereira/LEXORA-Compliance',
      description:
        'Assistente de compliance desenvolvido para o HackaLab Glina 2026 (Next.js 16, TypeScript, motor de regras determinístico, citações com versão vigente, abstenção segura e testes contra prompt injection).',
    },
    {
      name: 'radar-tech-recife2.0',
      url: 'https://github.com/luscaalvespereira/radar-tech-recife2.0',
      description:
        'Radar autônomo em Python com persistência SQLite e alertas via Telegram para monitoramento de editais, residências de software, bolsas e hackathons no ecossistema de Recife/PE.',
    },
    {
      name: 'radarvagas-RECIFE',
      url: 'https://github.com/luscaalvespereira/radarvagas-RECIFE',
      description:
        'Plataforma web de geointeligência hiperlocal para mapeamento de oportunidades de emprego no centro do Recife.',
    },
    {
      name: 'ReCircuit',
      url: 'https://github.com/luscaalvespereira/ReCircuit',
      description:
        'Aplicação para economia circular de lixo eletrônico (REEE) conectando catadores a makers, com protocolos seguros para baterias de lítio e registro na Solana Devnet.',
    },
    {
      name: 'Antigravidade-Bridge',
      url: 'https://github.com/luscaalvespereira/Antigravidade-Bridge',
      description:
        'Extensão de navegador (Chrome MV3) com scripts PowerShell para sincronização via API do GitHub.',
    },
    {
      name: 'nextjs-ai-chatbot',
      url: 'https://github.com/luscaalvespereira/nextjs-ai-chatbot',
      description:
        'Aplicação conversacional baseada no template Chat SDK (Next.js e Vercel AI SDK).',
    },
    {
      name: 'luscaalvespereira.github.io',
      url: 'https://github.com/luscaalvespereira/luscaalvespereira.github.io',
      description:
        'Código-fonte deste portfólio profissional em React, TypeScript e Vite publicado no GitHub Pages.',
    },
  ],
  education: {
    primary: [
      {
        degree: 'Bacharelado em Direito (Colação em 29/07/2026 · MC 8,51 · CR 7,85)',
        institution:
          'Universidade Federal de Pernambuco — Faculdade de Direito do Recife (CCJ) · 4.140h integralizadas (240h de atividades autônomas, incluindo 45h de representação de turma e 79h de extensão)',
        period: '2020.1–2026.1',
      },
      {
        degree: 'Aluno Especial — Disciplinas Isoladas de Pós-Graduação em Direito (CR 4.0 · 90h)',
        institution:
          'PPGD/CCJ/UFPE (Transformações do Direito Público) — DI1085: Análise Crítica das Épocas Constitucionais, Manifestações Sociais e Controle de Constitucionalidade (60h, Nota A) e DI1096: Direito Comparado Decolonial — Diálogos Interculturais Brasil e Chile (30h, Nota A)',
        period: '2024.2',
      },
      {
        degree: 'Ensino Médio',
        institution: 'Colégio da Polícia Militar de Pernambuco',
        period: '2009–2011',
      },
    ],
    nonCompleted: [
      {
        course: 'Oceanografia',
        institution:
          'Universidade Federal de Pernambuco — estudos em ciências do mar com atuação prática no LABOGEO e na Revista Tropical Oceanography',
      },
      {
        course: 'Gestão Ambiental',
        institution:
          'Instituto Federal de Pernambuco — estudos interdisciplinares e base técnica socioambiental',
      },
    ],
    complementary: [
      'Ideathon P&D 2026 (2º Lugar — CapibaQuest) | 16º Congresso Brasileiro de P&D em Design (CESAR School / Porto Digital / SECTI-PE)',
      'HackaLab Glina 2026 | Desafio 07 — Compliance em português (Time Lexora)',
      'DevFest Recife 2026 | Google Developer Groups (GDG Recife)',
      'HackAPrompt 2.0 & DIO — Formação e Desafios em IAs Generativas',
      'Curso de Extensão: Minicurso de Litigância Estratégica Antirracista (PROEXC/UFPE, 2026)',
      'Seminário: Neoconservadorismo, Democracia e Direitos Humanos (PROEXC/UFPE, 2026)',
      'Curso de Extensão: Comunicação Não Violenta (CNV) na Prática Forense e Comunitária (PROEXC/UFPE, 2026)',
      'Curso de Extensão: Metodologia da Pesquisa em Direito Internacional (PROEXC/UFPE, 2024)',
      'Curso de Extensão: Justiça Indígena e Proteção Territorial (PROEXC/UFPE, 2024)',
      'Curso de Extensão: Direito à Cidade, Propriedade e Moradia Popular (PROEXC/UFPE, 2024)',
      'Aula Magna: Constituição, Direitos Étnicos e Povos Originários (FDR/UFPE)',
      'Seminário de Crítica Marxista da Faculdade de Direito do Recife',
      'Bell Hooks e a teoria feminista, com Kilza Pascoal',
      'Escrita Científica e Raciocínio Computacional com Inteligência Artificial',
    ],
  },
  researchAndExtension: [
    {
      id: 'capibaquest-pd-2026',
      title: 'Ideathon P&D 2026 — 2º Lugar com CapibaQuest',
      period: 'Novembro de 2026',
      bullets: [
        'Conquista do 2º lugar no Ideathon do 16º Congresso Brasileiro de Pesquisa e Desenvolvimento em Design (CESAR School, SECTI-PE e Porto Digital, Recife/PE).',
        'Desenvolvimento e apresentação final da solução CapibaQuest voltada aos desafios de inovação e sustentabilidade do edital P&D 2026.',
      ],
    },
    {
      id: 'hackalab-glina-2026',
      title: 'HackaLab Glina 2026 — Lexora Compliance',
      period: 'Dezembro de 2026',
      bullets: [
        'Desenvolvimento do sistema Lexora Compliance (Desafio 07 — Compliance em português) com pipeline neuro-simbólico, citações verificáveis e Legal Design (ISO 24495-1).',
        'Avaliação automatizada com métricas, abstenção segura e testes de segurança contra prompt injection.',
      ],
    },
    {
      id: 'recircuito-produto',
      title: 'ReCircuito (EcoHardware Link) — Produto em Desenvolvimento',
      period: '2026 (em desenvolvimento)',
      bullets: [
        'Produto e protótipo em desenvolvimento voltado à mineração urbana e logística reversa de lixo eletrônico (REEE), conectando cooperativas, makers e instituições de ensino.',
        'Arquitetura com rastreabilidade digital de lotes, aderência regulatória ambiental e integração com hardware embarcado (RP2040).',
      ],
    },
    {
      id: 'pesquisa-litigancia-climatica',
      title: 'Pesquisa Jurídica Avançada — Litigância Climática e Governança Ambiental',
      period: '2026',
      bullets: [
        'Projeto de pesquisa e sistematização teórico-empírica sobre litigância climática global, proteção constitucional ambiental e governança diante de eventos extremos.',
      ],
    },
    {
      id: 'pesquisa-superendividamento',
      title: 'Pesquisa Jurídica Independente — Superendividamento e Proteção do Consumidor',
      period: '2024',
      bullets: [
        'Projeto de pesquisa e estudo jurídico aprofundado sobre superendividamento, mínimo existencial e tratamento de vulnerabilidades consumeristas.',
      ],
    },
    {
      id: 'pesquisa-climatelaw',
      title: 'Pesquisa PROPESQI/UFPE — CLIMATELAW (PIB1839-2024)',
      period: '15/09/2024–31/08/2025',
      bullets: [
        'Colaborador oficial na pesquisa "CLIMATELAW: o Direito como ferramenta de resiliência e adaptação a eventos meteorológicos e hidrológicos extremos sob os efeitos das mudanças climáticas" (Profa. Dra. Virgínia de Carvalho Leal · Código SIGAA: 6e58855dd8).',
      ],
    },
    {
      id: 'pesquisa-trab-tech',
      title: 'Pesquisa PROPESQI/UFPE — IA, Algoritmos e Direito do Trabalho (PIB2644-2025)',
      period: '01/01/2025–31/12/2025',
      bullets: [
        'Colaborador oficial na pesquisa "Impactos da Revolução Informacional e do Desenvolvimento Tecnológico no Direito do Trabalho" (Prof. Dr. Carlo Cosentino da Silveira e Silva · Código SIGAA: ac5cdf8598).',
      ],
    },
    {
      id: 'pesquisa-historia-trab',
      title: 'Pesquisa PROPESQI/UFPE — Escola do Recife e Direito do Trabalho (PIB2630-2025)',
      period: '01/01/2025–31/12/2025',
      bullets: [
        'Colaborador oficial na pesquisa "No rastro da história do Direito Brasileiro do Trabalho: resgate e contemporaneidade dos pensamentos de Tobias Barreto de Menezes, Joaquim Pimenta e Luiz Pinto Ferreira" (Prof. Dr. Hugo Cavalcanti Melo Filho · Código SIGAA: 6c9c79e75a).',
      ],
    },
    {
      id: 'pesquisa-ciani-dh',
      title: 'Pesquisa FDR/UFPE — Direitos Humanos, Teoria Crítica e Relações Étnico-Raciais',
      period: '2023–2024',
      bullets: [
        'Pesquisador colaborador sob coordenação da Profa. Dra. Ciani Sueli das Neves (DTGDDP/FDR/UFPE).',
      ],
    },
    {
      id: 'pibic-2025-2026',
      title: 'PIBIC — Iniciação Científica em Direito Ambiental e Agroecologia (UFPE)',
      period: '2025–2026',
      bullets: [
        'Pesquisa científica sobre Direito Ambiental, mudanças climáticas, racismo ambiental e agroecologia.',
        'Elaboração de relatórios parciais/finais e Trabalho de Conclusão de Curso (TCC) aprovado em 2026.',
      ],
    },
    {
      id: 'mon-tcc',
      title: 'Monitor Bolsista de Projeto de TCC (INT0067) — UFPE',
      period: '2025.2 (144h)',
      bullets: ['Monitoria bolsista coordenada pela Prof.ª Fabiola Albuquerque Lobo (CCJ/UFPE).'],
    },
    {
      id: 'mon-dima',
      title: 'Monitor de Direito Internacional do Meio Ambiente (PE506) — UFPE',
      period: '2024.2–2025.1 (360h)',
      bullets: ['Monitoria aprovada em processo seletivo em 2024.2 (216h) e 2025.1 (144h), sob coordenação da Prof.ª Virginia de Carvalho Leal.'],
    },
    {
      id: 'const-2',
      title: 'Monitor Bolsista de Direito Constitucional 2 — UFPE',
      period: '2023.2 (216h)',
      bullets: ['Monitoria bolsista coordenada pela Prof.ª Ciani Sueli das Neves (CCJ/UFPE).'],
    },
    {
      id: 'teoria-const',
      title: 'Monitor de Teoria da Constituição — UFPE',
      period: '2022–2023',
    },
    {
      id: 'najup',
      title: 'NAJUP — Núcleo de Assessoria Jurídica Popular da FDR/UFPE',
      period: '10/2023–07/2026',
      bullets: [
        'Atendimento jurídico popular e mediação de conflitos',
        'Acompanhamento de campo em comunidades periféricas e movimentos sociais',
        'Mapeamento de conflitos, defesa de direitos territoriais e estratégias extrajudiciais',
      ],
    },
    {
      id: 'ext-doras',
      title: 'Doras: Diálogos, Oportunidades, Raça e Acesso Social — PROEXC/UFPE',
      period: '03/2026–02/2028',
      bullets: ['Membro da equipe executora em projeto de extensão voltado às relações étnico-raciais, combate ao racismo estrutural e formação de lideranças no CCJ/UFPE.'],
    },
    {
      id: 'ext-agroecologia',
      title: 'Agroecologia, Soberania Alimentar e Direitos dos Povos Indígenas — PROEXC/UFPE',
      period: '01/2026–12/2026',
      bullets: ['Membro da equipe executora em pesquisa-ação com povos indígenas de Pernambuco (Xukuru, Kapinawá).'],
    },
    {
      id: 'ext-sepex',
      title: 'I SEPEX-FDR (Semana de Ensino, Pesquisa e Extensão)',
      period: 'Abril de 2024',
      bullets: ['Apresentador de trabalho científico sobre extensão universitária e acesso à justiça na Faculdade de Direito do Recife.'],
    },
    {
      id: 'asidh',
      title: 'aSIDH — Acesso ao Sistema Interamericano de Direitos Humanos',
      period: '2022–2026',
      bullets: ['Participação como membro em projeto de extensão da UFPE.'],
    },
    {
      id: 'labadi',
      title: 'LABADI — Liga Acadêmica Brasileira de Antropologia e Direito Indígena',
      period: '2022–2026',
      bullets: ['Membro e integrante da coordenação.'],
    },
    {
      id: 'menino-crescer',
      title: 'Projeto Menino Crescer',
      period: '2021–2026',
      bullets: ['Experiência como assistente jurídico.'],
    },
    {
      id: 'oab-pe',
      title: 'OAB Pernambuco — Comitê de Relações Estudantis',
      bullets: ['Membro colaborador desde outubro de 2022, conforme perfil fornecido.'],
      note: 'Não afirma continuidade atual do vínculo.',
    },
    {
      id: 'saj-presidencia',
      title:
        'Programa Vivências SAJ 2025 — Casa Civil da Presidência da República',
      period: 'Maio de 2025',
      bullets: [
        'Selecionado nacionalmente entre os 8 estudantes do Brasil para imersão em Brasília/DF.',
        'Atividades institucionais sobre técnica legislativa, notas técnicas, pareceres, análise normativa, políticas públicas e governança federal.',
      ],
    },
  ],
  languages: [
    {
      language: 'Português',
      description: 'compreende, fala, lê e escreve bem.',
    },
    {
      language: 'Inglês',
      description: 'compreende, fala, lê e escreve pouco.',
    },
    {
      language: 'Espanhol',
      description: 'compreensão e leitura razoáveis; fala e escrita limitadas.',
    },
  ],
  contact: {
    location: 'Recife, Pernambuco, Brasil',
    institutionalEmail: 'lucas.alvespereira@ufpe.br',
    personalEmail: 'lucas.alves.pereira.icm.lp@gmail.com',
    githubUrl: 'https://github.com/luscaalvespereira',
    linkedinUrl: 'https://www.linkedin.com/in/lucas---alves---pereira',
    lattesUrl: 'http://lattes.cnpq.br/8090095802844326',
    citationName: 'PEREIRA, L. A.',
    lattesId: '8090095802844326',
  },
}
