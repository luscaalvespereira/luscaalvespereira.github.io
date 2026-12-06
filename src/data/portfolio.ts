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

export interface ProductItem {
  id: string
  name: string
  category: string
  badge: string
  problem: string
  solution: string
  stack: string[]
  liveUrl?: string
  repoUrl?: string
}

export interface ServiceItem {
  id: string
  title: string
  summary: string
  deliverables: string[]
}

export interface TechCategory {
  title: string
  items: string[]
}

export interface TrustPillar {
  label: string
  title: string
  description: string
}

export interface ContactData {
  location: string
  availability: string
  mei: string
  institutionalEmail: string
  personalEmail: string
  githubUrl: string
  linkedinUrl: string
  youtubeUrl: string
  cvUrl: string
  lattesUrl: string
}

export interface PortfolioData {
  pageTitle: string
  navItems: NavItem[]
  hero: HeroData
  valueProposition: {
    lead: string
    body: string
    pillars: { title: string; detail: string }[]
    tags: string[]
  }
  products: ProductItem[]
  services: ServiceItem[]
  techCategories: TechCategory[]
  trustPillars: TrustPillar[]
  contact: ContactData
}

export const portfolioData: PortfolioData = {
  pageTitle: 'Lucas Alves Pereira | Produtos, Tecnologia & Soluções Jurídico-Digitais',
  navItems: [
    { id: 'valor', label: 'Por que contratar' },
    { id: 'produtos', label: 'O que criei' },
    { id: 'servicos', label: 'Serviços' },
    { id: 'tecnologia', label: 'Saberes & Stack' },
    { id: 'base', label: 'Credenciais' },
    { id: 'contato', label: 'Contratar' },
  ],
  hero: {
    initials: 'LAP',
    name: 'Lucas Alves Pereira',
    subtitle: 'Produtos digitais, pensamento holístico e resolução de problemas.',
    identification: 'Desenvolvedor · Legal Tech & IA · Bacharel em Direito (UFPE) · MEI Ativo',
    presentation:
      'Transformo problemas complexos — jurídicos, operacionais ou de dados — em software funcional, automações inteligentes e produtos prontos para uso. Você não contrata apenas código ou parecer: contrata quem entende a regra, enxerga o sistema inteiro e entrega a solução funcionando.',
    githubUrl: 'https://github.com/luscaalvespereira',
  },
  valueProposition: {
    lead: 'Visão sistêmica de quem domina a <em>regra do jogo</em> e sabe construir a <em>ferramenta</em>.',
    body: 'A maioria dos profissionais enxerga só metade do problema: quem programa nem sempre entende regulação, risco jurídico e fluxo institucional; quem é do Direito raramente sabe automatizar, estruturar bancos de dados ou colocar uma aplicação em produção. Minha entrega une essas duas pontas — com bagagem prática no setor público, pesquisa científica e engenharia de software — para reduzir retrabalho, eliminar gargalos manuais e gerar ativos digitais reais.',
    pillars: [
      {
        title: 'Diagnóstico holístico da raiz do problema',
        detail: 'Mapeio o contexto humano, jurídico e operacional antes de escrever uma linha de código, evitando soluções que não funcionam na vida real.',
      },
      {
        title: 'Da ideia ao deploy em produção',
        detail: 'Construo front-end, back-end, scripts de automação, bancos de dados e publicação em nuvem (Vercel / GitHub) com foco em resultado prático.',
      },
      {
        title: 'Segurança, acessibilidade e conformidade nativas',
        detail: 'Aplicações já nascem alinhadas à LGPD, guardrails contra falhas de IA, clareza textual (ISO 24495-1) e acessibilidade digital (LBI).',
      },
    ],
    tags: ['Resolução de problemas', 'Full-Stack & IA', 'Legal Tech & Compliance', 'Entrega Ponta a Ponta'],
  },
  products: [
    {
      id: 'lexora-compliance',
      name: 'LEXORA Compliance',
      category: 'IA & Legal Tech',
      badge: 'HackaLab Glina 2026',
      problem: 'Equipes perdem tempo interpretando normas internas extensas e modelos de IA genéricos inventam respostas sem base documental.',
      solution: 'Assistente de compliance em português claro com motor determinístico de regras, citação obrigatória de item e versão vigente, abstenção segura quando falta evidência e bateria automatizada de testes contra prompt injection.',
      stack: ['Next.js 16', 'TypeScript', 'Motor de Regras', 'Legal Design ISO 24495-1', 'Vitest / Python'],
      repoUrl: 'https://github.com/luscaalvespereira/LEXORA-Compliance',
    },
    {
      id: 'capibaquest',
      name: 'CapibaQuest',
      category: 'Produto & Gamificação Urbana',
      badge: '2º Lugar · Ideathon P&D 2026',
      problem: 'Falta de engajamento prático e conexão entre cidadãos, cultura local, mobilidade e desafios urbanos no Recife.',
      solution: 'Jogo presencial e experiência gamificada no Recife com pesquisa local, GDD estruturado, trilhas urbanas e integração conceitual com a moeda social Capiba — premiado com o 2º lugar no Ideathon P&D 2026 (CESAR School / Porto Digital / SECTI-PE).',
      stack: ['Game Design (GDD)', 'JavaScript', 'Pesquisa de Campo', 'Prototipagem Rápida'],
    },
    {
      id: 'radar-tech-recife',
      name: 'Radar Tech Recife 2.0',
      category: 'Inteligência Territorial & Automação',
      badge: 'Em Produção (Vercel)',
      problem: 'Editais de inovação, bolsas, residências de software e hackathons ficam espalhados em dezenas de portais e passam batidos.',
      solution: 'Pipeline autônomo em Python que monitora Porto Digital, CESAR, O NERD, Sympla e SECTI-PE, pontua oportunidades por relevância heurística, grava histórico em SQLite e dispara alertas instantâneos no Telegram.',
      stack: ['Python', 'SQLite', 'Telegram Bot API', 'Web Scraping', 'Vercel'],
      liveUrl: 'https://radar-tech-recife2-0-1i44.vercel.app',
      repoUrl: 'https://github.com/luscaalvespereira/radar-tech-recife2.0',
    },
    {
      id: 'radarvagas-recife',
      name: 'RadarVagas Recife',
      category: 'Geointeligência & Empregabilidade',
      badge: 'Em Produção (Vercel)',
      problem: 'Candidatos e recrutadores locais não conseguem visualizar oportunidades por proximidade geográfica e tempo real de deslocamento.',
      solution: 'Plataforma de geointeligência hiperlocal para o centro do Recife (raio de 15 minutos) com modelagem espacial PostgreSQL/PostGIS e pitch deck executivo interativo.',
      stack: ['HTML5', 'PostgreSQL + PostGIS', 'Geointeligência', 'Vercel'],
      liveUrl: 'https://radarvagas-recife.vercel.app',
      repoUrl: 'https://github.com/luscaalvespereira/radarvagas-RECIFE',
    },
    {
      id: 'veritas-natty',
      name: 'VeritasNatty (Audit & Shield)',
      category: 'Segurança em IA & Privacidade',
      badge: 'Em Produção (Vercel)',
      problem: 'Uso de ferramentas de IA sem controle de privacidade, exposição de dados pessoais e vulnerabilidades de prompt.',
      solution: 'Aplicação 100% client-side (Privacy by Design) com filtros determinísticos (Bloom), controles inspirados no OWASP LLM Top 10, CLI forense em Python e aderência à LGPD / PL 2338.',
      stack: ['JavaScript SPA', 'Python CLI', 'OWASP LLM', 'LGPD / Privacy by Design', 'CI/CD'],
      liveUrl: 'https://lab-natty-or-not-blue.vercel.app',
      repoUrl: 'https://github.com/luscaalvespereira/lab-natty-or-not',
    },
    {
      id: 'recircuit',
      name: 'ReCircuito (EcoHardware Link)',
      category: 'Economia Circular & Hardware',
      badge: 'Produto em Desenvolvimento',
      problem: 'Lixo eletrônico com silício funcional é triturado ou descartado de forma insegura, enquanto makers e escolas enfrentam alto custo de peças.',
      solution: 'Aplicação estilo swipe conectando catadores de REEE a makers, com protocolos de manuseio seguro de baterias de lítio e registro auditável de reuso circular na Solana Devnet + hardware RP2040.',
      stack: ['JavaScript', 'Solana Devnet', 'Hardware RP2040', 'Logística Reversa'],
      repoUrl: 'https://github.com/luscaalvespereira/ReCircuit',
    },
    {
      id: 'antigravity-bridge',
      name: 'Antigravity Bridge & Ecossistema IA',
      category: 'Produtividade & Engenharia de Agentes',
      badge: 'Extensão Chrome MV3 + CLI/SDK',
      problem: 'Conhecimento, scripts e fluxos de trabalho ficam fragmentados entre máquinas e sessões de IA sem padronização.',
      solution: 'Extensão Chrome Manifest V3 integrada a scripts PowerShell e API do GitHub para sincronização de contexto entre computadores, além de arquitetura própria de automação com CLIs, SDKs em Python, specs MCP e testes automatizados.',
      stack: ['Chrome MV3', 'PowerShell', 'Python', 'GitHub API', 'MCP'],
      repoUrl: 'https://github.com/luscaalvespereira/Antigravidade-Bridge',
    },
    {
      id: 'curriculo-interativo',
      name: 'Currículo Vitae Interativo & Verificável',
      category: 'Produto Web & Acessibilidade',
      badge: 'Em Produção (Vercel)',
      problem: 'Currículos estáticos em PDF não permitem auditoria rápida de documentos nem adaptação para diferentes leitores (ATS, gestores ou avaliadores).',
      solution: 'Aplicação React/TypeScript com 3 modos de visualização (1 página ATS-friendly, Memorial Completo e modo interativo), links de verificação oficial SIGAA/UFPE e PWA offline.',
      stack: ['React', 'TypeScript', 'Vite', 'PWA', 'Acessibilidade'],
      liveUrl: 'https://curriculo-lucas-alves-pereira.vercel.app',
      repoUrl: 'https://github.com/luscaalvespereira/curriculo-lucas-alves-pereira',
    },
  ],
  services: [
    {
      id: 'srv-dev-ia',
      title: 'Desenvolvimento Web, MVPs & Automações com IA',
      summary: 'Criação rápida de sistemas, landing pages de alta conversão, bots de monitoramento e fluxos com IA sob medida para o seu negócio.',
      deliverables: [
        'Aplicações web em React, Next.js, TypeScript e Vite com deploy em produção',
        'Pipelines em Python, web scraping, SQLite e alertas automáticos no Telegram',
        'Assistentes de IA com regras determinísticas, busca documental (RAG) e guardrails',
      ],
    },
    {
      id: 'srv-legal-tech',
      title: 'Legal Tech, Compliance & Clareza Documental',
      summary: 'Estruturação de processos jurídicos/administrativos, adequação regulatória e transformação de textos complexos em fluxos claros.',
      deliverables: [
        'Organização documental, fluxos de prazos e automação de rotinas repetitivas',
        'Adequação à LGPD, matrizes de risco e clareza textual (Legal Design ISO 24495-1)',
        'Adaptação de documentos e acervos digitais para acessibilidade (OCR / LBI)',
      ],
    },
    {
      id: 'srv-dados-ti',
      title: 'Organização de Dados, Suporte Técnico & Infraestrutura',
      summary: 'Saneamento de informações dispersas, apoio técnico operacional e integração entre ferramentas para equipes enxutas.',
      deliverables: [
        'Saneamento e cruzamento de dados públicos ou internos em painéis objetivos',
        'Administração de ferramentas digitais, redes, estações de trabalho e ambientes dev',
        'Prototipagem rápida com hardware embarcado (Arduino / Raspberry Pi) e automação multimídia (FFmpeg)',
      ],
    },
  ],
  techCategories: [
    {
      title: 'Engenharia Web & Dados',
      items: ['TypeScript, React 19 & Next.js 16', 'Python, SQLite & PostgreSQL/PostGIS', 'Vite, Git, GitHub Actions & Vercel', 'PowerShell & Automação de Sistemas'],
    },
    {
      title: 'IA, Segurança & Inovação',
      items: ['Agentes de IA, RAG & MCP', 'Guardrails & OWASP LLM', 'Legal Design (ISO 24495-1) & LGPD', 'Computação Quântica (pyQPanda) & Hardware RP2040'],
    },
    {
      title: 'Saberes Jurídicos & Institucionais',
      items: ['Direito Público, Constitucional & Ambiental', 'Compliance, Técnica Legislativa & RPVs', 'Sistemas PJe, SAJ, SOLAR, SIM & SEI', 'Pesquisa Empírica & Redação Técnica'],
    },
    {
      title: 'Acessibilidade & Comunicação',
      items: ['ABBYY FineReader PDF & Padrões Acessíveis (LBI)', 'Comunicação Técnica & Divulgação (YouTube)', 'Gestão de Ambientes & Suporte a Usuários', 'Canva, WordPress & FFmpeg'],
    },
  ],
  trustPillars: [
    {
      label: 'Formação & Rigor',
      title: 'FDR / UFPE · PPGD · Base Interdisciplinar',
      description: 'Bacharel em Direito pela UFPE (2026, MC 8,51), disciplinas isoladas aprovadas com Conceito A no PPGD/UFPE (CR 4,0) e estudos interdisciplinares em Oceanografia (UFPE) e Gestão Ambiental (IFPE).',
    },
    {
      label: 'Prova de Campo',
      title: 'Justiça, Executivo Federal & Pesquisa',
      description: 'Passagens por MPPE, PGE-PE, DPPE, Prefeitura do Recife e Programa Vivências SAJ na Presidência da República (1 dos 8 selecionados no país), além de 720h de monitoria e projetos na PROPESQI/UFPE.',
    },
    {
      label: 'Histórico Completo',
      title: 'Quer ver certidões, notas e datas?',
      description: 'Todo o detalhamento acadêmico, códigos de validação SIGAA e memorial completo ficam separados no meu Currículo Interativo para consulta direta.',
    },
  ],
  contact: {
    location: 'Recife, Pernambuco, Brasil',
    availability: 'Contratação CLT/PJ, projetos sob demanda e consultoria (MEI CNPJ 69.766.941/0001-37) · Presencial ou 100% Remoto',
    mei: 'MEI CNPJ 69.766.941/0001-37',
    institutionalEmail: 'lucas.alvespereira@ufpe.br',
    personalEmail: 'lucas.alves.pereira.icm.lp@gmail.com',
    githubUrl: 'https://github.com/luscaalvespereira',
    linkedinUrl: 'https://www.linkedin.com/in/lucas---alves---pereira',
    youtubeUrl: 'https://www.youtube.com/@lucas_alves_pereira',
    cvUrl: 'https://curriculo-lucas-alves-pereira.vercel.app/',
    lattesUrl: 'http://lattes.cnpq.br/8090095802844326',
  },
}
