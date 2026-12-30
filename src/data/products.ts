export type PriceBand = {
  label: string;
  note: string;
};

export type ProductPick = {
  id: string;
  name: string;
  query: string;
  band: PriceBand;
  why: string;
  fit: string;
  skipIf: string;
};

export const priceDisclaimer =
  'Los rangos son orientativos y cambian con ofertas, IVA y vendedores. No publicamos precios exactos ni valoraciones de Amazon. Confirma siempre el precio actual en Amazon.es.';

export const chairPicks: ProductPick[] = [
  {
    id: 'malla-media',
    name: 'Silla de malla con lumbar regulable (gama media)',
    query: 'silla oficina ergonomica malla lumbar regulable EN 1335',
    band: {
      label: 'Rango orientativo: 150–280 €',
      note: 'Gama de teletrabajo serio, no de catálogo gaming.',
    },
    why: 'Malla transpirable, lumbar que se mueve en altura y brazos 3D o 4D. Es el punto donde una silla deja de ser un asiento y empieza a ser una herramienta.',
    fit: 'Personas de 160–185 cm que pasan 6–9 horas sentadas y sudan o se cargan la zona lumbar.',
    skipIf: 'Si mides menos de 155 cm o más de 190 cm, exige ficha con recorrido de asiento y profundidad regulable; muchas mallas «universales» no lo son.',
  },
  {
    id: 'compacta',
    name: 'Silla compacta para estaturas bajas y habitaciones justas',
    query: 'silla oficina ergonomica asiento regulable profundidad compacta',
    band: {
      label: 'Rango orientativo: 120–220 €',
      note: 'Prioriza recorrido de asiento y base contenida, no el respaldo enorme.',
    },
    why: 'Un asiento demasiado profundo corta la circulación detrás de las rodillas. En 8–10 m², una base de 60 cm de diámetro también importa.',
    fit: 'Estatura por debajo de 165 cm, o despacho donde cada centímetro de paso cuenta.',
    skipIf: 'Si compartes la silla con alguien 20 cm más alto, una compacta fija os dejará a uno de los dos mal sentados.',
  },
  {
    id: 'alta-jornada',
    name: 'Silla de respaldo alto con reposacabezas útil',
    query: 'silla oficina ergonomica reposacabezas regulable cervical',
    band: {
      label: 'Rango orientativo: 220–400 €',
      note: 'El reposacabezas solo sirve si se regula en altura y profundidad.',
    },
    why: 'Cuando la molestia es cervical, el problema suele ser la pantalla baja. Aun así, un respaldo alto bien regulado ayuda en las pausas y en llamadas largas.',
    fit: 'Jornadas de más de 7 horas, muchas videollamadas, o quien reclina el respaldo entre bloques de trabajo.',
    skipIf: 'Un reposacabezas fijo, de espuma y a la altura equivocada empuja la cabeza hacia delante. Si no se regula, descártalo.',
  },
  {
    id: 'alta-carga',
    name: 'Silla de oficina de mayor recorrido y carga declarada',
    query: 'silla oficina ergonomica carga 150 kg asiento alto',
    band: {
      label: 'Rango orientativo: 250–450 €',
      note: 'Mira la carga máxima y la altura máxima del asiento, no el aspecto robusto.',
    },
    why: 'Por encima de 185 cm o con más masa corporal, un pistón corto y un asiento estrecho convierten cualquier jornada en un apaño.',
    fit: 'Estatura alta, necesidad de asiento por encima de 50 cm, o usuarios que superan los 110 kg.',
    skipIf: 'Si la ficha no declara carga en kg ni recorrido del pistón, no hay forma honesta de saber si aguanta.',
  },
];

export const deskPicks: ProductPick[] = [
  {
    id: 'doble-motor',
    name: 'Escritorio elevable de doble motor',
    query: 'escritorio elevable electrico doble motor estable',
    band: {
      label: 'Rango orientativo: 280–550 €',
      note: 'El motor doble no garantiza estabilidad; el bastidor y el travesaño sí importan.',
    },
    why: 'Dos motores suben con menos torsión y suelen mantener mejor el tablero cuando hay dos monitores. A 115–125 cm, el tambaleo se nota en el antebrazo.',
    fit: 'Teletrabajo diario, alternancia sentado/de pie, tablero de 120–160 cm.',
    skipIf: 'Si el fabricante no publica estabilidad a altura máxima o el peso máximo del tablero, trátalo como un elevable de catálogo, no como una mesa de trabajo.',
  },
  {
    id: 'tablero-compacto',
    name: 'Elevable compacto para habitación de 8–10 m²',
    query: 'escritorio elevable electrico 120 cm compacto',
    band: {
      label: 'Rango orientativo: 220–420 €',
      note: 'En un dormitorio, 100–120 cm de ancho suele rendir más que 160 cm que bloquean el armario.',
    },
    why: 'Un standing desk que no deja abrir la puerta o pasar a la cama acaba bajado y olvidado. El tamaño correcto es el que cabe con 70 cm de circulación.',
    fit: 'Habitaciones estrechas, un monitor o portátil con brazo, poco almacenaje.',
    skipIf: 'Tableros de menos de 60 cm de fondo: el monitor queda demasiado cerca y no hay sitio para antebrazos.',
  },
  {
    id: 'bastidor',
    name: 'Bastidor elevable para tablero propio',
    query: 'bastidor escritorio elevable doble motor',
    band: {
      label: 'Rango orientativo: 200–400 € (solo estructura)',
      note: 'Suma un tablero estable de 25 mm o más; el aglomerado fino flexa.',
    },
    why: 'Permite elegir madera, fondo y acabado. En casas españolas con radiador bajo la ventana, un tablero a medida a veces encaja mejor que un kit cerrado.',
    fit: 'Quien ya tiene tablero o quiere 70 cm de fondo y un largo concreto.',
    skipIf: 'Si no vas a atornillar el tablero con los insertos correctos, el conjunto puede crujir aunque el motor sea bueno.',
  },
];

export const monitorPicks: ProductPick[] = [
  {
    id: 'brazo',
    name: 'Brazo de monitor con VESA 75/100',
    query: 'brazo monitor escritorio VESA 75 100 regulable',
    band: {
      label: 'Rango orientativo: 25–80 €',
      note: 'Comprueba peso del monitor y grosor del tablero antes de pedir la pinza.',
    },
    why: 'Subir el borde superior de la pantalla a la altura de los ojos corrige más cervicales que un reposacabezas. El brazo libera fondo de mesa.',
    fit: 'Monitores de 22–32 pulgadas dentro del rango de kg del brazo; mesas de 18–40 mm de canto.',
    skipIf: 'Pantallas ultrapanorámicas pesadas o mesas de cristal: muchas pinzas no están pensadas para eso.',
  },
  {
    id: 'brazo-doble',
    name: 'Brazo doble para dos monitores',
    query: 'brazo doble monitor escritorio VESA',
    band: {
      label: 'Rango orientativo: 45–120 €',
      note: 'Dos pantallas mal alineadas cansan más que una sola bien puesta.',
    },
    why: 'Permite igualar alturas y acercar el conjunto sin peanas que comen 20 cm de fondo.',
    fit: 'Puestos con dos monitores de tamaño similar y mesa de al menos 120 cm de ancho.',
    skipIf: 'Si un monitor pesa más de lo que admite cada brazo, el conjunto se descuelga con el tiempo.',
  },
  {
    id: 'barra-luz',
    name: 'Barra de luz de monitor asimétrica',
    query: 'barra luz monitor escritorio sin reflejos',
    band: {
      label: 'Rango orientativo: 30–90 €',
      note: 'La luz debe caer sobre el papel y el teclado, no sobre el panel.',
    },
    why: 'Una barra bien diseñada ilumina el plano de trabajo sin lavar el contraste de la pantalla. En invierno, con poca luz natural, evita el foco cenital duro.',
    fit: 'Escritorios junto a pared o ventana lateral, trabajo mixto pantalla y papel.',
    skipIf: 'Barras que se apoyan delante del monitor y generan un reflejo horizontal: molestan más que una lámpara de pinza bien orientada.',
  },
];

export const smallSpacePicks: ProductPick[] = [
  {
    id: 'mesa-fondo',
    name: 'Mesa de 60–70 cm de fondo para habitación estrecha',
    query: 'escritorio 120x60 oficina compacto',
    band: {
      label: 'Rango orientativo: 80–250 €',
      note: 'El fondo útil importa más que el acabado. Por debajo de 60 cm, el monitor invade.',
    },
    why: 'En 8–10 m² la circulación manda. Una mesa de 120 × 60 cm deja paso; una de 160 × 80 cm puede convertir el dormitorio en un pasillo.',
    fit: 'Un puesto, un monitor, almacenaje en pared o carro estrecho.',
    skipIf: 'Si teletrabajas con dos pantallas y papeles, 60 cm de fondo se queda corto salvo que uses brazo.',
  },
  {
    id: 'bandeja-cables',
    name: 'Bandeja y canaleta para gestión de cables',
    query: 'bandeja cables escritorio canaleta',
    band: {
      label: 'Rango orientativo: 15–40 €',
      note: 'Los cables en el suelo de un dormitorio son un tropiezo y un nido de polvo.',
    },
    why: 'Sacar la regleta del suelo y fijarla bajo el tablero limpia el paso y permite subir y bajar un elevable sin arrancar enchufes.',
    fit: 'Cualquier puesto, especialmente elevable o mesa pegada a la pared.',
    skipIf: 'Regletas sin interruptor ni protección: en un dormitorio conviene cortar el consumo fantasma por la noche.',
  },
  {
    id: 'carro',
    name: 'Carro estrecho o estantería de poca profundidad',
    query: 'carro auxiliar estrecho oficina ruedas',
    band: {
      label: 'Rango orientativo: 30–80 €',
      note: 'Mejor 30 cm de fondo y ruedas con freno que un mueble de 45 cm que estrecha el paso.',
    },
    why: 'El papel, el router y los cargadores necesitan un sitio que no sea el tablero. Un carro sale del paso cuando no se usa.',
    fit: 'Habitaciones donde no cabe una cajonera fija junto a la mesa.',
    skipIf: 'Muebles altos e inestables junto a la cama: en un dormitorio, el centro de gravedad importa.',
  },
];

export const homeAdaptPicks: ProductPick[] = [
  {
    id: 'alzador-inodoro',
    name: 'Alzador de inodoro con o sin reposabrazos',
    query: 'alzador inodoro adultos mayores reposabrazos',
    band: {
      label: 'Rango orientativo: 25–80 €',
      note: 'Mide el inodoro y la altura actual: un alza excesiva deja los pies colgando.',
    },
    why: 'Elevar el plano de asiento reduce la flexión de cadera y rodilla al sentarse y levantarse. Los reposabrazos ayudan si hay fuerza justa en los brazos.',
    fit: 'Personas a las que les cuesta incorporarse desde un inodoro bajo, siempre que el alza quede estable.',
    skipIf: 'Alzas blandas o que bailan sobre la taza. Si hay una condición clínica, conviene criterio de un terapeuta ocupacional.',
  },
  {
    id: 'asiento-ducha',
    name: 'Asiento o taburete de ducha antideslizante',
    query: 'taburete ducha mayores antideslizante',
    band: {
      label: 'Rango orientativo: 25–70 €',
      note: 'Patas con conteras y asiento que drene el agua. El baño mojado no perdona.',
    },
    why: 'Ducharse sentado reduce el tiempo de pie sobre suelo húmedo. Un taburete estable es más útil que una alfombra decorativa.',
    fit: 'Platos de ducha con espacio para un asiento y transferencia lateral posible.',
    skipIf: 'Taburetes de madera sin tratar o sillas de casa metidas en la ducha: se degradan y resbalan.',
  },
  {
    id: 'barra-apoyo',
    name: 'Barra de apoyo para baño (instalación firme)',
    query: 'barra apoyo baño acero inoxidable mayores',
    band: {
      label: 'Rango orientativo: 15–50 €',
      note: 'Una barra mal anclada es peor que ninguna. En tabique hueco hace falta fijación adecuada.',
    },
    why: 'Da un punto estable para entrar, girar y salir de la ducha. La altura y la orientación dependen de quién la usa.',
    fit: 'Baños donde hay un paño de pared sólido junto a ducha o inodoro.',
    skipIf: 'Ventosas o adhesivos como única sujeción para soportar peso corporal. No son una barra de apoyo.',
  },
  {
    id: 'incorporador',
    name: 'Asidero o barandilla de cama para incorporarse',
    query: 'barandilla cama adultos ayuda incorporarse',
    band: {
      label: 'Rango orientativo: 30–90 €',
      note: 'Debe quedar fija entre colchón y somier, sin holgura que atrape.',
    },
    why: 'Pasar de tumbado a sentado es uno de los gestos que más carga la espalda y los brazos. Un asidero estable reduce el impulso brusco.',
    fit: 'Camas con somier accesible y espacio lateral para sentarse antes de ponerse de pie.',
    skipIf: 'Barandillas pensadas solo para evitar caídas nocturnas sin valorar el riesgo de atrapamiento. En personas mayores, ese riesgo hay que mirarlo de frente.',
  },
];
