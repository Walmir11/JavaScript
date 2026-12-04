const FALLBACK_PROFILE_DATA = {
    name: 'Walmir Monteiro Neto',
    photo: 'assets/img/photo.jpeg',
    job: 'Desenvolvedor de Software Pleno — Argus Tecnologia',
    location: 'Lagarto - SE, Brasil (Remoto)',
    phone: '(79) 99630-1992',
    email: 'walmirneto1990@gmail.com',
    linkedin: 'https://www.linkedin.com/in/walmir-monteiro-neto/',
    github: 'https://github.com/Walmir11',
    skills: {
        hardSkills: [
            { name: 'Python', logo: 'assets/img/icons/tools/python.svg' },
            { name: 'Django', logo: 'assets/img/icons/tools/django.svg' },
            { name: 'Selenium', logo: 'assets/img/icons/tools/selenium.svg' },
            { name: 'Pandas', logo: 'assets/img/icons/tools/pandas.svg' },
            { name: 'Airflow', logo: 'assets/img/icons/tools/airflow.svg' },
            { name: 'Docker', logo: 'assets/img/icons/tools/docker.svg' },
            { name: 'PostgreSQL / SQL', logo: 'assets/img/icons/tools/postgresql.svg' },
            { name: 'Linux', logo: 'assets/img/icons/tools/linux.svg' },
            { name: 'JavaScript', logo: 'assets/img/icons/tools/javascript.svg' },
            { name: 'React', logo: 'assets/img/icons/tools/react.svg' },
            { name: 'Git & GitHub', logo: 'assets/img/icons/tools/git.svg' },
            { name: 'AWS', logo: 'assets/img/icons/tools/aws.svg' }
        ],
        softSkills: [
            'Resolução de problemas técnicos',
            'Comunicação clara e compartilhamento de conhecimento',
            'Organização e boas práticas (Clean Architecture)',
            'Trabalho em equipe e Code Review',
            'Autonomia e aprendizado contínuo',
            'Visão sistêmica (Infraestrutura + Software)'
        ]
    },
    languages: [
        'Português (Nativo)',
        'Inglês (Técnico — Leitura e Escrita)'
    ],
    portfolio: [
        {
            name: 'Agenda Cidade REST API — Registro de Software no INPI',
            description: 'Certificado oficial de Registro de Programa de Computador (INPI Nº BR512026008231-5) junto ao IFS. Backend e API REST desenvolvidos em Python.',
            url: 'https://www.linkedin.com/in/walmir-monteiro-neto/',
            github: false,
            inpi: true
        },
        {
            name: 'Agenda Cidade PWA APP — Registro de Software no INPI',
            description: 'Certificado oficial de Registro de Programa de Computador (INPI Nº BR512026008230-7) junto ao IFS. Progressive Web App com modo offline em JavaScript (TCC).',
            url: 'https://www.linkedin.com/in/walmir-monteiro-neto/',
            github: false,
            inpi: true
        },
        {
            name: 'Projetos & Repositórios Públicos no GitHub',
            description: 'Automações em Python, Selenium WebDriver, Web Scraping, APIs REST em Django, análises com Pandas, JavaScript e React.',
            url: 'https://github.com/Walmir11',
            github: true,
            inpi: false
        },
        {
            name: 'Portfólio Interativo Dinâmico — Formação JavaScript DIO',
            description: 'Aplicação web responsiva (Mobile First) desenvolvida em HTML5, CSS3 modular e JavaScript assíncrono (Fetch API + JSON).',
            url: 'https://github.com/Walmir11',
            github: true,
            inpi: false
        }
    ],
    professionalExperience: [
        {
            name: 'Desenvolvedor de Software Pleno — Argus Tecnologia (Soluções TN Promotora)',
            period: 'Jul 2024 - Atual',
            description: 'Desenvolvimento e manutenção de aplicações web em Python e Django com Clean Architecture; criação de automações web com Selenium, rotinas de web scraping e pipelines de dados com Pandas e Apache Airflow; integração de APIs REST, containers Docker em ambiente Linux, React/JavaScript, Code Review e observabilidade.'
        },
        {
            name: 'Suporte Técnico / Infraestrutura de TI — Maratá',
            period: 'Abr 2023 - Abr 2024',
            description: 'Atuação na infraestrutura de TI com abertura e resolução de chamados técnicos, manutenção preventiva e corretiva de estações de trabalho, gestão de ativos de rede, nobreaks e suporte operacional.'
        }
    ],
    education: [
        {
            name: 'Bacharelado em Sistemas de Informação — IFS (Instituto Federal de Sergipe)',
            period: '2021 - 2026',
            description: 'TCC: Sistema Web Progressivo (PWA) com Modo Offline para Ambientes de Baixa Conectividade. Coautor de 2 softwares registrados no INPI.'
        },
        {
            name: 'Formações e Certificações Técnicas — DIO, Udemy & SENAI (800h)',
            period: '2024 - 2026',
            description: 'Formação JavaScript Developer (DIO), Formação React Developer (DIO), Análise de Dados com Python e Pandas, Automação de Testes Web com Selenium e Python (Udemy), Formação ChatGPT for Devs (DIO) e Formação SENAI 800h.'
        }
    ]
};

async function fetchProfileData() {
    try {
        const response = await fetch('./data/profile.json');
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        return FALLBACK_PROFILE_DATA;
    }
}
