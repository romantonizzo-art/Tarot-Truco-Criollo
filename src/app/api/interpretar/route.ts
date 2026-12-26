
import { NextResponse } from "next/server";

function elegir<T>(lista: T[]): T {
  return lista[Math.floor(Math.random() * lista.length)];
}

function elegirDos<T>(lista: T[]): T[] {
  const copia = [...lista];

  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }

  return copia.slice(0, 2);
}

const comienzos = [
  [
    "¡Arrímese, compañero, que hay lugar junto al fogón,",
    "que esta noche las barajas vienen cargadas de razón!",
    "No hay caballo que se espante ni tormenta que no pase,",
    "cuando el hombre se pregunta qué camino le complace."
  ],
  [
    "He visto lunas perdidas alumbrando algún corral,",
    "y paisanos que en silencio supieron volver a empezar.",
    "Pero pocas cosas hay, se lo digo sin alarde,",
    "como buscar una respuesta cuando el corazón arde."
  ],
  [
    "¡A la sombra de este ombú voy a templar mi guitarra,",
    "que las cartas han hablado y ninguna palabra es vana!",
    "No se me asuste, aparcero, si alguna verdad le alcanza,",
    "que a veces duele más la duda que la propia desconfianza."
  ]
];

const pasado = [
  [
    "Allá quedó en el camino una huella polvorienta,",
    "un recuerdo que todavía de vez en cuando se presenta.",
    "Lo que fue dejó su marca, eso nadie lo discute,",
    "pero no hay que hacer del ayer un patrón que nos ejecute."
  ],
  [
    "Hubo un tiempo de bravura, de tropiezos y de entrega,",
    "de promesas que volaron como hojas en la siega.",
    "Pero el que ha cruzado el barro conoce bien la verdad:",
    "no siempre pierde el que pierde, ni gana quien tiene más."
  ],
  [
    "Trae el pasado sus historias, sus espinas y sus flores,",
    "sus domingos de esperanza y sus lunes de dolores.",
    "Mas no cargue con la estancia que ya dejó abandonada,",
    "que hasta el mejor de los gauchos cambia el rumbo en la jornada."
  ],
  [
    "Lo vivido fue una escuela sin pizarrón ni maestro,",
    "donde el alma pagó caro por aprender lo que es nuestro.",
    "No reniegue de sus pasos ni maldiga la ocasión,",
    "que hasta el error más amargo puede enseñarle dirección."
  ]
];

const presente = [
  [
    "Hoy la vida le presenta una encrucijada brava,",
    "una tranquera entreabierta y una esperanza que llama.",
    "No se quede contemplando si el camino es bueno o malo,",
    "que el caballo nunca aprende si no se anima al galope."
  ],
  [
    "Mire bien lo que lo cerca, lo que abraza y lo que esquiva,",
    "que hay silencios que nos hablan y hay verdades que lastiman.",
    "No confunda la paciencia con quedarse detenido,",
    "ni la calma con entregarse a un destino ya perdido."
  ],
  [
    "Está jugando sus cartas en la mesa de la vida,",
    "y aunque alguna venga brava, no la dé por perdida.",
    "Hay que saber cuándo hablar y cuándo guardar silencio,",
    "que hasta el río más profundo tiene su propio tiempo."
  ],
  [
    "No hay espuelas que le sirvan si no sabe dónde ir,",
    "ni hay coraje verdadero si se olvida de sentir.",
    "El presente es una estancia que reclama su atención,",
    "no le entregue las riendas al temor del corazón."
  ]
];

const futuro = [
  [
    "Allá lejos se dibuja una senda todavía,",
    "con promesas de tormenta y algún claro de alegría.",
    "No le ofrezco un cielo limpio ni una suerte asegurada,",
    "pero hay luz para el que marcha con la frente levantada."
  ],
  [
    "Lo que viene es campo abierto, no está escrito en ningún lado,",
    "puede cambiar el horizonte con un paso bien pensado.",
    "No le pida al calendario lo que debe construir,",
    "que hasta el destino más lindo necesita decidir."
  ],
  [
    "Quizás llegue una mañana con distinto resplandor,",
    "quizás tenga que soltar lo que le causa dolor.",
    "No hay promesa de fortuna ni de un rumbo sin espinas,",
    "pero el que aprende a elegirse encuentra nuevas esquinas."
  ],
  [
    "El futuro es un potrero donde todavía hay espacio,",
    "no se gana una carrera por andar siempre despacio.",
    "Pero tampoco se llega por correr desesperado,",
    "hay que conocer el rumbo antes de ensillar el zaino."
  ]
];

const reflexiones = [
  "No confunda la esperanza con quedarse en el andén esperando un tren que quizás ya cambió de estación.",
  "El que vive mirando atrás termina tropezando con lo que tiene delante.",
  "No hay mayor coraje que animarse a ser sincero con uno mismo.",
  "A veces la vida no cambia el viento: nos enseña a acomodar las velas.",
  "No todo lo que se va es pérdida, ni todo lo que llega es ganancia.",
  "Quien no se escucha por dentro termina obedeciendo cualquier ruido de afuera.",
  "Hasta el gaucho más baqueano necesita detenerse para reconocer el camino."
];

const despedidas = [
  "Y aquí termina mi verso, pero no su andar, compañero.",
  "Que no le falte coraje, ni le sobre el desconsuelo.",
  "Guarde estas palabras cerca, pero no las haga ley:",
  "¡Que el dueño de su destino siga siendo usted, caray!"
];

function limpiar(valor: unknown): string {
  return String(valor ?? "").trim().slice(0, 600);
}

function interpretar(pregunta: string, cartas: any[]) {
  const [c1, c2, c3] = cartas;

  const nombre1 = limpiar(c1.nombre);
  const nombre2 = limpiar(c2.nombre);
  const nombre3 = limpiar(c3.nombre);

  const significado1 = limpiar(c1.significado);
  const significado2 = limpiar(c2.significado);
  const significado3 = limpiar(c3.significado);

  const estrofas = [
    ...elegirDos(pasado),
    ...elegirDos(presente),
    ...elegirDos(futuro)
  ];

  const relato = estrofas.map((estrofa, i) => {
    return estrofa.join("\n");
  }).join("\n\n");

  return `${elegir(comienzos).join("\n")}

PREGUNTA DEL APARCERO:
«${pregunta}»

PRIMERA CARTA — EL PASADO
${nombre1}

${significado1}

${relato.split("\n\n")[0]}

SEGUNDA CARTA — EL PRESENTE
${nombre2}

${significado2}

${relato.split("\n\n")[2]}

TERCERA CARTA — EL PORVENIR
${nombre3}

${significado3}

${relato.split("\n\n")[4]}

LO QUE CUENTAN LAS TRES CARTAS

${relato.split("\n\n")[1]}

${relato.split("\n\n")[3]}

${relato.split("\n\n")[5]}

Y ahora escuche bien, que aquí está lo importante:

Las tres cartas no andan cada una por su lado. El pasado muestra de dónde viene esta historia; el presente señala aquello que pide atención; y el futuro abre una posibilidad que dependerá también de sus decisiones.

${elegir(reflexiones)}

${despedidas.join("\n")}

Con respeto y una sonrisa,
EL PAYADOR DEL TAROT TRUCO CRIOLLO.`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const pregunta =
      typeof body.pregunta === "string"
        ? body.pregunta.trim().slice(0, 1000)
        : "";

    const cartas = Array.isArray(body.cartas) ? body.cartas : [];

    if (!pregunta) {
      return NextResponse.json(
        { error: "Primero escriba su pregunta." },
        { status: 400 }
      );
    }

    if (cartas.length !== 3) {
      return NextResponse.json(
        { error: "La tirada necesita tres cartas." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      interpretacion: interpretar(pregunta, cartas)
    });

  } catch (error) {
    console.error("Error del Payador:", error);

    return NextResponse.json(
      { error: "El Payador tuvo un inconveniente. Probá nuevamente." },
      { status: 500 }
    );
  }
}
