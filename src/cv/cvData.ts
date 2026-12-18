export type Job = {
  company: string
  note?: string
  role: string
  period: string
  years: number
  lastEntry: string
  colors: [string, string]
  achievements: string[]
}

export type SkillGroup = {
  name: string
  skills: { label: string; short: string }[]
}

export const cv = {
  name: 'Emiliano Pombo Fernández',
  alias: 'Emiliano Pombo',
  title: 'Desarrollador de Software / Analista de Sistemas',
  location: 'Luján, Buenos Aires, Argentina',
  email: 'emilianopombo@gmail.com',
  phone: '02323-15-336389',
  whatsapp: '5492323336389',
  pdf: '/cv.pdf',
  startYear: 2019,
  headline:
    'Desarrollador .NET con experiencia en entornos corporativos, sistemas críticos y procesos productivos de alta demanda.',
  profile: [
    'Desarrollador de software con experiencia en entornos corporativos, habituado a trabajar con sistemas críticos y procesos productivos de alta demanda. Me desempeño con un enfoque analítico y responsable, priorizando la calidad, estabilidad y mantenimiento de las soluciones.',
    'Cuento con experiencia tanto en desarrollo como en soporte productivo, interactuando con distintas áreas del negocio y adaptándome a contextos cambiantes. En el día a día participo en el análisis y mejora de procesos, así como en la evolución de sistemas existentes, poniendo especial atención en la confiabilidad de las soluciones y en su impacto real sobre el negocio y los usuarios.',
    'Trabajo de manera colaborativa dentro de equipos técnicos, con autonomía, buena comunicación y compromiso con los objetivos del proyecto.',
  ],
  education: {
    title: 'Tecnicatura Superior en Análisis, Desarrollo y Programación de Aplicaciones',
    institution: 'Instituto Superior de Formación Técnica N°189',
  },
  languages: [
    { name: 'Español', level: 'Nativo', status: 'ingame' as const },
    { name: 'Inglés', level: 'A2', status: 'online' as const },
  ],
  jobs: [
    {
      company: 'Prevención Salud',
      note: 'Sancor Seguros',
      role: 'Desarrollador de Software',
      period: '2022 – Octubre 2026',
      years: 4,
      lastEntry: 'Oct 2026',
      colors: ['#0f6db3', '#36b37e'],
      achievements: [
        'Desarrollo y mantenimiento evolutivo de aplicaciones empresariales en .NET (C#, Entity Framework).',
        'Implementación de nuevas actividades del ciclo de negocio de afiliaciones, modelando reglas en Drools Guvnor BRMS (motor de reglas de negocio) e integrándolas al negocio.',
        'Participación como analista funcional en distintos desarrollos: relevamiento de requerimientos con usuarios, definición de soluciones y especificación para el equipo de desarrollo.',
        'Diseño, automatización y monitoreo de procesos batch críticos con Control-M.',
        'Ejecución de actualizaciones masivas y mantenimiento de datos en SQL Server, cuidando la integridad de la información.',
        'Desarrollo de reportes .RDL / .RDP (.NET) y Crystal Reports para distintas áreas del negocio.',
        'Generación masiva de reportes de planes de pago de afiliaciones, con SQL Server y descarga desde la web.',
        'Integración de servicios mediante APIs REST y SOAP.',
        'Soporte productivo y corrección de bugs: análisis, diagnóstico y resolución de incidentes para asegurar la continuidad operativa.',
      ],
    },
    {
      company: 'Artech',
      note: 'Consultora',
      role: 'Desarrollador',
      period: '2021 – 2022',
      years: 1,
      lastEntry: '2022',
      colors: ['#6b2fb3', '#e0457b'],
      achievements: [
        'Desarrollo de soluciones empresariales en .NET y Java, y corrección de bugs.',
        'Procesamiento y transformación de datos con KNIME a partir de reportes Excel exportados de SAP.',
        'Integración de servicios y mantenimiento evolutivo de sistemas existentes.',
      ],
    },
    {
      company: 'Sistran',
      role: 'Desarrollador',
      period: '2019 – 2021',
      years: 2,
      lastEntry: '2021',
      colors: ['#b3541e', '#f2b134'],
      achievements: [
        'Desarrollo, mantenimiento y corrección de bugs en sistemas internos.',
        'Gestión de un alto volumen de merge entre ramas, resolviendo conflictos para integrar el código de distintos desarrollos.',
        'Trabajo con SQL Server y desarrollo de reportes.',
      ],
    },
  ] satisfies Job[],
  stack: [
    {
      name: 'Backend',
      skills: [
        { label: 'C#', short: 'C#' },
        { label: '.NET Framework 4 → .NET 11', short: '.NET' },
        { label: 'ASP.NET Web API / MVC', short: 'ASP' },
        { label: 'Entity Framework', short: 'EF' },
        { label: 'Java', short: 'JV' },
        { label: 'Hibernate', short: 'HB' },
      ],
    },
    {
      name: 'Datos',
      skills: [
        { label: 'SQL Server (T-SQL, stored procedures, optimización de queries, updates masivos)', short: 'SQL' },
        { label: 'KNIME (ETL)', short: 'ETL' },
      ],
    },
    {
      name: 'Integración',
      skills: [
        { label: 'APIs REST', short: 'REST' },
        { label: 'APIs SOAP (JSON, XML)', short: 'SOAP' },
        { label: 'Postman', short: 'PM' },
        { label: 'SoapUI', short: 'SUI' },
      ],
    },
    {
      name: 'Reglas de negocio',
      skills: [{ label: 'Drools Guvnor (BRMS)', short: 'BRMS' }],
    },
    {
      name: 'Procesos y reportes',
      skills: [
        { label: 'Procesos batch', short: 'BAT' },
        { label: 'Reporting Services (.RDL)', short: 'RDL' },
        { label: 'Reportes .RDP', short: 'RDP' },
        { label: 'Crystal Reports', short: 'CR' },
      ],
    },
    {
      name: 'Frontend',
      skills: [
        { label: 'Angular', short: 'NG' },
        { label: 'React', short: 'RX' },
        { label: 'Tailwind CSS', short: 'TW' },
        { label: 'Bootstrap', short: 'BS' },
      ],
    },
    {
      name: 'Herramientas',
      skills: [
        { label: 'Git', short: 'GIT' },
        { label: 'Azure DevOps / TFS (integrado con Visual Studio)', short: 'ADO' },
      ],
    },
  ] satisfies SkillGroup[],
}
