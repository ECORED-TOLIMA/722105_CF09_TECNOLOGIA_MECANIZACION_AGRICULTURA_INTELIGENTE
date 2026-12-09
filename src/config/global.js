export default {
  global: {
    Name: 'Coordinación de actividades agropecuarias mecanizables',
    Description:
      'El componente formativo aborda la planeación, implementación, evaluación y mejora de las actividades agropecuarias mecanizables, considerando los diagramas, cronogramas y técnicas de gestión del tiempo, la elaboración del plan operativo, los indicadores, la sistematización de información, las herramientas de análisis, el seguimiento y la formulación de acciones de mejora sustentadas en evidencias.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.svg',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.svg',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo:
          'Actividades agropecuarias mecanizables y fundamentos de planeación',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo:
              'Actividades agropecuarias mecanizables: concepto, finalidad y tipos',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo:
              'Características y aplicación de las actividades mecanizables',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Planeación: concepto, importancia y tipos',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo: 'Elementos y niveles de la planeación',
            hash: 't_1_4',
          },
          {
            numero: '1.5',
            titulo:
              'Proceso de planeación aplicado a las actividades mecanizables',
            hash: 't_1_5',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Herramientas para organizar y programar las actividades',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Diagramas: concepto, finalidad y características',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo:
              'Tipos de diagramas y aplicación en las actividades mecanizables',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo:
              'Cronogramas de trabajo: concepto, finalidad, tipos y características',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo:
              'Elaboración y uso de cronogramas para programar labores y recursos',
            hash: 't_2_4',
          },
          {
            numero: '2.5',
            titulo: 'Técnicas de gestión del tiempo: concepto, clases y usos',
            hash: 't_2_5',
          },
          {
            numero: '2.6',
            titulo:
              'Aplicación de las técnicas de gestión del tiempo en la coordinación de labores',
            hash: 't_2_6',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Elaboración e implementación del plan operativo',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Plan operativo: concepto, finalidad y características',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Objetivos y elementos del plan operativo',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Técnicas de elaboración del plan operativo',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo:
              'Integración de actividades, responsables, recursos, presupuesto y cronograma',
            hash: 't_3_4',
          },
          {
            numero: '3.5',
            titulo:
              'Puesta en marcha del plan: comunicación, asignación de recursos y coordinación',
            hash: 't_3_5',
          },
          {
            numero: '3.6',
            titulo: 'Registro de la ejecución y manejo de contingencias',
            hash: 't_3_6',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Indicadores y sistematización de la información',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo:
              'Indicadores: definición, características y criterios de selección',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Medición y periodicidad de los indicadores',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Análisis, interpretación y presentación visual de datos',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo: 'Uso de los indicadores en la toma de decisiones',
            hash: 't_4_4',
          },
          {
            numero: '4.5',
            titulo: 'Sistematización: definición, metodología y diseño',
            hash: 't_4_5',
          },
          {
            numero: '4.6',
            titulo: 'Recolección y organización de datos de la ejecución',
            hash: 't_4_6',
          },
          {
            numero: '4.7',
            titulo:
              'Gestión del conocimiento y adaptabilidad de la sistematización',
            hash: 't_4_7',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Análisis, seguimiento, evaluación y acciones de mejora',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo:
              'Herramientas de análisis: definición, finalidad, tipos y características',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo:
              'Selección de herramientas, aplicación a datos, interpretación y validación',
            hash: 't_5_2',
          },
          {
            numero: '5.3',
            titulo:
              'Seguimiento al plan operativo: concepto, finalidad, características y proceso',
            hash: 't_5_3',
          },
          {
            numero: '5.4',
            titulo: 'Identificación y tratamiento de inconsistencias',
            hash: 't_5_4',
          },
          {
            numero: '5.5',
            titulo: 'Formatos, registros, diagramas y matrices de seguimiento',
            hash: 't_5_5',
          },
          {
            numero: '5.6',
            titulo:
              'Evaluación del plan operativo y elaboración del informe de resultados',
            hash: 't_5_6',
          },
          {
            numero: '5.7',
            titulo:
              'Acciones de mejora: concepto, tipos y técnicas de análisis de causas',
            hash: 't_5_7',
          },
          {
            numero: '5.8',
            titulo:
              'Formulación de acciones de mejora y características de la evidencia para verificar sus resultados',
            hash: 't_5_8',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/722105_CF09_CFA.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Actividad mecanizable',
      significado:
        'labor agropecuaria que puede realizarse total o parcialmente con máquinas, equipos o implementos.',
    },
    {
      termino: 'Capacidad de campo',
      significado:
        'área que una máquina trabaja por unidad de tiempo, generalmente en hectáreas por hora.',
    },
    {
      termino: 'Cronograma',
      significado:
        'representación de las actividades de un plan ordenadas en el tiempo, con sus fechas de inicio y fin.',
    },
    {
      termino: 'Diagrama de Gantt',
      significado:
        'cronograma en el que cada actividad se representa con una barra horizontal proporcional a su duración.',
    },
    {
      termino: 'Evaluación del plan operativo',
      significado:
        'valoración del cumplimiento del plan y de las condiciones en que se obtuvieron los resultados, utilizando criterios y evidencias.',
    },
    {
      termino: 'Holgura',
      significado:
        'tiempo que una actividad puede retrasarse sin retrasar la terminación del plan.',
    },
    {
      termino: 'Indicador',
      significado:
        'expresión cuantitativa o cualitativa que permite medir el avance o el resultado de una actividad o un proceso.',
    },
    {
      termino: 'Meta',
      significado:
        'valor que se espera alcanzar en un indicador en un plazo definido.',
    },
    {
      termino: 'Plan operativo',
      significado:
        'documento que concreta en actividades, responsables, recursos, plazos y metas los objetivos de corto plazo.',
    },
    {
      termino: 'Planeación',
      significado:
        'proceso de definir objetivos y decidir de antemano las acciones y los recursos para lograrlos.',
    },
    {
      termino: 'Ruta crítica',
      significado:
        'secuencia de actividades sin holgura que determina la duración total de un plan.',
    },
    {
      termino: 'Seguimiento',
      significado:
        'observación periódica del avance de un plan para comparar lo ejecutado con lo programado.',
    },
    {
      termino: 'Sistematización',
      significado:
        'proceso de ordenar, registrar e interpretar la información y la experiencia para convertirlas en conocimiento útil.',
    },
    {
      termino: 'Tablero de control',
      significado:
        'presentación visual que reúne los principales indicadores de un plan o un proceso.',
    },
    {
      termino: 'Ventana de labor',
      significado:
        'periodo en el que una labor agrícola puede realizarse con buenos resultados.',
    },
  ],
  referencias: [
    {
      referencia: 'American Society for Quality. (s. f.). Quality tools.',
    },
    {
      referencia:
        'American Society of Agricultural and Biological Engineers. (2011). ASAE D497.7 MAR2011 (R2020): Agricultural machinery management data. ASABE.',
    },
    {
      referencia:
        'Departamento Administrativo de la Función Pública. (2018). Guía para la construcción y análisis de indicadores de gestión (versión 4). Función Pública.',
    },
    {
      referencia:
        'International Organization for Standardization. (2020). ISO 21502:2020. Gestión de proyectos, programas y carteras: orientación sobre la gestión de proyectos. ISO.',
    },
    {
      referencia:
        'Jara Holliday, O. (2018). La sistematización de experiencias: práctica y teoría para otros mundos posibles. Centro Internacional de Educación y Desarrollo Humano.',
    },
    {
      referencia:
        'Organización de las Naciones Unidas para la Alimentación y la Agricultura. (s.f.). Mecanización agrícola sostenible. FAO.',
    },
    {
      referencia:
        'Project Management Institute. (2021). Guía de los fundamentos para la dirección de proyectos (Guía del PMBOK) (7.ª ed.).',
    },
    {
      referencia:
        'Rosentrater, K. A. (2026). Estimación de la capacidad de campo de las máquinas agrícolas (Ag Decision Maker, archivo A3-24). Iowa State University Extension and Outreach.',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez ',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Diana Rocío Possos Beltrán',
          cargo: 'Responsable de línea de producción ',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Diego Fabián Chavarriaga Valencia',
          cargo: 'Instructor técnico',
          centro: 'Centro Agropecuario de Buga - Regional Valle',
        },
        {
          nombre: 'Andrés Felipe Velandia Espitia',
          cargo: 'Evaluador instruccional',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'José Jaime Luis Tang Pinzón',
          cargo: 'Diseñador de contenidos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Francisco José Vásquez Suárez',
          cargo: 'Desarrollador <em>full stack</em>',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Ernesto Navarro Jaimes',
          cargo: 'Animador y productor multimedia',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Jorge Eduardo Rueda Peña ',
          cargo: 'Evaluador de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Javier Mauricio Oviedo',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
