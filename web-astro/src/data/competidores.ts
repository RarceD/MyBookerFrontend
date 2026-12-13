// Datos públicos de la competencia, sacados de sus webs el 12-dic-2026 (ReservaDeportes, 13-dic-2026). Revisar antes de cada actualización.
export const revisado = '2026-12-12';

export const nosotros = {
  puesta: 'La hacemos nosotros: pistas, horarios y normas',
  altas: 'Carta con un código para cada vivienda. Una cuenta por vivienda',
  sinCorreo: 'Le creamos la cuenta nosotros',
  dudas: 'Las contestamos nosotros, no el administrador',
  queEs: 'Solo reservas de pistas y salas, hechas a fondo',
  precio: 'Una cuota al año por vivienda, en una factura. Alta incluida',
  prueba: 'Funciona desde el primer día. Si la junta vota que no, se apaga sin coste',
};

export interface Competidor {
  slug: string; nombre: string; web: string; precios: string;
  resumen: string; titulo: string; descripcion: string;
  filas: { puesta: string; altas: string; sinCorreo: string; dudas: string; queEs: string; precio: string; prueba: string };
  cuandoEllos: string; cuandoNosotros: string;
  diferencias: [string, string][];
  preguntas: [string, string][];
}

export const competidores: Competidor[] = [
  {
    slug: 'apoing', nombre: 'Apoing', web: 'https://www.apoing.com/es/index', precios: 'https://www.apoing.com/es/index',
    titulo: 'Alternativa a Apoing para urbanizaciones | MeApunto',
    descripcion: 'Apoing es gratis y lo configuras tú. MeApunto te lo deja montado, manda una carta con código a cada vivienda y atiende a los vecinos. Comparativa con datos de su web.',
    resumen: 'Apoing es una app gratuita de reservas para todo tipo de grupos: comunidades, clubes, ayuntamientos, colegios y empresas. La creas tú, añades las instalaciones y la gente se une con un código, una invitación o pidiendo acceso.',
    filas: {
      puesta: 'La configuras tú («en una tarde», según su web)',
      altas: 'Cada persona crea su cuenta y se une con código, invitación o pidiendo acceso',
      sinCorreo: 'Necesita crear su cuenta (correo, Google o Apple)',
      dudas: 'Guías de ayuda en su web',
      queEs: 'Reservas para cualquier grupo: comunidades, ayuntamientos, colegios, empresas',
      precio: 'Gratis. Funciones Pro «gratis por ahora»',
      prueba: 'Gratis, sin tarjeta',
    },
    cuandoEllos: 'Si la junta o un vecino con tiempo quiere montarlo y mantenerlo por su cuenta, y el presupuesto es cero, Apoing encaja.',
    cuandoNosotros: 'Si quieres que alguien lo deje funcionando, que cada vivienda tenga su cuenta sin perseguir a nadie y que las dudas de los vecinos no lleguen al administrador, encaja MeApunto.',
    diferencias: [
      ['Quién lo pone en marcha', 'En Apoing lo haces tú: creas la comunidad, las instalaciones y las normas. En MeApunto lo hacemos nosotros y te lo entregamos funcionando.'],
      ['Cómo entran los vecinos', 'En Apoing cada vecino se registra y se une. En MeApunto cada vivienda recibe una carta con su código: una cuenta por vivienda, sin duplicados ni altas a mano.'],
      ['A quién llama el vecino', 'Con una herramienta gratuita, las dudas acaban en el presidente o en el administrador. En MeApunto las contestamos nosotros.'],
      ['El precio', 'Apoing es gratis y anuncia que sus funciones Pro son «gratis por ahora». MeApunto cuesta una cuota anual cerrada, con alta y atención incluidas.'],
    ],
    preguntas: [
      ['¿Apoing es gratis?', 'Según su web, crear la comunidad es gratis y sin tarjeta, y sus funciones Pro están «gratis por ahora». Consulta su web para ver las condiciones actuales.'],
      ['¿Puedo pasar de Apoing a MeApunto?', 'Sí. Nos dices las instalaciones, horarios y normas que tenéis y lo montamos igual. Después mandamos las cartas con los códigos a cada vivienda.'],
    ],
  },
  {
    slug: 'colindar', nombre: 'Colindar', web: 'https://colindar.com/', precios: 'https://colindar.com/precios/',
    titulo: 'Alternativa a Colindar para urbanizaciones | MeApunto',
    descripcion: 'Colindar cobra 99 € de alta y módulos aparte. MeApunto incluye el alta, las cartas con el código de cada vivienda y la atención a los vecinos. Comparativa con sus precios públicos.',
    resumen: 'Colindar es una app para comunidades de propietarios con reservas, cobros, torneos, apertura de puertas y un agente de inteligencia artificial. Publica sus precios por plan, con módulos opcionales.',
    filas: {
      puesta: 'Configuración de pago único: 99 €',
      altas: 'Gestión de usuarios y propiedades desde su panel',
      sinCorreo: 'Según configuración de la comunidad',
      dudas: 'Soporte y mantenimiento incluidos',
      queEs: 'Reservas, cobros, torneos, bonos, puertas y agente IA (módulos)',
      precio: 'Básico desde 163 €/año (1 zona, hasta 50 viviendas). Completo desde 260 €/año, 385 € desde 300 viviendas. Módulos desde 132 €/año cada uno',
      prueba: '15 días gratis',
    },
    cuandoEllos: 'Si la comunidad quiere cobrar las reservas, organizar torneos o abrir puertas desde el móvil, Colindar tiene esos módulos.',
    cuandoNosotros: 'Si lo que hace falta es ordenar las pistas y las salas sin pagar alta ni módulos, con una carta por vivienda y las dudas de los vecinos atendidas por nosotros, encaja MeApunto.',
    diferencias: [
      ['El alta', 'Colindar cobra 99 € de configuración. En MeApunto el alta, la configuración y las cartas con los códigos van incluidas.'],
      ['Qué se paga', 'En Colindar el plan se completa con módulos de 132 €/año cada uno (cobros, torneos, bonos) y 460 €/año por cada placa de puertas. En MeApunto hay una sola cuota al año.'],
      ['Cómo entran los vecinos', 'En MeApunto cada vivienda recibe su código por carta: el administrador no da de alta a nadie y no hay cuentas repetidas.'],
      ['El enfoque', 'Colindar crece hacia la comunidad entera (puertas, cobros, IA). MeApunto hace solo reservas, para que la junta apruebe algo sencillo.'],
    ],
    preguntas: [
      ['¿Cuánto cuesta Colindar?', 'Según su página de precios (diciembre de 2026): Básico desde 163 €/año, Completo desde 260 €/año (385 € desde 300 viviendas), más 99 € de configuración. IVA aparte.'],
      ['¿MeApunto cobra alta?', 'No. La configuración, las cartas con los códigos y la atención a los vecinos están incluidas en la cuota anual.'],
    ],
  },
  {
    slug: 'onzane', nombre: 'Onzane', web: 'https://onzane.com/', precios: 'https://onzane.com/precios/comunidades',
    titulo: 'Alternativa a Onzane para reservas en urbanizaciones | MeApunto',
    descripcion: 'Onzane es una plataforma completa para comunidades y administradores. Si solo necesitas reservas de pistas y salas, MeApunto lo resuelve sin cambiar de programa de gestión.',
    resumen: 'Onzane se presenta como «el sistema operativo para comunidades»: comunicados, foro, incidencias, paquetería, accesos, pagos, reservas y, para administradores, contabilidad y conciliación bancaria.',
    filas: {
      puesta: 'Cuenta de prueba y configuración desde su panel',
      altas: 'Residentes ilimitados, que se dan de alta en la app',
      sinCorreo: 'Según configuración de la comunidad',
      dudas: 'Ayuda por correo y teléfono en los planes de pago',
      queEs: 'Plataforma completa: comunicación, incidencias, accesos, pagos, reservas y contabilidad',
      precio: 'Las reservas van en el plan PRO, con precio según viviendas. Para administradores, desde 50 €/mes (hasta 5 comunidades)',
      prueba: 'Cuenta de prueba gratis',
    },
    cuandoEllos: 'Si el administrador busca cambiar todo su programa de gestión, con contabilidad y conciliación bancaria incluidas, Onzane va por ahí.',
    cuandoNosotros: 'Si el administrador ya tiene su programa y solo quiere quitarse de encima las reservas de pádel, tenis y salas, MeApunto se suma sin cambiar nada más.',
    diferencias: [
      ['El tamaño del cambio', 'Onzane sustituye muchas herramientas a la vez. MeApunto solo resuelve las reservas, así que la junta aprueba algo pequeño y fácil de explicar.'],
      ['Cómo entran los vecinos', 'En MeApunto cada vivienda recibe su código por carta. Nadie tiene que validar altas.'],
      ['Quién atiende a los vecinos', 'En MeApunto las dudas de los vecinos las contestamos nosotros.'],
    ],
    preguntas: [
      ['¿Onzane tiene reservas en el plan gratuito?', 'Según su página de precios para comunidades (diciembre de 2026), las reservas de instalaciones aparecen en el plan PRO.'],
      ['¿MeApunto sustituye al programa del administrador?', 'No. Solo gestiona las reservas. El administrador sigue con su programa de siempre.'],
    ],
  },
  {
    slug: 'supercity', nombre: 'Supercity', web: 'https://supercity.es/', precios: 'https://supercity.es/precios/',
    titulo: 'Alternativa a Supercity para urbanizaciones | MeApunto',
    descripcion: 'Supercity se configura uno mismo y cobra por tramos de 100 viviendas. MeApunto te lo deja funcionando, con una carta y un código para cada vivienda. Comparativa con sus precios públicos.',
    resumen: 'Supercity es una app de reservas para comunidades de vecinos y urbanizaciones, con apps para iOS y Android y varios idiomas. Funciona en modo autoservicio: la comunidad se registra y la configura ella misma.',
    filas: {
      puesta: 'La configuras tú («online en 1 hora», según su web)',
      altas: 'Los vecinos se registran con su piso',
      sinCorreo: 'Según configuración de la comunidad',
      dudas: 'Soporte con equipo en España',
      queEs: 'Reservas para comunidades y urbanizaciones',
      precio: 'Desde 29 €/mes hasta 100 viviendas (348 €/año en pago anual) y 10 €/mes más por cada 100',
      prueba: '3 meses gratis',
    },
    cuandoEllos: 'Si alguien de la comunidad quiere configurarlo por su cuenta y le basta con el autoservicio, Supercity lo plantea así.',
    cuandoNosotros: 'Si prefieres que te lo entreguen funcionando, con una carta y un código para cada vivienda y sin tramos que suban con el tamaño, encaja MeApunto.',
    diferencias: [
      ['Quién lo pone en marcha', 'Supercity es autoservicio: te registras y lo configuras. En MeApunto lo configuramos nosotros con vuestras pistas, horarios y normas.'],
      ['Cómo entran los vecinos', 'En Supercity se registran con su piso. En MeApunto cada vivienda recibe una carta con su código, y hay una sola cuenta por vivienda.'],
      ['Cómo crece el precio', 'Supercity suma 10 €/mes por cada 100 viviendas. En MeApunto el precio por vivienda se cierra en la demo, con alta incluida.'],
    ],
    preguntas: [
      ['¿Cuánto cuesta Supercity?', 'Según su página de precios (diciembre de 2026): desde 29 €/mes hasta 100 viviendas (348 €/año en pago anual) y 10 €/mes más por cada 100 viviendas. IVA aparte.'],
      ['¿MeApunto tiene prueba gratis?', 'Sí, a nuestra manera: la dejamos funcionando desde el primer día y, si la junta vota que no, se apaga sin coste.'],
    ],
  },
{
    slug: 'reservadeportes', nombre: 'ReservaDeportes', web: 'https://www.reservadeportes.com/comunidades/', precios: 'https://www.reservadeportes.com/precios/',
    titulo: 'Alternativa a ReservaDeportes para urbanizaciones | MeApunto',
    descripcion: 'ReservaDeportes parte de 700 €/año y lo gestiona la propia comunidad. MeApunto te lo deja funcionando, con un código por vivienda y atención a los vecinos.',
    resumen: 'ReservaDeportes es una plataforma de reservas para clubes, ayuntamientos y comunidades residenciales. Permite cobros y fianzas por zona, app con la marca de la comunidad y, como extra, apertura de puertas y luces desde el móvil.',
    filas: {
      puesta: 'La gestiona el administrador o la junta desde su panel. Acompañamiento en los planes medio y grande',
      altas: 'Solo reservan los residentes validados',
      sinCorreo: 'Según configuración de la comunidad',
      dudas: 'Soporte por correo y teléfono',
      queEs: 'Reservas, cobros, cursos y torneos para clubes, ayuntamientos y comunidades',
      precio: 'Básico 700 €/año hasta 3 pistas, 850 € de 4 a 7 y 1.000 € desde 8. Módulos y apertura de puertas aparte',
      prueba: 'Sin alta ni permanencia',
    },
    cuandoEllos: 'Si la comunidad quiere cobrar por las reservas, pedir fianzas o abrir puertas y luces desde el móvil, ReservaDeportes lo ofrece con sus módulos.',
    cuandoNosotros: 'Si lo que buscáis es repartir bien las pistas y salas, sin que el administrador tenga que validar vecinos ni contestar dudas, encaja MeApunto.',
    diferencias: [
      ['Para quién está pensado', 'ReservaDeportes sirve a clubes, ayuntamientos y comunidades, con cursos, torneos y pagos. MeApunto está hecho solo para urbanizaciones y comunidades de vecinos.'],
      ['Cómo entran los vecinos', 'En ReservaDeportes solo reservan los residentes validados. En MeApunto cada vivienda recibe una carta con su código y nadie tiene que validar a nadie.'],
      ['Quién lo gestiona', 'En ReservaDeportes lo gestionan el administrador o la junta desde su panel. En MeApunto lo configuramos nosotros y atendemos a los vecinos.'],
      ['El precio', 'ReservaDeportes va por número de pistas, desde 700 €/año, con módulos aparte. En MeApunto se paga por vivienda y año, con el precio cerrado en la demo.'],
    ],
    preguntas: [
      ['¿Cuánto cuesta ReservaDeportes?', 'Según su página de precios (diciembre de 2026): 700 €/año hasta 3 pistas, 850 € de 4 a 7 y 1.000 € desde 8, sin alta ni comisiones. Los módulos, la app con marca propia y la apertura de puertas se pagan aparte.'],
      ['¿MeApunto abre puertas o cobra las reservas?', 'No. MeApunto se centra en las reservas: quién tiene cada pista o sala y cuándo. Si necesitáis cobrar por reserva o controlar puertas, hay herramientas que lo hacen.'],
    ],
  },
];
