/**
 * ═══════════════════════════════════════════════════════════
 * PORTFOLIO CONFIG — js/config.js
 *
 * This is the SINGLE source of truth for all portfolio content.
 * Edit this file to completely customize the portfolio — no
 * need to touch HTML or other JS files.
 * ═══════════════════════════════════════════════════════════
 */

const CONFIG = {

  /* ─────────────────────────────────────────
     SITE META
     Used for <title>, Open Graph, Twitter Card, etc.
  ───────────────────────────────────────── */
  meta: {
    title:        'Thomás Müller — Desenvolvedor Web',
    description:  'Desenvolvedor Web com experiência em front-end e back-end, criando aplicações organizadas, escaláveis e funcionais.',
    author:       'Thomás Augusto Müller Nunes',
    url:          'https://tthomasmuller.github.io/devfolio',
    ogImage:      'assets/og-image.png',
    twitterHandle: '@thomasmullernunes',
  },

  /* ─────────────────────────────────────────
     NAVIGATION
  ───────────────────────────────────────── */
  nav: {
    logo: {
      initials: 'TM',             // Shown in the logo mark text
      href:     '#hero',
    },
    links: [
      { label: 'Sobre',        href: '#about'        },
      { label: 'Habilidades',  href: '#skills'       },
      { label: 'Projetos',     href: '#projects'     },
      { label: 'Experiência',  href: '#experience'   },
      { label: 'Contato',      href: '#contact'      },
    ],
  },

  /* ─────────────────────────────────────────
     HERO
  ───────────────────────────────────────── */
  hero: {
    badge:       'Disponível para novos projetos',
    greeting:    "Olá, eu sou",
    name:        'Thomás Müller',

    // Rotating titles for the typing animation
    titles: [
      'Desenvolvedor Web',
      'Desenvolvedor .NET',
      'Full-Stack Developer',
      'Solucionador de Problemas',
    ],

    description: 'Desenvolvedor Web com 1 ano de experiência, atuando tanto no front-end quanto no back-end. Focado em criar aplicações organizadas, escaláveis e funcionais.',

    // Avatar image (replace with actual photo path)
    avatar:    'assets/avatar-placeholder.svg',
    avatarAlt: 'Foto de perfil de Thomás Müller',

    cta: [
      { label: 'Ver Meu Trabalho',   href: '#projects', style: 'primary' },
      { label: 'Entre em Contato',   href: '#contact',  style: 'outline' },
    ],

    stats: [
      { value: '1+',  label: 'Anos de Experiência', icon: '⚡' },
      { value: '10+', label: 'Projetos Entregues',  icon: '🚀' },
    ],
  },

  /* ─────────────────────────────────────────
     ABOUT
  ───────────────────────────────────────── */
  about: {
    image:    'assets/about-placeholder.svg',
    imageAlt: 'Thomás Müller trabalhando',

    paragraphs: [
      "Sou desenvolvedor Web com 1 ano de experiência, atuando tanto no front-end quanto no back-end. Tenho conhecimento em HTML e CSS para estruturação e estilização de interfaces, além de JavaScript e Node.js para desenvolvimento de APIs REST, integrações com bancos de dados e implementação de regras de negócio.",
      "Atualmente trabalho na DOC SERVICE IT SOLUTIONS desenvolvendo soluções sob medida para outsourcing de impressão, onde atuo com .NET e desenvolvimento web. Também trabalho como freelancer na UNFOLDING.CX, criando soluções customizadas para diversos clientes.",
      "Busco criar aplicações organizadas, escaláveis e funcionais. Possuo perfil ágil, facilidade de adaptação a novas tecnologias e bom relacionamento interpessoal, contribuindo de forma produtiva em equipe e focado na entrega de resultados consistentes.",
    ],

    highlights: [
      { value: '1+',   label: 'Anos de experiência'    },
      { value: '10+',  label: 'Projetos entregues'   },
      { value: '2',  label: 'Empresas'        },
      { value: '100%', label: 'Remoto'      },
    ],

    resumeUrl:   'curriculotm.pdf',
    resumeLabel: 'Baixar Currículo',
  },

  /* ─────────────────────────────────────────
     SKILLS
  ───────────────────────────────────────── */
  skills: {
    categories: [
      {
        name: 'Frontend',
        icon: '🎨',
        items: [
          { name: 'HTML',        icon: '🌐' },
          { name: 'CSS',         icon: '🎨' },
          { name: 'JavaScript',  icon: '⚡' },
          { name: 'React',       icon: '⚛️' },
          { name: 'Responsive',  icon: '📱' },
        ],
      },
      {
        name: 'Backend',
        icon: '⚙️',
        items: [
          { name: 'Node.js',     icon: '🟢' },
          { name: '.NET',        icon: '🔷' },
          { name: 'C#',          icon: '💜' },
          { name: 'REST APIs',   icon: '🔗' },
          { name: 'Web Services', icon: '🌐' },
          { name: 'SQL',         icon: '🗄️' },
        ],
      },
      {
        name: 'Ferramentas',
        icon: '🛠️',
        items: [
          { name: 'Git',         icon: '📦' },
          { name: 'GitHub',      icon: '🐙' },
          { name: 'VS Code',     icon: '💻' },
          { name: 'Visual Studio', icon: '🟣' },
        ],
      },
      {
        name: 'Práticas',
        icon: '📐',
        items: [
          { name: 'Agile',         icon: '🔄' },
          { name: 'Clean Code',    icon: '✨' },
          { name: 'Versionamento', icon: '🔖' },
          { name: 'Documentação',  icon: '📝' },
          { name: 'Performance',   icon: '⚡' },
          { name: 'Escalabilidade', icon: '📈' },
        ],
      },
    ],
  },

  /* ─────────────────────────────────────────
     PROJECTS
  ───────────────────────────────────────── */
  projects: {
    // Filter categories — must match tags used in projects
    filters: ['Todos', 'Web App', 'API', 'Automação', 'Web Service'],

    items: [
      {
        title:       'Sistema de Gestão Web',
        description: 'Sistema web completo para gestão de dados com interface responsiva, autenticação de usuários e painel administrativo.',
        image:       'assets/project-1-placeholder.svg',
        imageAlt:    'Screenshot do sistema de gestão',
        tags:        ['HTML', 'CSS', 'JavaScript', 'Node.js'],
        category:    'Web App',
        featured:    true,
        badge:       'Destaque',
        links: {
          demo:   'https://example.com',
          github: 'https://github.com',
        },
      },
      {
        title:       'API REST - Integração de Dados',
        description: 'API robusta desenvolvida para integração entre sistemas, com autenticação JWT, validação de dados e documentação completa.',
        image:       'assets/project-2-placeholder.svg',
        imageAlt:    'Diagrama da API REST',
        tags:        ['Node.js', 'Express', 'SQL', 'REST API'],
        category:    'API',
        featured:    true,
        badge:       null,
        links: {
          demo:   null,
          github: 'https://github.com',
        },
      },
      {
        title:       'Sistema de Automação de Processos',
        description: 'Ferramenta de automação desenvolvida em .NET para geração de relatórios automáticos e processamento de dados em lote.',
        image:       'assets/project-3-placeholder.svg',
        imageAlt:    'Interface de automação',
        tags:        ['.NET', 'C#', 'SQL', 'Windows Service'],
        category:    'Automação',
        featured:    false,
        badge:       null,
        links: {
          demo:   null,
          github: null,
        },
      },
      {
        title:       'Portfólio Pessoal Moderno',
        description: 'Site de portfólio responsivo com design moderno, animações suaves e otimizado para performance e SEO.',
        image:       'assets/project-4-placeholder.svg',
        imageAlt:     'Screenshot do portfólio',
        tags:        ['HTML', 'CSS', 'JavaScript', 'Responsive'],
        category:    'Web App',
        featured:    false,
        badge:       null,
        links: {
          demo:   'https://example.com',
          github: 'https://github.com',
        },
      },
      {
        title:       'Serviço de Integração de APIs',
        description: 'Web service para integração com APIs externas, com sistema de retry, cache e monitoramento de saúde.',
        image:       'assets/project-5-placeholder.svg',
        imageAlt:    'Diagrama de arquitetura',
        tags:        ['.NET', 'Web Service', 'API', 'SQL'],
        category:    'Web Service',
        featured:    false,
        badge:       null,
        links: {
          demo:   null,
          github: null,
        },
      },
      {
        title:       'Dashboard de Monitoramento',
        description: 'Dashboard interativo para visualização de métricas em tempo real, com gráficos dinâmicos e filtros personalizados.',
        image:       'assets/project-6-placeholder.svg',
        imageAlt:    'Screenshot do dashboard',
        tags:        ['JavaScript', 'HTML', 'CSS', 'Charts'],
        category:    'Web App',
        featured:    false,
        badge:       null,
        links: {
          demo:   'https://example.com',
          github: 'https://github.com',
        },
      },
    ],

    moreUrl: 'https://www.linkedin.com/in/thomasmullernunes/',
    moreLabel: 'Ver mais no LinkedIn',
  },

  /* ─────────────────────────────────────────
     EXPERIENCE
  ───────────────────────────────────────── */
  experience: {
    items: [
      {
        role:        'Desenvolvedor Web',
        company:     'DOC SERVICE IT SOLUTIONS',
        period:      '01/2025 — Atualmente',
        location:    'Santo Antônio da Patrulha, RS',
        description: 'Desenvolvimento e manutenção de sites e sistemas web com foco em performance, usabilidade e escalabilidade.',
        achievements: [
          'Desenvolvimento e manutenção de sites e sistemas web com foco em performance, usabilidade e escalabilidade',
          'Criação, estruturação e otimização de APIs robustas e bem documentadas',
          'Integração eficiente com APIs externas, garantindo segurança e alta confiabilidade',
          'Implementação de regras de negócio complexas com código limpo e organizado',
          'Versionamento com Git, mantendo histórico consistente e colaboração eficiente',
          'Modelagem e integração com bancos de dados, assegurando integridade e performance',
        ],
        tags: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'APIs REST', 'Git'],
      },
      {
        role:        'Desenvolvedor .NET',
        company:     'DOC SERVICE IT SOLUTIONS',
        period:      '03/2024 — 12/2024',
        location:    'Santo Antônio da Patrulha, RS',
        description: 'Desenvolvimento de soluções sob medida para outsourcing de impressão.',
        achievements: [
          'Desenvolvimento de rotinas para leitura, escrita, conversão e validação de arquivos e dados',
          'Automação de processos, incluindo geração de relatórios e integrações entre sistemas',
          'Criação e manutenção de serviços back-end (Windows Services e Web Services)',
          'Desenvolvimento de agentes de coleta de informações para multifuncionais',
        ],
        tags: ['.NET', 'C#', 'Windows Services', 'Web Services', 'SQL'],
      },
      {
        role:        'Desenvolvedor Web Freelancer',
        company:     'UNFOLDING.CX',
        period:      '01/2026 — Atualmente',
        location:    'Pelotas, RS (Remoto)',
        description: 'Desenvolvimento de soluções customizadas para diversos clientes.',
        achievements: [
          'Desenvolvimento e manutenção de sites e sistemas web com foco em performance',
          'Criação e otimização de APIs robustas e bem documentadas',
          'Integração eficiente com APIs externas, garantindo segurança',
          'Automação de processos e garantia de boas práticas',
        ],
        tags: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'APIs'],
      },
    ],
  },

  /* ─────────────────────────────────────────
     TESTIMONIALS
  ───────────────────────────────────────── */
  testimonials: {
    items: [
      {
        text:    "Working with Alex was an absolute pleasure. They delivered a pixel-perfect implementation ahead of schedule and the code quality was exceptional — clean, documented, and easy to extend.",
        name:    'Jordan Lee',
        role:    'CTO',
        company: 'Streamline Labs',
        avatar:  'assets/avatar-1.svg',
        stars:   5,
      },
      {
        text:    "Alex has a rare combination of design sensibility and engineering rigour. They completely transformed our dashboard from a prototype into a production-grade product. Highly recommend.",
        name:    'Priya Nair',
        role:    'Head of Product',
        company: 'Beacon Commerce',
        avatar:  'assets/avatar-2.svg',
        stars:   5,
      },
      {
        text:    "We brought Alex in to help us ship our MVP and they exceeded every expectation. Not only did they write great code — they also helped us think through the architecture more clearly.",
        name:    'Marcus Webb',
        role:    'Founder & CEO',
        company: 'Orbit Systems',
        avatar:  'assets/avatar-3.svg',
        stars:   5,
      },
      {
        text:    "Alex is the kind of developer every team wants. They collaborate well, communicate clearly, and consistently deliver high-quality work. We're already planning our next engagement.",
        name:    'Simone Torres',
        role:    'Engineering Manager',
        company: 'Nexus Digital',
        avatar:  'assets/avatar-4.svg',
        stars:   5,
      },
      {
        text:    "The performance improvements Alex delivered were beyond what we thought possible. They reduced our LCP from 4.2s to under 800ms. A genuine expert in web performance.",
        name:    'Kai Yoshida',
        role:    'Lead Engineer',
        company: 'Meridian Maps',
        avatar:  'assets/avatar-5.svg',
        stars:   5,
      },
      {
        text:    "I've worked with many freelancers over the years, and Alex stands out. They ask the right questions, understand business context, and build solutions that last. Will work with them again.",
        name:    'Dana Okafor',
        role:    'VP of Engineering',
        company: 'Velocity Health',
        avatar:  'assets/avatar-6.svg',
        stars:   5,
      },
    ],
  },

  /* ─────────────────────────────────────────
     CONTACT
  ───────────────────────────────────────── */
  contact: {
    heading:     "Vamos construir algo juntos",
    description: "Tem um projeto em mente ou quer discutir uma oportunidade? Adoraria ouvir de você. Normalmente respondo em até 24 horas.",

    // Replace formEndpoint with your form backend (Formspree, Netlify Forms, etc.)
    formEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',

    links: [
      {
        label: 'Email',
        value: 'mullernunest@gmail.com',
        href:  'mailto:mullernunest@gmail.com',
        icon:  'mail',
      },
      {
        label: 'LinkedIn',
        value: 'linkedin.com/in/thomasmullernunes',
        href:  'https://www.linkedin.com/in/thomasmullernunes/',
        icon:  'linkedin',
      },
      {
        label: 'Telefone',
        value: '(51) 99958-4563',
        href:  'tel:+5551999584563',
        icon:  'mail',
      },
    ],
  },

  /* ─────────────────────────────────────────
     SOCIAL LINKS (used in Hero & Footer)
  ───────────────────────────────────────── */
  social: [
    { label: 'LinkedIn',  href: 'https://www.linkedin.com/in/thomasmullernunes/', icon: 'linkedin' },
    { label: 'Email',     href: 'mailto:mullernunest@gmail.com',  icon: 'mail'  },
  ],

  /* ─────────────────────────────────────────
     FOOTER
  ───────────────────────────────────────── */
  footer: {
    tagline:   'Construindo a web, um pixel de cada vez.',
    copyright: `© ${new Date().getFullYear()} Thomás Müller. Todos os direitos reservados.`,
  },

  /* ─────────────────────────────────────────
     THEME
  ───────────────────────────────────────── */
  theme: {
    default: 'dark', // 'dark' | 'light'
  },

};

// Freeze to prevent accidental mutation
Object.freeze(CONFIG);
