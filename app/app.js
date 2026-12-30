const SECTIONS = [
  {
    id: 'respiratorio',
    title: 'Respiratorio',
    items: [
      {
        id: 'vm-cuidados',
        title: 'Cuidados integrales en VM',
        description: 'Protocolo de cuidados integrales del paciente en ventilación mecánica.',
        parts: [
          {
            id: 'protocolo',
            title: 'Protocolo VM · Cuidados integrales',
            description: 'Documento clínico completo.',
            path: '../assets/protocolos/vm-cuidados-integrales/protocolo-vm-cuidados-integrales.html',
            ext: '.html',
            view: 'document'
          }
        ]
      },
      {
        id: 'humidificador',
        title: 'Póster humidificador 6',
        description: 'Póster de montaje y uso del humidificador.',
        parts: [
          {
            id: 'poster',
            title: 'Póster humidificador 6',
            description: 'Póster clínico del humidificador.',
            path: '../assets/protocolos/humidificador/poster-humidificador-6.png?v=20261020w',
            ext: '.png'
          }
        ]
      },
      {
        id: 'via-aerea',
        title: 'Protocolo de Vía Aérea',
        description: 'El documento se añadirá más adelante.',
        parts: []
      }
    ],
    posters: [
      {
        title: 'Principales cuidados',
        path: '../assets/protocolos/vm-cuidados-integrales/esquema-nz-humid-dds.html?v=20261024e',
        width: 905,
        height: 1105
      }
    ]
  },
  {
    id: 'infecciones',
    title: 'Infecciones',
    items: [
      {
        id: 'dds',
        title: 'DDS',
        description: 'Guía rápida y protocolo detallado de descontaminación digestiva selectiva.',
        parts: [
          {
            id: 'folleto',
            title: 'Folleto general',
            description: 'Guía rápida de pared.',
            path: '../assets/protocolos/dds/folleto-general.png',
            ext: '.png'
          },
          {
            id: 'detallado',
            title: 'Protocolo detallado',
            description: 'Documento completo con índice navegable.',
            path: '../assets/protocolos/dds/protocolo-detallado.html',
            ext: '.html',
            view: 'document'
          }
        ]
      },
      {
        id: 'profilaxis',
        title: 'Profilaxis',
        description: 'Profilaxis antibiótica perioperatoria en AMC (LVAD y ECMO), según ISHLT 2024.',
        parts: [
          {
            id: 'protocolo',
            title: 'Profilaxis',
            description: 'Cefazolina y vancomicina perioperatorias en asistencia mecánica circulatoria.',
            path: '../assets/protocolos/profilaxis/profilaxis.html?v=20261020v',
            ext: '.html',
            view: 'document'
          }
        ]
      }
    ]
  },
  {
    id: 'nutricion',
    title: 'Nutrición',
    items: [
      {
        id: 'estrenimiento',
        title: 'Estreñimiento en UCI',
        description: 'Guía clínica y tabla de fármacos para el manejo del estreñimiento.',
        parts: [
          {
            id: 'guia',
            title: 'Guía clínica',
            description: 'Protocolo de estreñimiento en UCI.',
            path: '../assets/protocolos/estrenimiento/guia-clinica.pdf',
            ext: '.pdf'
          },
          {
            id: 'tabla',
            title: 'Tabla de fármacos',
            description: 'Fármacos para el estreñimiento en UCI.',
            path: '../assets/protocolos/estrenimiento/tabla-farmacos.pdf',
            ext: '.pdf'
          }
        ]
      },
      {
        id: 'diarrea-ne',
        title: 'Diarrea en paciente en UCI con NE',
        description: 'Manejo de la diarrea en nutrición enteral en UCI.',
        parts: [
          {
            id: 'poster',
            title: 'Diarrea en paciente en UCI con NE',
            description: 'Póster clínico de manejo de diarrea con nutrición enteral.',
            path: '../assets/protocolos/diarrea/diarrea-uci-ne.html',
            ext: '.html'
          }
        ]
      },
      {
        id: 'nutricion-shock',
        title: 'Nutrición en Shock cardiogénico',
        description: 'Protocolo de nutrición en el shock cardiogénico.',
        parts: [
          {
            id: 'protocolo',
            title: 'Nutrición en Shock cardiogénico',
            description: 'Protocolo clínico de nutrición en shock cardiogénico.',
            path: '../assets/protocolos/nutricion-shock/protocolo-nutricion-shock-cardiogenico.html?v=20261024v',
            ext: '.html',
            view: 'document'
          }
        ]
      },
      {
        id: 'nutricion-clinica',
        hidden: true,
        title: 'Calculadora nutrición clínica UCI',
        description: 'Herramienta externa de nutrición clínica en cuidados intensivos.',
        url: 'https://icuconnect-nutricion.web.app'
      }
    ]
  },
  {
    id: 'coagulacion',
    title: 'Coagulación',
    items: [
      {
        id: 'anticoagulacion-hemostasia-ecmo',
        title: 'Protocolo de anticoagulación y hemostasia en pacientes con ECMO',
        description: 'Autor: Asier',
        updated: '2026-12-09',
        icon: '../assets/formacion/ecmo/icono-protocolo-hm.png',
        menu: true,
        parts: [
          {
            id: 'protocolo-original',
            short: 'Original',
            title: 'Protocolo original',
            description: 'Protocolo de anticoagulación y hemostasia en pacientes con ECMO.',
            path: '../assets/protocolos/anticoagulacion-ecmo/protocolo-anticoagulacion-hemostasia-ecmo.pdf',
            ext: '.pdf'
          },
          {
            id: 'calculadora',
            short: 'Calculadora',
            title: 'Calculadora anticoagulación',
            description: 'Calculadora de anticoagulación a pie de cama: ECMO, Impella y ECPELLA.',
            path: '../assets/protocolos/anticoagulacion-ecmo/calculadora-anticoagulacion.html?v=20261222a',
            ext: '.html',
            view: 'document'
          },
          {
            id: 'guia',
            short: 'Guía',
            title: 'Guía de anticoagulación y hemostasia en ECMO e Impella (UCI)',
            description: 'Guía de anticoagulación y hemostasia en ECMO e Impella en UCI.',
            path: '../assets/protocolos/anticoagulacion-ecmo/guia-anticoagulacion-hemostasia-ecmo-impella.html?v=20261222a',
            ext: '.html',
            view: 'document'
          },
          {
            id: 'hoja-resumen',
            short: 'Hoja resumen',
            title: 'Hoja resumen',
            description: 'Hoja resumen de anticoagulación a pie de cama en ECMO e Impella.',
            path: '../assets/protocolos/anticoagulacion-ecmo/hoja-resumen.html?v=20261222a',
            ext: '.html',
            view: 'document'
          },
          {
            id: 'resumen-enfermeria',
            short: 'Enfermería',
            title: 'Protocolo resumen enfermería',
            description: 'Resumen del protocolo de anticoagulación para enfermería.',
            path: '../assets/protocolos/anticoagulacion-ecmo/protocolo-resumen-enfermeria.pdf',
            ext: '.pdf'
          }
        ]
      },
      {
        id: 'anticoagulacion-sec',
        hidden: true,
        title: 'Anticoagulación en SEC',
        description: 'Protocolo de anticoagulación en shock cardiogénico y soporte extracorpóreo.',
        parts: [
          {
            id: 'protocolo-medicina',
            title: 'Protocolo clínico (Medicina)',
            description: 'Anticoagulación en shock cardiogénico y soporte extracorpóreo.',
            path: '../assets/protocolos/anticoagulacion-sec/protocolo-anticoagulacion-sec.html',
            ext: '.html',
            view: 'document'
          },
          {
            id: 'resumen-enfermeria',
            title: 'Resumen de enfermería',
            description: 'Resumen operativo de anticoagulación en shock cardiogénico para enfermería.',
            path: '../assets/protocolos/anticoagulacion-sec/resumen-enfermeria-anticoagulacion-sec.html',
            ext: '.html',
            view: 'document'
          }
        ]
      },
      {
        id: 'anticoagulacion-ecmo-impella',
        hidden: true,
        title: 'Anticoagulación ECMO e Impella',
        description: 'Autor: Isabel Madrid',
        parts: [
          {
            id: 'protocolo',
            title: 'Anticoagulación ECMO e Impella',
            description: 'Autor: Isabel Madrid',
            path: '../assets/protocolos/anticoagulacion-ecmo-impella/protocolo-anticoagulacion-ecmo-impella.pdf',
            ext: '.pdf'
          }
        ]
      },
      {
        id: 'transfusion-masiva',
        title: 'Protocolo transfusión masiva',
        description: 'Protocolo de transfusión masiva en UCI de cirugía cardiaca.',
        parts: [
          {
            id: 'protocolo',
            title: 'Protocolo transfusión masiva',
            description: 'Activación, fases empírica y dirigida, productos y monitorización en UCI cardiaca.',
            path: '../assets/protocolos/transfusion-masiva/protocolo-transfusion-masiva.html?v=20261024t',
            ext: '.html',
            view: 'document'
          }
        ]
      }
    ]
  },
  {
    id: 'sedoanalgesia',
    title: 'Sedoanalgesia',
    posters: [
      {
        title: 'Sedación ligera',
        path: '../assets/protocolos/analgosedacion-vm/sedacion-ligera.html?v=20261020ac',
        width: 718,
        height: 1139
      },
      {
        title: 'Sedación profunda',
        path: '../assets/protocolos/analgosedacion-vm/sedacion-profunda.html?v=20261024a',
        width: 718,
        height: 890
      }
    ],
    items: [
      {
        id: 'analgosedacion-vm',
        title: 'Analgosedación en VM',
        description: 'Protocolo de analgosedación en ventilación mecánica en UCI.',
        menu: true,
        parts: [
          {
            id: 'protocolo',
            short: 'Protocolo',
            title: 'Protocolo de analgosedación en VM',
            description: 'Documento clínico de analgosedación en el paciente ventilado.',
            path: '../assets/protocolos/analgosedacion-vm/protocolo-analgosedacion-vm.html?v=20261222h',
            ext: '.html',
            view: 'document'
          },
          {
            id: 'guia-ecmo',
            short: 'Guía ECMO',
            title: 'Guía analgesia en ECMO',
            description: 'Borrador del protocolo de analgesia en ECMO.',
            path: '../assets/protocolos/analgosedacion-vm/protocolo-analgosedacion-vm.pdf',
            ext: '.pdf'
          },
          {
            id: 'sedacion-ligera',
            short: 'Ligera',
            title: 'Sedación ligera',
            description: 'Panel de sedación ligera.',
            path: '../assets/protocolos/analgosedacion-vm/sedacion-ligera.html?v=20261020ac',
            ext: '.html',
            view: 'document'
          },
          {
            id: 'sedacion-profunda',
            short: 'Profunda',
            title: 'Sedación profunda',
            description: 'Panel de sedación profunda.',
            path: '../assets/protocolos/analgosedacion-vm/sedacion-profunda.html?v=20261024a',
            ext: '.html',
            view: 'document'
          }
        ]
      },
      {
        id: 'anaconda',
        title: 'Sedación inhalada con AnaConDa',
        description: 'Póster de enfermería: isoflurano y sevoflurano con AnaConDa.',
        parts: [
          {
            id: 'poster',
            title: 'Sedación inhalada con AnaConDa',
            description: 'Guía de actuación: indicaciones, montaje, cuidados y recambios.',
            path: '../assets/protocolos/anaconda/poster-anaconda.html?v=20261024p',
            ext: '.html',
            view: 'document',
            enlarge: true,
            width: 1188,
            height: 1680
          }
        ]
      }
    ]
  },
  {
    id: 'hemodinamica',
    title: 'Hemodinámica',
    posters: [
      {
        title: 'Fármacos: misma luz',
        path: '../assets/protocolos/shock-cardiogenico/farmacos-luz.html?v=20261024f',
        width: 980,
        height: 730
      },
      {
        title: 'Distribución fármacos',
        path: '../assets/protocolos/shock-cardiogenico/luces-paciente-2.html?v=20261024l',
        width: 980,
        height: 766
      }
    ],
    items: [
      {
        id: 'escalas-shock',
        title: 'Escalas en shock cardiogénico',
        description: 'Calculadora de escalas en shock cardiogénico.',
        parts: [
          {
            id: 'calculadora',
            title: 'Escalas en shock cardiogénico',
            description: 'Calculadora de escalas en shock cardiogénico.',
            path: '../assets/protocolos/escalas-shock/escalas-shock-cardiogenico.html',
            ext: '.html',
            view: 'document'
          }
        ]
      },
      {
        id: 'farmacos',
        title: 'Fármacos',
        description: 'Tratamiento del shock cardiogénico: esquema rápido, noradrenalina y vasopresina.',
        parts: [
          {
            id: 'tratamiento',
            title: 'Fármacos',
            description: 'Líneas generales de tratamiento, esquema rápido de fármacos y noradrenalina con vasopresina.',
            path: '../assets/protocolos/shock-cardiogenico/shock-cardiogenico.html?v=20261020r',
            ext: '.html',
            view: 'document'
          }
        ]
      },
      {
        id: 'monitorizacion-hemodinamica',
        title: 'Monitorización hemodinámica',
        description: 'Dashboard, atlas, técnicas y soporte (ECMO, PiCCO, shunt…).',
        url: 'https://jrodagu-star.github.io/hemodinamica/'
      },
      {
        id: 'simulador-impella-cp',
        title: 'Simulador Impella CP',
        description: 'Programa de aprendizaje del Impella CP en UCI.',
        parts: [
          {
            id: 'simulador',
            title: 'Simulador Impella CP',
            description: 'Simulador de aprendizaje del Impella CP.',
            path: '../assets/protocolos/simulador-impella-cp/?v=20261222i',
            ext: '.html',
            view: 'document'
          }
        ]
      },
      {
        id: 'simulador-ecmo-cardiohelp',
        title: 'Simulador ECMO Cardiohelp',
        description: 'Programa de aprendizaje de ECMO con consola Cardiohelp y set HLS.',
        parts: [
          {
            id: 'simulador',
            title: 'Simulador ECMO Cardiohelp',
            description: 'Simulador de aprendizaje de ECMO con casos clínicos.',
            path: '../simuladores/ecmo-cardiohelp-hls/?v=20261230d',
            ext: '.html',
            view: 'document'
          }
        ]
      },
      {
        id: 'tep',
        title: 'TEP',
        description: 'Guía rápida de bolsillo de tromboembolismo pulmonar agudo en UCI.',
        parts: [
          {
            id: 'guia',
            title: 'TEP',
            description: 'Protocolo TEP con índice lateral navegable.',
            path: '../assets/protocolos/tep/tep-guia.html',
            ext: '.html',
            view: 'document'
          }
        ]
      }
    ]
  },
  {
    id: 'neurologico',
    title: 'Neurológico',
    items: [
      {
        id: 'monitorizacion-conox',
        title: 'Monitorización CONOX',
        description: 'Inserción, significado e interpretación del monitor Conox (qCON, qNOX, EMG).',
        parts: [
          {
            id: 'infografia',
            title: 'Monitorización CONOX',
            description: 'Guía de referencia rápida: sensor, índices y lectura de pantalla.',
            path: '../assets/protocolos/conox/monitorizacion-conox.html?v=20261020u',
            ext: '.html',
            view: 'document'
          }
        ]
      }
    ]
  },
  {
    id: 'formacion',
    title: 'Formación',
    groups: [
      { id: 'protocolos', title: 'Protocolos y manuales', tone: 'hemodinamica' },
      { id: 'cursos-unidad', title: 'Cursos y Formación', tone: 'cursos' },
      { id: 'conferencias', title: 'Conferencias y recursos online', tone: 'formacion' }
    ],
    items: [
      {
        id: 'conferencias-cardiologia',
        group: 'conferencias',
        title: 'Conferencias de cardiología crítica',
        description: 'Notas de conferencia: shock cardiogénico, TEP, IAM, ECMO, soporte mecánico y más.',
        icon: '../assets/formacion/conferencias-cardiologia/icono-accis-2026.png',
        iconBanner: true,
        iconBannerContain: true,
        parts: [
          {
            id: 'notas',
            title: 'Conferencias de cardiología crítica',
            description: 'Notas de conferencia: shock cardiogénico, TEP, IAM, ECMO, soporte mecánico y más.',
            path: '../assets/formacion/conferencias-cardiologia/conferencias-cardiologia.html',
            ext: '.html',
            view: 'document'
          }
        ]
      },
      {
        id: 'hemodynamics-bootcamp-fundamental',
        group: 'conferencias',
        title: 'Hemodynamics Bootcamp Fundamental',
        description: 'Apuntes de hemodinámica en UCI, shock cardiogénico y asistencias circulatorias.',
        icon: '../assets/formacion/hemodynamics-bootcamp/icono-hemodynamics-bootcamp-stack.jpg',
        iconBanner: true,
        parts: [
          {
            id: 'apuntes',
            title: 'Hemodynamics Bootcamp Fundamental',
            description: 'Apuntes de hemodinámica en UCI, shock cardiogénico y asistencias circulatorias.',
            path: '../assets/formacion/hemodynamics-bootcamp/hemodynamics-bootcamp-fundamental.html',
            ext: '.html',
            view: 'document'
          }
        ]
      },
      {
        id: 'ecmovad-youtube',
        group: 'conferencias',
        title: 'Ecmovad',
        description: 'Página de YouTube de Ecmovad.',
        url: 'https://www.youtube.com/@ecmovad2023',
        icon: '../assets/formacion/ecmovad/logo-ecmovad.png',
        direct: true
      },
      {
        id: 'ecmo-v1',
        group: 'protocolos',
        title: 'Protocolo manejo paciente ECMO en UCI Montepríncipe 1ª versión octubre 2026',
        description: 'Autor: U.S.C. Montepríncipe',
        icon: '../assets/formacion/ecmo/icono-protocolo-hm.png',
        parts: [
          {
            id: 'documento',
            title: 'Protocolo manejo paciente ECMO en UCI Montepríncipe 1ª versión octubre 2026',
            description: 'Autor: U.S.C. Montepríncipe',
            path: '../assets/formacion/ecmo/ecmo-v1-borrador.pdf',
            ext: '.pdf'
          }
        ]
      },
      {
        id: 'consentimiento-informado-ecmo',
        group: 'protocolos',
        title: 'Consentimiento informado ECMO HM Hospitales (v2)',
        description: 'Consentimiento informado para ECMO de HM Hospitales, versión 2.',
        icon: '../assets/formacion/ecmo/icono-protocolo-hm.png',
        parts: [
          {
            id: 'documento',
            title: 'Consentimiento informado ECMO HM Hospitales (v2)',
            description: 'Consentimiento informado para ECMO de HM Hospitales, versión 2.',
            path: '../assets/formacion/ecmo/consentimiento-informado-ecmo-hm-hospitales-v2.pdf',
            ext: '.pdf'
          }
        ]
      },
      {
        id: 'checklist-canulacion-ecmo',
        group: 'protocolos',
        title: 'Checklist de canulación ECMO HM Hospitales (v2)',
        description: 'Checklist de canulación de ECMO de HM Hospitales, versión 2.',
        icon: '../assets/formacion/ecmo/icono-protocolo-hm.png',
        parts: [
          {
            id: 'documento',
            title: 'Checklist de canulación ECMO HM Hospitales (v2)',
            description: 'Checklist de canulación de ECMO de HM Hospitales, versión 2.',
            path: '../assets/formacion/ecmo/checklist-canulacion-ecmo-hm-hospitales-v2.pdf',
            ext: '.pdf'
          }
        ]
      },
      {
        id: 'protocolo-enfermeria-ecmo-adultos',
        group: 'protocolos',
        title: 'Protocolo de enfermería ECMO adultos (borrador v01)',
        description: 'Borrador v01 del protocolo de enfermería en ECMO de adultos.',
        cornerBadge: '../assets/formacion/ecmo/badge-enfermeria.png',
        parts: [
          {
            id: 'documento',
            title: 'Protocolo de enfermería ECMO adultos (borrador v01)',
            description: 'Borrador v01 del protocolo de enfermería en ECMO de adultos.',
            path: '../assets/formacion/ecmo/protocolo-enfermeria-ecmo-adultos-borrador-v01.pdf',
            ext: '.pdf'
          }
        ]
      },
      {
        id: 'recogida-datos-ecmo',
        group: 'protocolos',
        title: 'Recogida datos ECMO',
        description: 'Gráfica A3 horizontal para la recogida de datos en ECMO.',
        icon: '../assets/formacion/recogida-datos-ecmo/icono-recogida-datos-ecmo.png',
        cornerBadge: '../assets/formacion/ecmo/badge-enfermeria.png',
        parts: [
          {
            id: 'documento',
            title: 'Recogida datos ECMO',
            description: 'Gráfica A3 horizontal para la recogida de datos en ECMO.',
            path: '../assets/formacion/recogida-datos-ecmo/grafica-ecmo-a3-horizontal.pdf',
            ext: '.pdf'
          }
        ]
      },
      {
        id: 'manual-valdecilla-2012',
        group: 'protocolos',
        title: 'Manual de Soporte mecánico circulatorio de corta duración de H Valdecilla 2012',
        description: 'Autor: Hospital Valdecilla',
        icon: '../assets/formacion/valdecilla/icono-manual-soporte-mecanico.png',
        parts: [
          {
            id: 'documento',
            title: 'Manual de Soporte mecánico circulatorio de corta duración de H Valdecilla 2012',
            description: 'Autor: Hospital Valdecilla',
            path: '../assets/formacion/valdecilla/manual-soporte-mecanico-circulatorio-corta-duracion-valdecilla-2012.pdf',
            ext: '.pdf'
          }
        ]
      },
      {
        id: 'manual-asturias-ecmo-2021',
        group: 'protocolos',
        title: 'Manual de enfermería soporte ECMO H.U. Asturias 2021',
        description: 'Hospital Universitario Central de Asturias. Guía de manejo y cuidados de enfermería al paciente portador de ECMO, diciembre 2021.',
        icon: '../assets/formacion/valdecilla/icono-manual-soporte-mecanico.png',
        parts: [
          {
            id: 'documento',
            title: 'Manual de enfermería soporte ECMO H.U. Asturias 2021',
            description: 'Hospital Universitario Central de Asturias. Guía de manejo y cuidados de enfermería al paciente portador de ECMO, diciembre 2021.',
            path: '../assets/formacion/asturias/manual-enfermeria-soporte-ecmo-hu-asturias-2021.pdf',
            ext: '.pdf'
          }
        ]
      },
      {
        id: 'manual-sermas-ecmo-priming',
        group: 'protocolos',
        title: 'Documento de Manejo de ECMO Priming y Donación Asistolia. SERMAS.',
        description: 'SERMAS. Cebado y manejo de ECMO Cardiohelp-i en donación en asistolia.',
        icon: '../assets/formacion/valdecilla/icono-manual-soporte-mecanico.png',
        parts: [
          {
            id: 'documento',
            title: 'Documento de Manejo de ECMO Priming y Donación Asistolia. SERMAS.',
            description: 'SERMAS. Cebado y manejo de ECMO Cardiohelp-i en donación en asistolia.',
            path: '../assets/formacion/sermas/documento-manejo-ecmo-priming-donacion-asistolia-sermas.pdf',
            ext: '.pdf'
          }
        ]
      },
      {
        id: 'procedimientos-hemodinamica',
        group: 'protocolos',
        title: 'Procedimientos de hemodinámica y coordinación multidisciplinar',
        description: 'Autor: U. Hemodinámica Montepríncipe',
        icon: '../assets/formacion/ecmo/icono-protocolo-hm.png',
        parts: [
          {
            id: 'documento',
            title: 'Procedimientos de hemodinámica y coordinación multidisciplinar',
            description: 'Autor: U. Hemodinámica Montepríncipe',
            path: '../assets/formacion/hemodinamica/procedimientos-hemodinamica-coordinacion-multidisciplinar.pdf',
            ext: '.pdf'
          }
        ]
      },
      {
        id: 'inventario-uccc',
        group: 'protocolos',
        title: 'Inventario Unidad',
        description: 'Enlace directo al inventario de la unidad.',
        url: 'https://jrodagu-star.github.io/inventario-ecmo/',
        direct: true
      },
      {
        id: 'actualizacion-cuidados-criticos-2026',
        group: 'cursos-unidad',
        title: 'Actualización de cuidados críticos cardiovasculares, Madrid 25-27 noviembre 2026',
        description: 'II Jornadas de Cuidados Intensivos Cardiológicos, GTCICyRCP · SEMICYUC.',
        image: '../assets/cursos/actualizacion-cuidados-criticos-cardiovasculares-2026.jpg',
        summary: '../assets/cursos/resumen-congreso-cuidados-criticos-cardiovasculares.html'
      },
      {
        id: 'curso-la-fe-2027',
        group: 'cursos-unidad',
        title: 'III Curso de Asistencia Ventricular y Trasplante Cardíaco',
        description: 'Hospital Universitari i Politècnic La Fe, Valencia, 1-3 febrero 2027.',
        url: 'https://forms.cloud.microsoft/pages/responsepage.aspx?id=sPLEJpzX2EibbGBSSkjxKNHinKB82hhEgNx0arw_KzFUMjNLTUU1RU5WMFNTRUNZQ1BMSkpTME9CUi4u&route=shorturl',
        image: '../assets/cursos/la-fe-asistencia-ventricular-2027.png',
        imageTall: true,
        program: '../assets/cursos/programme-book-la-fe-2027.pdf',
        direct: true
      }
    ]
  }
];

const state = {
  sectionId: null,
  itemId: null
};

const els = {
  nav: document.getElementById('sectionNav'),
  main: document.querySelector('.main'),
  topbar: document.querySelector('.topbar'),
  title: document.getElementById('pageTitle'),
  pageBrand: document.getElementById('pageBrand'),
  crumbs: document.getElementById('crumbs'),
  meta: document.getElementById('pageMeta'),
  viewer: document.getElementById('viewer')
};

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function extFromPath(path) {
  const clean = String(path || '').split('?')[0];
  const i = clean.lastIndexOf('.');
  return i >= 0 ? clean.slice(i).toLowerCase() : '';
}

function findSection(id) {
  return SECTIONS.find((s) => s.id === id) || null;
}

function findItem(section, itemId) {
  return (section.items || []).find((item) => item.id === itemId) || null;
}

function visibleItems(section) {
  return (section.items || []).filter((item) => !item.hidden);
}

function setPageBrand(on) {
  if (els.pageBrand) els.pageBrand.hidden = !on;
}

function setActiveNav(sectionId) {
  document.querySelectorAll('.folder-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.sectionId === sectionId);
    btn.setAttribute('aria-selected', btn.dataset.sectionId === sectionId ? 'true' : 'false');
  });
  const toneClass = sectionId === 'team' ? 'tone-equipo' : (sectionId ? 'tone-' + sectionId : '');
  if (els.topbar) els.topbar.className = toneClass ? 'topbar ' + toneClass : 'topbar';
  if (els.main) {
    els.main.className = toneClass ? 'main ' + toneClass : 'main';
    els.main.classList.remove('is-opening');
    void els.main.offsetWidth;
    els.main.classList.add('is-opening');
  }
  setUserMenuVisible(sectionId === 'team');
  setIconLegendVisible(sectionId === 'formacion');
}

const ICONS = {
  respiratorio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V11"/><path d="M12 13c-2.2-2-5.2-1.6-6.2 1.2C4.6 17.4 6.4 20 9 20c1.8 0 2.4-1.6 3-3.2"/><path d="M12 13c2.2-2 5.2-1.6 6.2 1.2C19.4 17.4 17.6 20 15 20c-1.8 0-2.4-1.6-3-3.2"/></svg>',
  infecciones: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
  nutricion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21c-4 0-7-2.2-7-6 0-4 7-11 7-11s7 7 7 11c0 3.8-3 6-7 6z"/><path d="M12 11c-1.5 2-1 4 .5 5"/></svg>',
  coagulacion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.2 6 10a6 6 0 0 1-12 0c0-3.8 6-10 6-10z"/></svg>',
  sedoanalgesia: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v5l-5 9a4 4 0 0 0 3.5 6h7a4 4 0 0 0 3.5-6l-5-9V3"/><path d="M8.5 14h7"/></svg>',
  hemodinamica: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg>',
  neurologico: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6a3 3 0 0 1 5.8-1A3 3 0 0 1 18 8a3 3 0 0 1 1 5 3 3 0 0 1-2 5 3 3 0 0 1-5 1 3 3 0 0 1-5-1 3 3 0 0 1-2-5 3 3 0 0 1 1-5 3 3 0 0 1 3-2z"/><path d="M12 7v10M9 10h6"/></svg>',
  formacion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8l9-4 9 4-9 4-9-4z"/><path d="M7 11v5c0 1.5 2.2 3 5 3s5-1.5 5-3v-5"/></svg>',
  cursos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/></svg>',
  equipo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="2.2"/><circle cx="16" cy="9" r="1.8"/><path d="M4.5 18c.4-2.6 2.2-4 4.5-4s4.1 1.4 4.5 4"/><path d="M13 14.2c1.3-.5 2.6-.7 3.6-.4 1.6.4 2.6 1.6 3 3.2"/></svg>',
  medicos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 10h14"/><circle cx="12" cy="12" r="9"/></svg>',
  enfermeria: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12v3a6 6 0 0 1-12 0V8z"/><path d="M9 4h6v4H9z"/><path d="M12 11v4"/><path d="M10 13h4"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
  file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l5 5v13H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v6h6"/><path d="M8 16h3M8 12h8"/></svg>',
  image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.4"/><path d="M7 17l4-4 3 3 2-2 2 3"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 10a5 5 0 0 0-7.1-.1l-2 2a5 5 0 0 0 7.1 7.1l1.1-1.1"/></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4-8 4-8-4 8-4z"/><path d="M4 12l8 4 8-4M4 16l8 4 8-4"/></svg>'
};

function iconHtml(name) {
  return '<span class="ico" aria-hidden="true">' + (ICONS[name] || ICONS.doc) + '</span>';
}

function formatUpdateDate(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  if (!match) return '';
  return match[3] + '/' + match[2] + '/' + match[1];
}

function itemIcon(item) {
  if (item.icon) {
    const logoClass = item.iconWide ? 'ico ico-logo ico-logo-wide' : 'ico ico-logo';
    return '<span class="' + logoClass + '" aria-hidden="true"><img src="' + escapeHtml(item.icon) + '" alt=""></span>';
  }
  return iconHtml(itemKind(item));
}

function itemKind(item) {
  if (item.url) return 'link';
  const parts = item.parts || [];
  if (parts.length > 1) return 'layers';
  const ext = ((parts[0] && parts[0].ext) || '').toLowerCase();
  if (ext === '.pdf') return 'file';
  if (ext === '.png' || ext === '.jpg' || ext === '.jpeg' || ext === '.webp' || ext === '.gif') return 'image';
  return 'doc';
}

function folderTab(sectionId, icon, title, lead) {
  const tone = sectionId === 'team' ? 'equipo' : icon;
  return '<button type="button" class="folder-tab' + (lead ? ' folder-lead' : '') + ' tone-' + tone + '" role="tab" data-section-id="' + escapeHtml(sectionId) + '">' +
    iconHtml(icon) +
    '<span class="nav-label">' + escapeHtml(title) + '</span>' +
  '</button>';
}

function renderNav() {
  const clinical = SECTIONS.filter((section) => section.id !== 'formacion');
  els.nav.innerHTML =
    '<div class="nav-fixed">' +
      folderTab('formacion', 'formacion', 'Formación', true) +
      folderTab('team', 'equipo', 'Equipo', true) +
    '</div>' +
    '<div class="nav-scroll">' +
      '<div class="nav-row">' +
        clinical.map((section) => folderTab(section.id, section.id, section.title, false)).join('') +
      '</div>' +
    '</div>';
  document.querySelectorAll('.folder-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.sectionId === 'team') openTeam();
      else openSection(btn.dataset.sectionId);
    });
  });
}

function setCover(on) {
  els.viewer.classList.toggle('has-cover', !!on);
}

function withIconKinds(html, item) {
  const kinds = itemIconKinds(item).join(' ');
  return html.replace(/^<([a-z]+)/, '<$1 data-icon-kinds="' + escapeHtml(kinds) + '"');
}

function sectionItemCard(section, item) {
  if (item.image && (item.url || item.summary)) {
    const thumbClass = 'course-thumb' + (item.imageTall ? ' thumb-tall' : '');
    const thumbImg = '<img src="' + escapeHtml(item.image) + '" alt="">';
    const thumb = item.summary
      ? '<a class="' + thumbClass + ' course-doc" href="' + escapeHtml(item.summary) + '" target="_blank" rel="noopener noreferrer" aria-label="Abrir el resumen de ' + escapeHtml(item.title) + '">' + thumbImg + '</a>'
      : '<button type="button" class="' + thumbClass + '" data-course-image="' + escapeHtml(item.image) + '" data-course-title="' + escapeHtml(item.title) + '" aria-label="Ampliar ' + escapeHtml(item.title) + '">' + thumbImg + '</button>';
    const dest = item.url || item.summary;
    const title = '<a class="course-title-link" href="' + escapeHtml(dest) + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="card-title">' + escapeHtml(item.title) + '</span></a>';
    const desc = '<span class="card-desc">' + escapeHtml(item.description || '') + '</span>';
    const actions = item.program
      ? '<span class="course-actions">' +
          '<a class="card-cta" href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">Inscripción</a>' +
          '<a class="card-cta course-program" href="' + escapeHtml(item.program) + '" target="_blank" rel="noopener noreferrer">Programa</a>' +
        '</span>'
      : '<a class="card-cta" href="' + escapeHtml(dest) + '" target="_blank" rel="noopener noreferrer">' + (item.url ? 'Abrir el curso' : 'Abrir') + '</a>';
    return withIconKinds(
      '<article class="course-card">' +
        '<div class="course-head">' + thumb + title + '</div>' +
        '<div class="course-foot">' + desc + actions + '</div>' +
      '</article>',
      item
    );
  }
  const banner = item.iconBanner
    ? '<span class="card-banner" aria-hidden="true"><img src="' + escapeHtml(item.icon) + '" alt=""></span>'
    : itemIcon(item);
  const updated = formatUpdateDate(item.updated);
  const head = updated && !item.iconBanner
    ? '<span class="card-icon-row">' + banner +
        '<span class="card-updated"><span class="card-updated-label">Actualización</span><time datetime="' + escapeHtml(item.updated) + '">' + escapeHtml(updated) + '</time></span>' +
      '</span>'
    : banner;
  const badge = item.cornerBadge
    ? '<span class="card-corner-badge" aria-hidden="true"><img src="' + escapeHtml(item.cornerBadge) + '" alt=""></span>'
    : '';
  const inner =
    badge +
    head +
    '<span class="card-title">' + escapeHtml(item.title) + '</span>' +
    '<span class="card-desc">' + escapeHtml(item.description || '') + '</span>' +
    '<span class="card-cta">Abrir</span>';
  const cardClass = 'card' +
    (item.iconBanner ? ' card-bannered' : '') +
    (item.iconBannerContain ? ' banner-contain' : '') +
    (item.cornerBadge ? ' has-corner-badge' : '');
  const card = item.url && item.direct
    ? '<a class="' + cardClass + '" href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">' + inner + '</a>'
    : '<button type="button" class="' + cardClass + '" data-item-id="' + escapeHtml(item.id) + '">' + inner + '</button>';
  return withIconKinds(cardWithAssignees(card, peopleForItem(section.id, item.id)), item);
}

function openCourseImage(src, title) {
  const box = document.createElement('div');
  box.className = 'poster-lightbox';
  box.innerHTML =
    '<div class="course-zoom" role="dialog" aria-modal="true" aria-label="' + escapeHtml(title) + '">' +
      '<header><button type="button" class="btn btn-accent" id="courseZoomClose">Cerrar</button></header>' +
      '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(title) + '">' +
    '</div>';
  document.body.appendChild(box);
  function close() {
    box.remove();
    document.removeEventListener('keydown', onKey);
  }
  function onKey(event) {
    if (event.key === 'Escape') close();
  }
  document.addEventListener('keydown', onKey);
  box.querySelector('#courseZoomClose').addEventListener('click', close);
  box.addEventListener('click', (event) => {
    if (event.target === box) close();
  });
}

function renderSectionSubtitle(section) {
  els.crumbs.textContent = 'UCC Cardiológicos HM / ' + section.title;
}

function showFormFolder(groupId) {
  const folders = document.querySelector('.form-folders');
  const tabs = [...document.querySelectorAll('.form-folder-tab')];
  tabs.forEach((btn) => {
    const on = btn.dataset.folder === groupId;
    btn.classList.toggle('is-on', on);
    btn.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  document.querySelectorAll('.form-folder-panel').forEach((panel) => {
    panel.classList.toggle('is-on', panel.dataset.folder === groupId);
  });
  if (folders) folders.classList.toggle('is-first', !!(tabs[0] && tabs[0].dataset.folder === groupId));
}

function bindSectionItems(section) {
  els.viewer.querySelectorAll('[data-item-id]').forEach((btn) => {
    btn.addEventListener('click', () => openItem(section.id, btn.dataset.itemId));
  });
  els.viewer.querySelectorAll('[data-course-image]').forEach((btn) => {
    btn.addEventListener('click', () => openCourseImage(btn.dataset.courseImage, btn.dataset.courseTitle || ''));
  });
}

function openSection(sectionId) {
  setCover(false);
  const section = findSection(sectionId);
  if (!section) return;
  state.sectionId = section.id;
  state.itemId = null;
  setActiveNav(section.id);
  els.title.textContent = section.title;
  setPageBrand(section.id === 'formacion');
  showSectionTeam(section.id);
  renderSectionSubtitle(section);
  const items = visibleItems(section);
  els.meta.textContent = items.length
    ? (items.length + ' recurso' + (items.length === 1 ? '' : 's'))
    : 'Sin protocolos todavía';
  if (!items.length) {
    els.viewer.innerHTML =
    '<div class="panel tone-' + escapeHtml(section.id) + '">' +
      '<div class="empty">' +
        '<strong>' + escapeHtml(section.title) + '</strong>' +
        'Sin protocolos todavía. Esta sección está preparada para añadir contenido más adelante.' +
      '</div>' +
    '</div>';
    return;
  }

  if (section.groups && section.groups.length) {
    const present = section.groups.filter((group) => items.some((item) => item.group === group.id));
    const tabs = present.map((group, index) =>
      '<button type="button" class="form-folder-tab tone-' + escapeHtml(group.tone || section.id) + (index === 0 ? ' is-on' : '') + '" role="tab" data-folder="' + escapeHtml(group.id) + '" aria-selected="' + (index === 0 ? 'true' : 'false') + '">' +
        escapeHtml(group.title) +
      '</button>'
    ).join('');
    const panels = present.map((group, index) => {
      const groupItems = items.filter((item) => item.group === group.id);
      const cards = groupItems.map((item) => sectionItemCard(section, item)).join('');
      const grid = groupItems.every((item) => item.image && (item.url || item.summary)) ? 'course-grid' : 'grid';
      return '<section class="form-folder-panel tone-' + escapeHtml(group.tone || section.id) + (index === 0 ? ' is-on' : '') + '" id="grupo-' + escapeHtml(group.id) + '" data-folder="' + escapeHtml(group.id) + '">' +
        '<div class="' + grid + '">' + cards + '</div>' +
      '</section>';
    }).join('');
    els.viewer.innerHTML =
      '<div class="panel tone-' + escapeHtml(section.id) + '">' +
        '<div class="form-folders is-first">' +
          '<div class="form-folder-tabs" role="tablist">' + tabs + '</div>' +
          panels +
        '</div>' +
      '</div>';
    els.viewer.querySelectorAll('.form-folder-tab').forEach((btn) => {
      btn.addEventListener('click', () => showFormFolder(btn.dataset.folder));
    });
    bindSectionItems(section);
    applyIconFilter();
    return;
  }

  const cards = items.map((item) => sectionItemCard(section, item)).join('');

  const posters = section.posters || (section.poster ? [section.poster] : []);
  const poster = posters.length
    ? '<div class="poster-row">' + posters.map((item) =>
        '<div class="poster-card">' +
          '<div class="poster-stage" style="--pw:' + item.width + ';--ph:' + item.height + '">' +
            '<iframe title="' + escapeHtml(item.title) + '" src="' + escapeHtml(item.path) + '" tabindex="-1"></iframe>' +
            '<button type="button" class="poster-open" data-poster="' + escapeHtml(item.title) + '" aria-label="Ampliar ' + escapeHtml(item.title) + '"><span>Ampliar</span></button>' +
          '</div>' +
          '<p class="poster-name">' + escapeHtml(item.title) + '</p>' +
        '</div>'
      ).join('') + '</div>'
    : '';

  els.viewer.innerHTML =
    '<div class="panel tone-' + escapeHtml(section.id) + '">' +
      '<p class="panel-lead">Elige un protocolo o herramienta de ' + escapeHtml(section.title) + '.</p>' +
      '<div class="grid">' + cards + '</div>' +
      poster +
    '</div>';

  bindSectionItems(section);
  applyIconFilter();
  els.viewer.querySelectorAll('.poster-open').forEach((posterBtn) => {
    const item = posters.find((entry) => entry.title === posterBtn.dataset.poster);
    if (item) posterBtn.addEventListener('click', () => openPoster(item));
  });
}

function openPoster(poster) {
  const box = document.createElement('div');
  box.className = 'poster-lightbox' + (poster.fullWidth ? ' is-full' : '');
  const sheetW = poster.fullWidth ? '100%' : ((poster.width || 760) + 2) + 'px';
  box.innerHTML =
    '<div class="poster-sheet' + (poster.fullWidth ? ' is-full' : '') + '" style="--poster-w:' + sheetW + '" role="dialog" aria-modal="true" aria-label="' + escapeHtml(poster.title) + '">' +
      '<header>' +
        '<button type="button" class="btn btn-accent" id="posterClose">Cerrar</button>' +
      '</header>' +
      '<iframe title="' + escapeHtml(poster.title) + '"></iframe>' +
    '</div>';
  document.body.appendChild(box);
  const frame = box.querySelector('iframe');
  function applyZoom() {
    if (!poster.fullWidth) return;
    try {
      if (frame.contentWindow && typeof frame.contentWindow.ajustarPoster === 'function') {
        frame.contentWindow.ajustarPoster(true);
      }
    } catch (err) {}
  }
  frame.addEventListener('load', applyZoom);
  frame.src = poster.path;
  function close() {
    box.remove();
    document.removeEventListener('keydown', onKey);
  }
  function onKey(event) {
    if (event.key === 'Escape') close();
  }
  document.addEventListener('keydown', onKey);
  box.querySelector('#posterClose').addEventListener('click', close);
  box.addEventListener('click', (event) => {
    if (event.target === box) close();
  });
}

function openItem(sectionId, itemId) {
  setCover(false);
  const section = findSection(sectionId);
  const item = findItem(section, itemId);
  if (!section || !item) return;
  state.sectionId = section.id;
  state.itemId = item.id;
  setActiveNav(section.id);
  showSectionTeam(section.id);

  if (item.url) {
    openExternal(section, item);
    return;
  }

  const parts = item.parts || [];
  if (parts.length === 1) {
    openPart(section, item, parts[0]);
    return;
  }
  if (!parts.length) {
    els.title.textContent = item.title;
    setPageBrand(false);
    els.crumbs.textContent = 'UCC Cardiológicos HM / ' + section.title + ' / ' + item.title;
    els.meta.textContent = 'Documento pendiente';
    els.viewer.innerHTML =
      '<div class="panel tone-' + escapeHtml(section.id) + '">' +
        '<div class="empty"><strong>' + escapeHtml(item.title) + '</strong>' + escapeHtml(item.description || 'El documento se añadirá más adelante.') + '</div>' +
        assigneesHtml(peopleForItem(section.id, item.id)) +
      '</div>';
    return;
  }

  els.title.textContent = item.title;
  setPageBrand(false);
  els.crumbs.textContent = 'UCC Cardiológicos HM / ' + section.title + ' / ' + item.title;
  els.meta.textContent = parts.length + ' documentos';

  if (item.menu) {
    openPartFigure(section, item, null);
    return;
  }

  const partCards = parts.map((part) => cardWithAssignees(
      '<button type="button" class="card" data-part-id="' + escapeHtml(part.id) + '">' +
        iconHtml(itemKind(part)) +
        '<span class="card-title">' + escapeHtml(part.title) + '</span>' +
        '<span class="card-desc">' + escapeHtml(part.description || '') + '</span>' +
        '<span class="card-cta">Abrir</span>' +
      '</button>',
      peopleForItem(section.id, item.id)
    )
  ).join('');

  els.viewer.innerHTML =
    '<div class="panel tone-' + escapeHtml(section.id) + '">' +
      '<div class="panel-head">' +
        '<p class="panel-lead" style="margin:0">Elige la parte que quieres visualizar.</p>' +
        '<button type="button" class="btn" id="backToSectionBtn">Volver</button>' +
      '</div>' +
      '<div class="grid">' + partCards + '</div>' +
    '</div>';

  const backBtn = document.getElementById('backToSectionBtn');
  if (backBtn) backBtn.addEventListener('click', () => openSection(section.id));
  els.viewer.querySelectorAll('[data-part-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const part = parts.find((p) => p.id === btn.dataset.partId);
      if (part) openPart(section, item, part);
    });
  });
}

function openExternal(section, item) {
  els.title.textContent = item.title;
  setPageBrand(false);
  els.crumbs.textContent = 'UCC Cardiológicos HM / ' + section.title + ' / ' + item.title;
  els.meta.textContent = 'Enlace externo';
  els.viewer.innerHTML =
    '<div class="doc-view">' +
      '<div class="doc-toolbar">' +
        '<div class="doc-toolbar-title">' + escapeHtml(item.title) + '</div>' +
        '<div class="doc-toolbar-actions">' +
          '<a class="btn" href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">Abrir en pestaña</a>' +
          '<button type="button" class="btn btn-accent" id="closeDocBtn">Cerrar</button>' +
        '</div>' +
      '</div>' +
      '<iframe class="doc-frame" title="' + escapeHtml(item.title) + '" src="' + escapeHtml(item.url) + '"></iframe>' +
      assigneesHtml(peopleForItem(section.id, item.id)) +
    '</div>';
  const closeBtn = document.getElementById('closeDocBtn');
  if (closeBtn) closeBtn.addEventListener('click', () => openSection(section.id));
}

function partFigureHtml(item, selectedId) {
  return '<div class="part-figure" role="group" aria-label="Documentos del protocolo">' +
    (item.parts || []).map((part) =>
      '<button type="button" class="part-figure-icon' + (part.id === selectedId ? ' is-on' : '') + '" data-part-id="' + escapeHtml(part.id) + '" aria-pressed="' + (part.id === selectedId ? 'true' : 'false') + '" aria-label="' + escapeHtml(part.title) + '">' +
        iconHtml(itemKind(part)) +
        '<span>' + escapeHtml(part.short || part.title) + '</span>' +
      '</button>'
    ).join('') +
    '<button type="button" class="part-figure-close" id="closePartMenuBtn">Cerrar</button>' +
  '</div>';
}

function partPreviewHtml(part) {
  const src = part.path;
  return '<div class="part-preview">' +
    '<div class="doc-toolbar">' +
      '<div class="doc-toolbar-title">' + escapeHtml(part.title) + '</div>' +
      '<div class="doc-toolbar-actions">' +
        '<a class="btn" href="' + escapeHtml(src) + '" target="_blank" rel="noopener noreferrer">Abrir en pestaña</a>' +
        '<button type="button" class="btn btn-accent" id="closePreviewBtn">Cerrar</button>' +
      '</div>' +
    '</div>' +
    '<iframe class="doc-frame" title="' + escapeHtml(part.title) + '" src="' + escapeHtml(src) + '"></iframe>' +
  '</div>';
}

function openPartFigure(section, item, part) {
  setCover(false);
  state.sectionId = section.id;
  state.itemId = item.id;
  setActiveNav(section.id);
  els.title.textContent = section.title;
  setPageBrand(false);
  showSectionTeam(section.id);
  renderSectionSubtitle(section);
  const items = visibleItems(section);
  els.meta.textContent = part ? part.title : items.length + ' recurso' + (items.length === 1 ? '' : 's');

  const banner = itemIcon(item);
  const updated = formatUpdateDate(item.updated);
  const head = updated
    ? '<span class="card-icon-row">' + banner +
        '<span class="card-updated"><span class="card-updated-label">Actualización</span><time datetime="' + escapeHtml(item.updated) + '">' + escapeHtml(updated) + '</time></span>' +
      '</span>'
    : banner;

  const cards = items.map((entry) => {
    if (entry.id !== item.id) return sectionItemCard(section, entry);
    const figureCard =
      '<div class="card part-figure-card">' +
        head +
        '<span class="card-title">' + escapeHtml(item.title) + '</span>' +
        '<span class="card-desc">' + escapeHtml(item.description || '') + '</span>' +
        '<span class="card-cta">Abrir</span>' +
      '</div>';
    return '<div class="part-menu-block">' +
      cardWithAssignees(withIconKinds(figureCard, item), peopleForItem(section.id, item.id)) +
      partFigureHtml(item, part && part.id) +
    '</div>';
  }).join('');

  const posters = section.posters || (section.poster ? [section.poster] : []);
  const poster = posters.length
    ? '<div class="poster-row">' + posters.map((entry) =>
        '<div class="poster-card">' +
          '<div class="poster-stage" style="--pw:' + entry.width + ';--ph:' + entry.height + '">' +
            '<iframe title="' + escapeHtml(entry.title) + '" src="' + escapeHtml(entry.path) + '" tabindex="-1"></iframe>' +
            '<button type="button" class="poster-open" data-poster="' + escapeHtml(entry.title) + '" aria-label="Ampliar ' + escapeHtml(entry.title) + '"><span>Ampliar</span></button>' +
          '</div>' +
          '<p class="poster-name">' + escapeHtml(entry.title) + '</p>' +
        '</div>'
      ).join('') + '</div>'
    : '';

  els.viewer.innerHTML =
    '<div class="panel tone-' + escapeHtml(section.id) + ' part-split' + (part ? ' has-preview' : '') + '">' +
      '<div class="part-split-main">' +
        '<p class="panel-lead">Elige un protocolo o herramienta de ' + escapeHtml(section.title) + '.</p>' +
        '<div class="grid">' + cards + '</div>' +
        poster +
      '</div>' +
      (part ? partPreviewHtml(part) : '') +
    '</div>';

  bindSectionItems(section);
  els.viewer.querySelectorAll('.poster-open').forEach((posterBtn) => {
    const posterItem = posters.find((entry) => entry.title === posterBtn.dataset.poster);
    if (posterItem) posterBtn.addEventListener('click', () => openPoster(posterItem));
  });
  els.viewer.querySelectorAll('.part-figure-icon').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = (item.parts || []).find((entry) => entry.id === btn.dataset.partId);
      if (next) openPartFigure(section, item, next);
    });
  });
  const closeBtn = document.getElementById('closePreviewBtn');
  if (closeBtn) closeBtn.addEventListener('click', () => openPartFigure(section, item, null));
  const closeMenuBtn = document.getElementById('closePartMenuBtn');
  if (closeMenuBtn) closeMenuBtn.addEventListener('click', () => openSection(section.id));
}

function openPart(section, item, part) {
  if (!part) return;
  if (item.menu) {
    openPartFigure(section, item, part);
    return;
  }
  const ext = (part.ext || extFromPath(part.path) || '').toLowerCase();
  const src = part.path;
  els.title.textContent = part.title;
  setPageBrand(false);
  els.crumbs.textContent = 'UCC Cardiológicos HM / ' + section.title + ' / ' + item.title + ' / ' + part.title;
  els.meta.textContent = ext ? ext.replace('.', '').toUpperCase() : 'Documento';

  const backTarget = (item.parts || []).length > 1
    ? () => openItem(section.id, item.id)
    : () => openSection(section.id);

  const enlarge = part.enlarge
    ? {
        title: part.title,
        path: src + (src.indexOf('?') === -1 ? '?' : '&') + 'modo=ampliado',
        fullWidth: true
      }
    : null;

  let body = '';
  if (ext === '.png' || ext === '.jpg' || ext === '.jpeg' || ext === '.webp' || ext === '.gif') {
    body = '<div class="doc-image-wrap"><img src="' + escapeHtml(src) + '" alt="' + escapeHtml(part.title) + '"></div>';
  } else if (enlarge) {
    body =
      '<div class="doc-poster">' +
        '<iframe class="doc-frame" title="' + escapeHtml(part.title) + '" src="' + escapeHtml(src) + '" tabindex="-1"></iframe>' +
        '<button type="button" class="poster-open" id="enlargeDocHit" aria-label="Ampliar ' + escapeHtml(part.title) + '"><span>Ampliar</span></button>' +
      '</div>';
  } else {
    body = '<iframe class="doc-frame" title="' + escapeHtml(part.title) + '" src="' + escapeHtml(src) + '"></iframe>';
  }

  els.viewer.innerHTML =
    '<div class="doc-view">' +
      '<div class="doc-toolbar">' +
        '<div class="doc-toolbar-title">' + escapeHtml(part.title) + '</div>' +
        '<div class="doc-toolbar-actions">' +
          (enlarge ? '<button type="button" class="btn" id="enlargeDocBtn">Ampliar</button>' : '') +
          '<a class="btn" href="' + escapeHtml(src) + '" target="_blank" rel="noopener noreferrer">Abrir en pestaña</a>' +
          '<button type="button" class="btn btn-accent" id="closeDocBtn">Cerrar</button>' +
        '</div>' +
      '</div>' +
      body +
      assigneesHtml(peopleForItem(section.id, item.id)) +
    '</div>';

  const closeBtn = document.getElementById('closeDocBtn');
  if (closeBtn) closeBtn.addEventListener('click', backTarget);
  if (enlarge) {
    const open = () => openPoster(enlarge);
    const enlargeBtn = document.getElementById('enlargeDocBtn');
    const enlargeHit = document.getElementById('enlargeDocHit');
    if (enlargeBtn) enlargeBtn.addEventListener('click', open);
    if (enlargeHit) enlargeHit.addEventListener('click', open);
  }
}

const TEAM_KEY = 'uccc-equipo-v1';
const TEAM_COLORS = ['#0b5f73', '#8a3d08', '#146b34', '#9a1236', '#5b21b6', '#9a3412', '#1e3a8a', '#0f5c56', '#3d4f5f'];
const TEAM_SHAPES = [
  { id: 'circle', label: 'Círculo' },
  { id: 'rounded', label: 'Redondeado' },
  { id: 'hex', label: 'Hexágono' },
  { id: 'diamond', label: 'Rombo' },
  { id: 'shield', label: 'Escudo' },
  { id: 'square', label: 'Cuadrado' },
  { id: 'pentagon', label: 'Pentágono' },
  { id: 'octagon', label: 'Octágono' },
  { id: 'arch', label: 'Arco' }
];
const TEAM_ROLES = [
  { id: 'medicos', title: 'Médic@s', icon: 'medicos' },
  { id: 'enfermeria', title: 'Enfermería', icon: 'enfermeria' }
];
const PERSON_SVG = {
  man: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="15" r="9"/><path d="M8 58V40c0-10 8-16 24-16s24 6 24 16v18z"/></svg>',
  woman: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M18 20c0-8 6-14 14-14s14 6 14 14v20c0 2-1 3-2 3h-3V24c0-5-4-9-9-9s-9 4-9 9v19h-3c-1 0-2-1-2-3z"/><circle cx="32" cy="20" r="8"/><path d="M22 42h20l8 16H14z"/></svg>'
};

function normalizeRole(role) {
  return role === 'enfermeria' ? 'enfermeria' : 'medicos';
}

function defaultTeam() {
  return TEAM_COLORS.map((color, index) => ({
    id: 'p' + (index + 1),
    name: '',
    role: 'medicos',
    color: color,
    shape: TEAM_SHAPES[index % TEAM_SHAPES.length].id,
    mark: index % 2 === 0 ? 'woman' : 'man',
    target: ''
  }));
}

function personFrom(person, found) {
  if (!found || typeof found !== 'object') return person;
  const shape = TEAM_SHAPES.some((item) => item.id === found.shape) ? found.shape : person.shape;
  const mark = found.mark === 'initials' || found.mark === 'man' || found.mark === 'woman' ? found.mark : person.mark;
  const color = /^#[0-9a-fA-F]{6}$/.test(found.color || '') ? found.color : person.color;
  const listed = Array.isArray(found.targets) ? found.targets : (found.target ? [found.target] : []);
  const targets = listed.filter((target) => typeof target === 'string' && target.trim());
  return {
    id: person.id,
    name: String(found.name || '').slice(0, 40),
    role: normalizeRole(found.role || person.role),
    color: color,
    shape: shape,
    mark: mark,
    target: targets[0] || '',
    targets: targets
  };
}

function peopleByRole(roleId) {
  return team.filter((person) => normalizeRole(person.role) === roleId);
}

function personTargets(person) {
  if (!person) return [];
  if (Array.isArray(person.targets) && person.targets.length) {
    return person.targets.filter((target) => typeof target === 'string' && target.trim());
  }
  return person.target ? [person.target] : [];
}

function mergeTeam(base, entries, skipEmpty) {
  if (!Array.isArray(entries)) return base;
  const merged = base.map((person) => {
    const found = entries.find((entry) => entry && entry.id === person.id);
    if (!found) return person;
    const publishedTargets = Array.isArray(found.targets) ? found.targets : [];
    if (skipEmpty && !String(found.name || '').trim() && !String(found.target || '').trim() && !publishedTargets.some((target) => String(target || '').trim())) return person;
    return personFrom(person, found);
  });
  const known = new Set(base.map((person) => person.id));
  entries.forEach((entry) => {
    if (!entry || typeof entry.id !== 'string' || known.has(entry.id)) return;
    const name = String(entry.name || '').trim();
    const target = String(entry.target || '').trim();
    const extra = Array.isArray(entry.targets) ? entry.targets.some((item) => String(item || '').trim()) : false;
    if (skipEmpty && !name && !target && !extra) return;
    merged.push(personFrom({
      id: entry.id,
      name: '',
      role: normalizeRole(entry.role),
      color: '#146b34',
      shape: 'circle',
      mark: 'man',
      target: ''
    }, entry));
  });
  return merged;
}

async function loadTeam() {
  const base = defaultTeam();
  let published = [];
  try {
    const response = await fetch('equipo.json?v=20261209b');
    if (response.ok) published = await response.json();
  } catch (err) {}
  try { localStorage.removeItem(TEAM_KEY); } catch (err) {}
  return mergeTeam(base, published, false);
}

let team = defaultTeam();

function peopleForSection(sectionId) {
  return team.filter((person) => personTargets(person).some((target) => {
    const ref = targetParts(target);
    return ref.sectionId === sectionId && (ref.kind === 'section' || ref.kind === 'item');
  }));
}

function peopleForItem(sectionId, itemId) {
  return team.filter((person) => personTargets(person).some((target) => {
    const ref = targetParts(target);
    return ref.kind === 'item' && ref.sectionId === sectionId && ref.itemId === itemId;
  }));
}

function givenName(name) {
  const part = String(name || '').trim().split(/\s+/)[0];
  return part || 'Sin nombre';
}

function personAvatar(person, sizeClass) {
  const name = person.name || 'Sin nombre';
  const role = normalizeRole(person.role);
  const avatar =
    '<span class="' + sizeClass + ' shape-' + escapeHtml(person.shape) + '" style="background:' + escapeHtml(person.color) + ';color:' + inkFor(person.color) + '" title="' + escapeHtml(name) + '">' +
      avatarInner(person) +
    '</span>';
  if (role !== 'enfermeria') return avatar;
  return '<span class="avatar-ring role-enfermeria" title="' + escapeHtml(name) + '">' + avatar + '</span>';
}

function miniAvatar(person) {
  return personAvatar(person, 'mini-avatar');
}

function assigneeChip(person) {
  return '<span class="assignee-chip">' + miniAvatar(person) + '<span class="assignee-given">' + escapeHtml(givenName(person.name)) + '</span></span>';
}

function assigneesHtml(people) {
  if (!people.length) return '';
  return '<span class="card-assignees">' + people.map(assigneeChip).join('') + '</span>';
}

function cardWithAssignees(cardHtml, people) {
  const icons = assigneesHtml(people);
  if (!icons) return cardHtml;
  return '<div class="card-slot">' + cardHtml + icons + '</div>';
}

function showSectionTeam(sectionId) {
  const box = document.getElementById('sectionTeam');
  if (!box) return;
  const people = sectionId ? peopleForSection(sectionId) : [];
  box.hidden = people.length === 0;
  box.innerHTML = people.map((person) => {
    const name = person.name || 'Sin nombre';
    return '<span class="section-person">' + miniAvatar(person) + '<span>' + escapeHtml(name) + '</span></span>';
  }).join('');
}

function saveTeam() {
  try { localStorage.setItem(TEAM_KEY, JSON.stringify(team)); } catch (err) {}
}

function personInitials(name) {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '·';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function inkFor(hex) {
  const raw = String(hex || '').replace('#', '');
  if (raw.length !== 6) return '#fff';
  const r = parseInt(raw.slice(0, 2), 16);
  const g = parseInt(raw.slice(2, 4), 16);
  const b = parseInt(raw.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 165 ? '#1c2422' : '#fff';
}

function targetParts(target) {
  const bits = String(target || '').split(':');
  return { kind: bits[0] || '', sectionId: bits[1] || '', itemId: bits[2] || '' };
}

function targetLabel(target) {
  const ref = targetParts(target);
  const section = findSection(ref.sectionId);
  if (!section) return 'Sin sección';
  if (ref.kind === 'section') return section.title;
  const item = findItem(section, ref.itemId);
  return item ? section.title + ' · ' + item.title : 'Sin sección';
}

function assignmentChecks(selected) {
  const chosen = new Set(Array.isArray(selected) ? selected : (selected ? [selected] : []));
  return SECTIONS.map((section) => {
    const whole = 'section:' + section.id;
    const items = (section.items || []).filter((item) => item.group !== 'cursos-unidad' && (!item.hidden || chosen.has('item:' + section.id + ':' + item.id))).map((item) => {
      const value = 'item:' + section.id + ':' + item.id;
      return '<label class="team-check"><input type="checkbox" name="targets" value="' + escapeHtml(value) + '"' + (chosen.has(value) ? ' checked' : '') + '>' + escapeHtml(item.title) + '</label>';
    }).join('');
    return '<fieldset class="team-check-group"><legend>' + escapeHtml(section.title) + '</legend>' +
      '<label class="team-check"><input type="checkbox" name="targets" value="' + escapeHtml(whole) + '"' + (chosen.has(whole) ? ' checked' : '') + '>Sección completa</label>' +
      items +
    '</fieldset>';
  }).join('');
}

function avatarInner(person) {
  if (person.mark === 'man' || person.mark === 'woman') return PERSON_SVG[person.mark];
  return escapeHtml(personInitials(person.name));
}

function openAssignment(target) {
  const ref = targetParts(target);
  if (ref.kind === 'item') openItem(ref.sectionId, ref.itemId);
  else if (ref.kind === 'section') openSection(ref.sectionId);
}

function closeTeamEditor() {
  const dialog = document.getElementById('teamDialog');
  if (dialog) dialog.remove();
}

function openTeamEditor(personId) {
  const person = team.find((entry) => entry.id === personId);
  if (!person) return;
  closeTeamEditor();
  const draft = Object.assign({}, person);
  const box = document.createElement('div');
  box.id = 'teamDialog';
  box.className = 'team-dialog';
  box.innerHTML =
    '<form class="team-sheet" role="dialog" aria-modal="true" aria-labelledby="teamEditorTitle">' +
      '<h2 id="teamEditorTitle">Personalizar</h2>' +
      '<label class="team-field"><span>Nombre</span><input type="text" name="name" maxlength="40" value="' + escapeHtml(draft.name) + '"></label>' +
      '<div class="team-field"><span>Apariencia</span><div class="team-choices" id="teamMarks"></div></div>' +
      '<div class="team-field"><span>Color</span><div class="team-swatches" id="teamColors"></div></div>' +
      '<div class="team-field"><span>Forma</span><div class="team-choices" id="teamShapes"></div></div>' +
      '<div class="team-field"><span>Protocolos</span><div class="team-protocols-box">' + assignmentChecks(personTargets(draft)) + '</div></div>' +
      '<div class="team-actions">' +
        '<button type="button" class="btn" id="teamCancel">Cancelar</button>' +
        '<button type="submit" class="btn btn-accent">Guardar</button>' +
      '</div>' +
    '</form>';
  document.body.appendChild(box);
  const form = box.querySelector('form');
  const nameInput = form.elements.name;
  nameInput.focus();

  function paintChoices() {
    box.querySelector('#teamMarks').innerHTML = [
      { id: 'initials', label: 'Iniciales' },
      { id: 'man', label: 'Hombre' },
      { id: 'woman', label: 'Mujer' }
    ].map((item) =>
      '<button type="button" class="team-choice' + (draft.mark === item.id ? ' is-on' : '') + '" data-mark="' + item.id + '">' + item.label + '</button>'
    ).join('');
    box.querySelector('#teamColors').innerHTML =
      TEAM_COLORS.map((color) =>
        '<button type="button" class="team-swatch' + (draft.color.toLowerCase() === color ? ' is-on' : '') + '" data-color="' + color + '" style="background:' + color + '" aria-label="' + color + '"></button>'
      ).join('') +
      '<input class="team-color" type="color" value="' + escapeHtml(draft.color) + '" aria-label="Color personalizado">';
    box.querySelector('#teamShapes').innerHTML = TEAM_SHAPES.map((item) =>
      '<button type="button" class="team-shape shape-' + item.id + (draft.shape === item.id ? ' is-on' : '') + '" data-shape="' + item.id + '" style="background:' + escapeHtml(draft.color) + '" aria-label="' + item.label + '"></button>'
    ).join('');
    box.querySelectorAll('[data-mark]').forEach((btn) => {
      btn.addEventListener('click', () => { draft.mark = btn.dataset.mark; paintChoices(); });
    });
    box.querySelectorAll('[data-color]').forEach((btn) => {
      btn.addEventListener('click', () => { draft.color = btn.dataset.color; paintChoices(); });
    });
    box.querySelectorAll('[data-shape]').forEach((btn) => {
      btn.addEventListener('click', () => { draft.shape = btn.dataset.shape; paintChoices(); });
    });
    const colorInput = box.querySelector('.team-color');
    colorInput.addEventListener('input', () => {
      draft.color = colorInput.value;
      box.querySelectorAll('.team-swatch').forEach((swatch) => {
        swatch.classList.toggle('is-on', swatch.dataset.color.toLowerCase() === draft.color.toLowerCase());
      });
      box.querySelectorAll('.team-shape').forEach((shape) => {
        shape.style.background = draft.color;
      });
    });
  }
  paintChoices();

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    person.name = nameInput.value.trim().slice(0, 40);
    person.mark = draft.mark;
    person.color = draft.color;
    person.shape = draft.shape;
    person.targets = [...form.querySelectorAll('input[name="targets"]:checked')].map((input) => input.value);
    person.target = person.targets[0] || '';
    saveTeam();
    closeTeamEditor();
    openTeam();
  });
  box.querySelector('#teamCancel').addEventListener('click', closeTeamEditor);
  box.addEventListener('click', (event) => { if (event.target === box) closeTeamEditor(); });
  function onKey(event) {
    if (event.key === 'Escape') {
      closeTeamEditor();
      document.removeEventListener('keydown', onKey);
    }
  }
  document.addEventListener('keydown', onKey);
}

function assignedProtocols(person) {
  const seen = new Set();
  const list = [];
  personTargets(person).forEach((target) => {
    const ref = targetParts(target);
    const section = findSection(ref.sectionId);
    if (!section) return;
    if (ref.kind === 'section') {
      visibleItems(section).forEach((item) => {
        const value = 'item:' + section.id + ':' + item.id;
        if (seen.has(value)) return;
        seen.add(value);
        list.push({ title: item.title, target: value });
      });
      return;
    }
    if (ref.kind !== 'item' || seen.has(target)) return;
    const item = findItem(section, ref.itemId);
    if (!item) return;
    seen.add(target);
    list.push({ title: item.title, target: target });
  });
  return list;
}

function roleMenuIds(roleId) {
  const suffix = roleId === 'enfermeria' ? 'Enfermeria' : 'Medicos';
  return {
    btn: 'userMenuBtn' + suffix,
    panel: 'userMenuPanel' + suffix,
    count: 'userMenuCount' + suffix
  };
}

const PROTOCOL_ICON_LEGEND = [
  {
    id: 'hm',
    src: '../assets/formacion/ecmo/icono-protocolo-hm.png',
    label: 'Protocolo de HM Hospitales'
  },
  {
    id: 'enfermeria',
    src: '../assets/formacion/ecmo/badge-enfermeria.png',
    label: 'Material de enfermería. Va en la esquina de la ficha.'
  },
  {
    id: 'datos',
    src: '../assets/formacion/recogida-datos-ecmo/icono-recogida-datos-ecmo.png',
    label: 'Recogida de datos'
  },
  {
    id: 'manual',
    src: '../assets/formacion/valdecilla/icono-manual-soporte-mecanico.png',
    label: 'Manual externo'
  },
  {
    id: 'pdf',
    kind: 'file',
    label: 'Documento PDF'
  },
  {
    id: 'link',
    kind: 'link',
    label: 'Enlace externo'
  }
];

const selectedIconKinds = new Set(PROTOCOL_ICON_LEGEND.map((entry) => entry.id));

function itemIconKinds(item) {
  const kinds = [];
  PROTOCOL_ICON_LEGEND.forEach((entry) => {
    if (entry.src && (item.icon === entry.src || item.cornerBadge === entry.src)) kinds.push(entry.id);
  });
  if (!item.icon && !item.image) {
    const kind = itemKind(item);
    if (kind === 'file') kinds.push('pdf');
    if (kind === 'link') kinds.push('link');
  }
  return kinds;
}

function iconFilterShowsAll() {
  return selectedIconKinds.size === PROTOCOL_ICON_LEGEND.length;
}

function cardMatchesIconFilter(kinds) {
  if (iconFilterShowsAll()) return true;
  return kinds.some((id) => selectedIconKinds.has(id));
}

function protocolIconMark(entry) {
  if (entry.src) {
    return '<span class="ico ico-logo" aria-hidden="true"><img src="' + escapeHtml(entry.src) + '" alt=""></span>';
  }
  return iconHtml(entry.kind);
}

function renderIconLegend() {
  const body = document.getElementById('iconLegendBody');
  if (!body) return;
  body.innerHTML = PROTOCOL_ICON_LEGEND.map((entry) =>
    '<tr data-icon-kind="' + escapeHtml(entry.id) + '">' +
      '<td class="icon-legend-check"><input type="checkbox" data-icon-kind="' + escapeHtml(entry.id) + '"' +
        (selectedIconKinds.has(entry.id) ? ' checked' : '') +
        ' aria-label="Mostrar ' + escapeHtml(entry.label) + '"></td>' +
      '<td class="icon-legend-mark">' + protocolIconMark(entry) + '</td>' +
      '<td>' + escapeHtml(entry.label) + '</td>' +
    '</tr>'
  ).join('');
}

function applyIconFilter() {
  if (state.sectionId !== 'formacion' || state.itemId) return;
  const nodes = [...els.viewer.querySelectorAll('[data-icon-kinds]')];
  if (!nodes.length) return;
  let shown = 0;
  nodes.forEach((node) => {
    const kinds = (node.dataset.iconKinds || '').split(/\s+/).filter(Boolean);
    const show = cardMatchesIconFilter(kinds);
    node.classList.toggle('is-icon-hidden', !show);
    if (show) shown += 1;
  });
  els.viewer.querySelectorAll('.form-folder-panel').forEach((panel) => {
    const visible = panel.querySelector('[data-icon-kinds]:not(.is-icon-hidden)');
    let note = panel.querySelector('.icon-filter-empty');
    if (visible) {
      if (note) note.remove();
      return;
    }
    if (!note) {
      note = document.createElement('p');
      note.className = 'icon-filter-empty';
      note.textContent = 'Ningún recurso con los iconos seleccionados.';
      panel.appendChild(note);
    }
  });
  els.meta.textContent = shown + ' recurso' + (shown === 1 ? '' : 's');
}

function setAllIconKinds(on) {
  selectedIconKinds.clear();
  if (on) PROTOCOL_ICON_LEGEND.forEach((entry) => selectedIconKinds.add(entry.id));
  document.querySelectorAll('#iconLegendBody input[data-icon-kind]').forEach((input) => {
    input.checked = on;
  });
  applyIconFilter();
}

function placeIconLegend() {
  const btn = document.getElementById('iconLegendBtn');
  const panel = document.getElementById('iconLegendPanel');
  if (!btn || !panel || panel.hidden) return;
  const rect = btn.getBoundingClientRect();
  const margin = 12;
  const width = Math.min(480, window.innerWidth - margin * 2);
  const maxRight = window.innerWidth - width - margin;
  let right = window.innerWidth - rect.right;
  right = Math.min(right, maxRight);
  right = Math.max(margin, right);
  panel.style.width = width + 'px';
  panel.style.right = right + 'px';
  panel.style.top = Math.round(rect.bottom + 8) + 'px';
}

function closeIconLegend() {
  const btn = document.getElementById('iconLegendBtn');
  const panel = document.getElementById('iconLegendPanel');
  if (btn) btn.setAttribute('aria-expanded', 'false');
  if (panel) panel.hidden = true;
}

function setIconLegendVisible(on) {
  const root = document.getElementById('iconLegend');
  if (!root) return;
  root.hidden = !on;
  closeIconLegend();
}

function bindIconLegend() {
  const root = document.getElementById('iconLegend');
  const btn = document.getElementById('iconLegendBtn');
  const panel = document.getElementById('iconLegendPanel');
  if (!root || !btn || root.dataset.bound) return;
  root.dataset.bound = '1';
  renderIconLegend();
  const body = document.getElementById('iconLegendBody');
  if (body) {
    body.addEventListener('change', (event) => {
      const input = event.target.closest('input[data-icon-kind]');
      if (!input) return;
      if (input.checked) selectedIconKinds.add(input.dataset.iconKind);
      else selectedIconKinds.delete(input.dataset.iconKind);
      applyIconFilter();
    });
    body.addEventListener('click', (event) => {
      if (event.target.closest('input')) return;
      const row = event.target.closest('tr[data-icon-kind]');
      if (!row) return;
      const input = row.querySelector('input[data-icon-kind]');
      if (!input) return;
      input.checked = !input.checked;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }
  const selectAll = document.getElementById('iconLegendAll');
  const selectNone = document.getElementById('iconLegendNone');
  if (selectAll) selectAll.addEventListener('click', () => setAllIconKinds(true));
  if (selectNone) selectNone.addEventListener('click', () => setAllIconKinds(false));
  btn.addEventListener('click', (event) => {
    event.stopPropagation();
    const open = btn.getAttribute('aria-expanded') !== 'true';
    closeUserMenu();
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (panel) panel.hidden = !open;
    if (open) placeIconLegend();
  });
  window.addEventListener('resize', placeIconLegend);
  document.addEventListener('click', (event) => {
    if (root.hidden || root.contains(event.target)) return;
    closeIconLegend();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeIconLegend();
  });
}

function closeUserMenu(exceptRole) {
  TEAM_ROLES.forEach((role) => {
    if (exceptRole && role.id === exceptRole) return;
    const ids = roleMenuIds(role.id);
    const btn = document.getElementById(ids.btn);
    const panel = document.getElementById(ids.panel);
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (panel) panel.hidden = true;
  });
}

function setUserMenuVisible(on) {
  const menu = document.getElementById('userMenu');
  if (!menu) return;
  menu.hidden = !on;
  if (!on) closeUserMenu();
}

function renderRoleMenu(roleId) {
  const ids = roleMenuIds(roleId);
  const panel = document.getElementById(ids.panel);
  if (!panel) return;
  const people = peopleByRole(roleId);
  const countEl = document.getElementById(ids.count);
  const btn = document.getElementById(ids.btn);
  const role = TEAM_ROLES.find((item) => item.id === roleId);
  const label = (role && role.title) || roleId;
  if (countEl) countEl.textContent = String(people.length);
  if (btn) {
    const caption = label + ' ' + people.length;
    btn.setAttribute('aria-label', caption);
    btn.title = caption;
  }
  panel.innerHTML = people.length
    ? people.map((person) => {
        const name = person.name || 'Sin nombre';
        const protocols = assignedProtocols(person);
        const list = protocols.length
          ? '<ul class="user-menu-protocols">' + protocols.map((item) =>
              '<li><button type="button" data-team-go="' + escapeHtml(item.target) + '">' + escapeHtml(item.title) + '</button></li>'
            ).join('') + '</ul>'
          : '<p class="user-menu-empty">Sin protocolos</p>';
        return '<article class="user-menu-person">' +
          '<div class="user-menu-identity">' +
            personAvatar(person, 'avatar') +
            '<span class="team-name">' + escapeHtml(name) + '</span>' +
          '</div>' +
          list +
        '</article>';
      }).join('')
    : '<p class="user-menu-empty">Sin personas</p>';
  panel.querySelectorAll('[data-team-go]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeUserMenu();
      openAssignment(btn.dataset.teamGo);
    });
  });
}

function renderUserMenu() {
  TEAM_ROLES.forEach((role) => renderRoleMenu(role.id));
}

function bindUserMenu() {
  const root = document.getElementById('userMenu');
  if (!root || root.dataset.bound) return;
  root.dataset.bound = '1';
  TEAM_ROLES.forEach((role) => {
    const ids = roleMenuIds(role.id);
    const btn = document.getElementById(ids.btn);
    if (!btn) return;
    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      closeIconLegend();
      const panel = document.getElementById(ids.panel);
      const open = btn.getAttribute('aria-expanded') !== 'true';
      closeUserMenu(open ? role.id : null);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (panel) panel.hidden = !open;
    });
  });
  document.addEventListener('click', (event) => {
    const menu = document.getElementById('userMenu');
    if (!menu || menu.hidden || menu.contains(event.target)) return;
    closeUserMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeUserMenu();
  });
}

function openTeam() {
  state.sectionId = null;
  state.itemId = null;
  setActiveNav('team');
  els.title.textContent = 'Equipo';
  setPageBrand(false);
  showSectionTeam(null);
  els.crumbs.textContent = 'UCC Cardiológicos HM / Equipo';
  setCover(false);
  els.meta.textContent = '';
  renderUserMenu();
  const blocks = SECTIONS.filter((section) => section.id !== 'formacion').map((section) => {
    const docs = visibleItems(section).map((item) => {
      const people = peopleForItem(section.id, item.id);
      return '<li class="team-row">' +
        '<button type="button" class="team-link" data-tree-item="' + escapeHtml(section.id + ':' + item.id) + '">' + escapeHtml(item.title) + '</button>' +
        (people.length ? '<span class="team-chips">' + people.map(assigneeChip).join('') + '</span>' : '') +
      '</li>';
    }).join('');
    return '<section class="team-block tone-' + escapeHtml(section.id) + '">' +
      '<button type="button" class="team-block-title" data-tree-section="' + escapeHtml(section.id) + '">' +
        iconHtml(section.id) +
        '<span>' + escapeHtml(section.title) + '</span>' +
      '</button>' +
      '<ul class="team-rows">' + docs + '</ul>' +
    '</section>';
  }).join('');
  els.viewer.innerHTML = '<div class="team-page">' + blocks + '</div>';
  els.viewer.querySelectorAll('[data-tree-section]').forEach((btn) => {
    btn.addEventListener('click', () => openSection(btn.dataset.treeSection));
  });
  els.viewer.querySelectorAll('[data-tree-item]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const bits = btn.dataset.treeItem.split(':');
      openItem(bits[0], bits[1]);
    });
  });
}

loadTeam().then((loaded) => {
  team = loaded;
  renderNav();
  openSection('formacion');
});

bindUserMenu();
bindIconLegend();
