// Todo o texto do site fica aqui. Para atualizar o portfólio, edite só este arquivo.

export const profile = {
  name: 'Cristian Camargo',
  firstName: 'Cristian',
  role: 'Analista de ITOps Sênior',
  location: 'Joinville, SC',
  photo: '/cristian.png',
  motto: 'Se uma tarefa se repete, ela deve ser automatizada.',
  heroIntro:
    'Transformo processos manuais de TI em soluções automatizadas, seguras e escaláveis, unindo suporte N3, Google Workspace, PowerShell, N8N e Inteligência Artificial.',
  available: 'Faço acontecer',
  about: [
    'Desde criança sou curioso por tecnologia. Aos 8 anos desmontei um computador antigo só para entender como ele funcionava, e depois montei tudo de novo. Foi ali que nasceu minha paixão por computadores.',
    'Anos depois, comecei a trabalhar em lan houses, montando e consertando máquinas. O primeiro passo profissional veio no Exército Brasileiro: fui aprovado em 2º lugar na prova da 11ª Região Militar para dar suporte técnico aos militares.',
    'Desde então, cada passo veio por mérito. Nas provas seguintes, fiquei em 1º lugar no estágio, em 2º para técnico júnior no SENAI e em 1º para pleno, concorrendo com candidatos com mais de cinco anos de experiência. Depois, fui convidado para a CRMBonus e, em seguida, para a Contabilizei, onde hoje sou Analista Sênior de ITOps.',
    'No dia a dia, sou referência em atendimentos N3 e conduzo os projetos de automação do time: bots com IA no Google Chat, provisionamento automático de equipamentos e rotinas de licenciamento que antes eram feitas à mão. Gosto de resolver o problema de vez, não só o chamado.',
  ],
  links: {
    linkedin: 'https://www.linkedin.com/in/crizcamargo/',
    github: 'https://github.com/crizrafael',
  },
}

export type Project = {
  id: string
  title: string
  category: string
  short: string
  company: string
  period: string
  tags: string[]
  metric?: { value: string; label: string }
  visual: 'terminal' | 'chat' | 'migration' | 'monitor' | 'network'
  description: string
  highlights: string[]
}

export const projects: Project[] = [
  {
    id: 'itops-health',
    title: 'ITOps Health',
    category: 'Automação',
    short: 'Provisionamento automático de equipamentos. O analista informa a tag e a automação cuida do resto.',
    company: 'Contabilizei',
    period: 'out. 2026 – dez. 2026',
    tags: ['PowerShell', 'Windows', 'BitLocker', 'Automação'],
    metric: { value: '30 min', label: 'por equipamento, antes eram horas' },
    visual: 'terminal',
    description:
      'Idealizei e desenvolvi uma solução que padroniza o pós-formatação de equipamentos corporativos, integrada ao novo servidor de formatação. Etapas antes manuais, que exigiam acompanhamento constante dos analistas, passaram a rodar sozinhas.',
    highlights: [
      'Identificação automática do equipamento pela tag',
      'Drivers baixados direto do fabricante a partir do número de série',
      'Softwares instalados conforme a área do colaborador',
      'Atualizações do Windows e ativação do BitLocker com chave de recuperação guardada',
      'Self-check final que identifica falhas e tenta de novo automaticamente',
    ],
  },
  {
    id: 'bot-itops',
    title: 'Bot ITOps',
    category: 'Inteligência Artificial',
    short: 'Agente de IA no Google Chat que atende, abre e agenda chamados direto na ferramenta de ITSM.',
    company: 'Contabilizei',
    period: 'ago. 2026 – out. 2026',
    tags: ['IA / LLM', 'Google Chat', 'N8N', 'ITSM'],
    metric: { value: '45 dias', label: 'da ideia à produção' },
    visual: 'chat',
    description:
      'Projeto construído do zero em parceria com o time de ITOps. O colaborador conversa com o bot no Google Chat e ele cuida da abertura e do agendamento do chamado, reduzindo tarefas repetitivas e deixando a experiência mais ágil.',
    highlights: [
      'Participação da concepção à implantação',
      'Integração entre Google Chat, IA e a ferramenta de ITSM',
      'Abertura e agendamento de chamados sem formulários',
      'Menos tarefas repetitivas para o time e respostas mais rápidas para os usuários',
    ],
  },
  {
    id: 'migracao-crmbonus',
    title: 'Migração CRMBonus',
    category: 'Infraestrutura',
    short: 'Migração da infraestrutura da OTO CRM para o padrão CRMBonus em Porto Alegre, sem parar a operação.',
    company: 'CRMBonus',
    period: 'nov. 2025',
    tags: ['Infraestrutura', 'Redes', 'Gestão de Acessos'],
    visual: 'migration',
    description:
      'Migração do ambiente corporativo da OTO CRM para o padrão CRMBonus, executada em prazo curto e com incidentes resolvidos em tempo real.',
    highlights: [
      'Migração de estações e configuração de novos ambientes',
      'Criação e ajuste de usuários, permissões e acessos',
      'Configuração de redes e conectividade',
      'Padronização de máquinas e suporte aos usuários durante a transição',
    ],
  },
  {
    id: 'senai-ctrob',
    title: 'SENAI CTRob',
    category: 'Infraestrutura',
    short: 'Sustentação da infraestrutura do Instituto SENAI de Inovação, um ambiente com alta exigência de disponibilidade.',
    company: 'FIESC',
    period: 'mar. 2024 – ago. 2024',
    tags: ['Active Directory', 'Zabbix', 'Virtualização'],
    visual: 'monitor',
    description:
      'Sustentação e evolução da infraestrutura de TI de um instituto de inovação tecnológica, com muitas demandas em paralelo.',
    highlights: [
      'Administração de servidores e ambientes virtualizados',
      'Gestão de Active Directory: usuários, grupos e permissões',
      'Monitoramento com Zabbix',
      'CFTV, aquisição de ativos e suporte em eventos corporativos',
    ],
  },
  {
    id: 'sesi-moinho',
    title: 'SESI Moinho',
    category: 'Infraestrutura',
    short: 'Implantação completa da infraestrutura de TI de uma das maiores escolas da região, do zero.',
    company: 'FIESC',
    period: 'out. 2023 – fev. 2024',
    tags: ['Redes', 'Cabeamento', 'CFTV', 'Laboratórios'],
    visual: 'network',
    description:
      'Participação do planejamento técnico à entrega final, com alto nível de autonomia em um projeto de grande porte.',
    highlights: [
      'Cabeamento estruturado, switches e conectividade',
      'Instalação e configuração do sistema de CFTV',
      'Montagem dos laboratórios de informática e robótica',
      'Apoio no planejamento, aquisição e validação do ambiente',
    ],
  },
]

export type Job = {
  role: string
  company: string
  period: string
  place: string
  summary: string
  achievement?: string
  current?: boolean
}

export const experience: Job[] = [
  {
    role: 'Analista de ITOps Sênior',
    company: 'Contabilizei',
    period: 'jun. 2026 – hoje',
    place: 'Remoto',
    achievement: 'Convidado para a vaga',
    summary:
      'Referência técnica N3, projetos de automação com Google Apps Script, N8N e IA, administração do Google Workspace e gestão de identidades e acessos.',
    current: true,
  },
  {
    role: 'Analista de Infraestrutura de TI Pleno',
    company: 'CRMBonus',
    period: 'set. 2025 – jun. 2026',
    place: 'Joinville, SC · Híbrido',
    achievement: 'Convidado para a vaga',
    summary:
      'Responsável pela infraestrutura da unidade de Joinville, suporte N1 a N3 para Joinville, Porto Alegre e São Paulo, e projetos de migração.',
  },
  {
    role: 'Técnico de Suporte de TI Pleno',
    company: 'FIESC · Instituto SENAI de Inovação',
    period: 'jan. 2025 – ago. 2025',
    place: 'Joinville, SC',
    achievement: '1º lugar na prova, entre candidatos com mais de 5 anos de experiência',
    summary: 'Windows Server, Active Directory, monitoramento com Zabbix, CFTV e gestão de acessos.',
  },
  {
    role: 'Técnico de Suporte de TI Júnior',
    company: 'FIESC · SENAI',
    period: 'out. 2023 – dez. 2024',
    place: 'Joinville, SC',
    achievement: '2º lugar na prova',
    summary: 'Suporte e infraestrutura no SENAI Norte I, implantação da Escola SESI Moinho e do Instituto CTRob.',
  },
  {
    role: 'Estagiário de TI',
    company: 'Geap Autogestão em Saúde',
    period: 'jan. 2022 – mai. 2023',
    place: 'Brasília, DF',
    achievement: '1º lugar na prova',
    summary: 'Dashboards em Power BI, automação de planilhas e consultas em SQL Server.',
  },
  {
    role: 'Soldado EV',
    company: 'Exército Brasileiro',
    period: 'jan. 2020 – jun. 2021',
    place: 'Brasília, DF',
    achievement: '2º lugar na prova da 11ª Região Militar',
    summary: 'Após a formação como soldado, comecei a atuar com montagem, manutenção e configuração de computadores para os militares.',
  },
]

export const education = [
  { title: 'MBA em Tecnologia para Negócios: AI, Data Science e Big Data', place: 'Faculdade Líbano', period: '2024 – 2025' },
  { title: 'Análise e Desenvolvimento de Sistemas', place: 'Estácio', period: '2021 – 2023' },
]

export const certifications = [
  { title: 'ITIL 4, COBIT 2019 e CMMI', issuer: 'Udemy', date: 'abr. 2025' },
  { title: 'MBA em AI, Data Science e Big Data', issuer: 'Faculdade Líbano', date: 'fev. 2025' },
  { title: 'Networking Basics', issuer: 'Cisco', date: 'set. 2024' },
  { title: 'Análise e Desenvolvimento de Sistemas', issuer: 'Estácio', date: 'abr. 2023' },
]

export const stack = [
  { group: 'Automação e IA', items: ['PowerShell', 'Google Apps Script', 'N8N', 'Gemini', 'Claude', 'LLMs'] },
  { group: 'Identidade e Workspace', items: ['Google Workspace', 'IAM', 'Active Directory', 'Onboarding / Offboarding'] },
  { group: 'Infraestrutura', items: ['Windows Server', 'Windows', 'macOS', 'Linux', 'BitLocker', 'Redes'] },
  { group: 'Operação', items: ['ITSM', 'Jira', 'ITIL 4', 'Zabbix', 'Power BI', 'SQL'] },
]
