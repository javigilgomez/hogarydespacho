export type PriceBand = {
  label: string;
  note: string;
};

export type ProductPick = {
  id: string;
  name: string;
  asin: string;
  ctaLabel: string;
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
    name: 'SIHOO M18 — Silla de malla con lumbar regulable (gama media)',
    asin: 'B07GNDDNMW',
    ctaLabel: 'Ver SIHOO M18 en Amazon.es',
    query: 'silla oficina ergonomica malla lumbar regulable EN 1335',
    band: {
      label: 'Rango orientativo: 150–280 €',
      note: 'Pensada para jornadas de 6 a 9 horas de oficina en casa.',
    },
    why: 'Malla transpirable, lumbar regulable en altura y brazos ajustables. Cubre los ajustes básicos para jornadas largas sin disparar el presupuesto.',
    fit: 'Personas de 160–185 cm que pasan 6–9 horas sentadas y sudan o se cargan la zona lumbar.',
    skipIf: 'Si mides menos de 155 cm o más de 190 cm, exige ficha con recorrido de asiento y profundidad regulable; muchas mallas «universales» no lo son.',
  },
  {
    id: 'compacta',
    name: 'SIHOO M102C — Silla compacta para estaturas bajas y habitaciones justas',
    asin: 'B0CLLRNFB8',
    ctaLabel: 'Ver SIHOO M102C en Amazon.es',
    query: 'silla oficina ergonomica asiento regulable profundidad compacta',
    band: {
      label: 'Rango orientativo: 120–220 €',
      note: 'Prioriza recorrido bajo del pistón y base contenida para habitaciones justas.',
    },
    why: 'Un asiento demasiado profundo corta la circulación detrás de las rodillas. En 8–10 m², una base de 60 cm de diámetro también importa.',
    fit: 'Estatura por debajo de 165 cm, o despacho donde cada centímetro de paso cuenta.',
    skipIf: 'Si compartes la silla con alguien 20 cm más alto, una compacta fija os dejará a uno de los dos mal sentados.',
  },
  {
    id: 'alta-jornada',
    name: 'SIHOO M57 — Silla de respaldo alto con reposacabezas útil',
    asin: 'B07BDFW1Y7',
    ctaLabel: 'Ver SIHOO M57 en Amazon.es',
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
    name: 'SIHOO Doro C300 — Silla de oficina de mayor recorrido y carga declarada',
    asin: 'B0C3T865C2',
    ctaLabel: 'Ver SIHOO Doro C300 en Amazon.es',
    query: 'silla oficina ergonomica carga 150 kg asiento alto',
    band: {
      label: 'Rango orientativo: 250–450 €',
      note: 'Comprueba la carga máxima declarada en kg y la altura máxima del pistón antes de elegir.',
    },
    why: 'Por encima de 185 cm o con más masa corporal, un pistón corto y un asiento estrecho convierten cualquier jornada en un apaño.',
    fit: 'Estatura alta, necesidad de asiento por encima de 50 cm, o usuarios que superan los 110 kg.',
    skipIf: 'Si la ficha no declara carga en kg ni recorrido del pistón, no hay forma honesta de saber si aguanta.',
  },
];

export const deskPicks: ProductPick[] = [
  {
    id: 'doble-motor',
    name: 'FlexiSpot 140×70 Doble Motor — Escritorio elevable de doble motor',
    asin: 'B0D9B2ST4N',
    ctaLabel: 'Ver FlexiSpot 140×70 Doble Motor en Amazon.es',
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
    name: 'FlexiSpot 120×60 Doble Motor — Elevable compacto para habitación de 8–10 m²',
    asin: 'B0DFQ4H14N',
    ctaLabel: 'Ver FlexiSpot 120×60 Doble Motor en Amazon.es',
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
    name: 'FlexiSpot EC5 Plus — Bastidor elevable para tablero propio',
    asin: 'B0DN1HMXHX',
    ctaLabel: 'Ver FlexiSpot EC5 Plus en Amazon.es',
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
    name: 'HUANUO 13–32" VESA — Brazo de monitor con VESA 75/100',
    asin: 'B0DFQ7ZLY8',
    ctaLabel: 'Ver HUANUO 13–32" VESA en Amazon.es',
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
    name: 'HUANUO Doble 13–32" — Brazo doble para dos monitores',
    asin: 'B07ZNGT8K4',
    ctaLabel: 'Ver HUANUO Doble 13–32" en Amazon.es',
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
    name: 'BenQ ScreenBar Pro — Barra de luz de monitor asimétrica',
    asin: 'B0CZ94MB2R',
    ctaLabel: 'Ver BenQ ScreenBar Pro en Amazon.es',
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
    name: 'VASAGLE 120×60 con estantes — Mesa de 60–70 cm de fondo para habitación estrecha',
    asin: 'B0D86JXS3H',
    ctaLabel: 'Ver VASAGLE 120×60 con estantes en Amazon.es',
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
    name: 'Bandeja bajo mesa sin taladro — Bandeja y canaleta para gestión de cables',
    asin: 'B0DWMXMSDS',
    ctaLabel: 'Ver Bandeja bajo mesa sin taladro en Amazon.es',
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
    name: 'SONGMICS Carro estrecho 4 niveles — Carro estrecho o estantería de poca profundidad',
    asin: 'B07W8GFTFQ',
    ctaLabel: 'Ver SONGMICS Carro estrecho 4 niveles en Amazon.es',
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
    name: 'KMINA Elevador WC con reposabrazos — Alzador de inodoro con o sin reposabrazos',
    asin: 'B0DKXTTNYN',
    ctaLabel: 'Ver KMINA Elevador WC con reposabrazos en Amazon.es',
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
    name: 'KMINA Taburete de ducha regulable — Asiento o taburete de ducha antideslizante',
    asin: 'B0BF5Q7JPM',
    ctaLabel: 'Ver KMINA Taburete de ducha regulable en Amazon.es',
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
    name: 'Mobiclinic Barra abatible 60 cm — Barra de apoyo para baño (instalación firme)',
    asin: 'B0HL8NSFNN',
    ctaLabel: 'Ver Mobiclinic Barra abatible 60 cm en Amazon.es',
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
    name: 'KMINA Barandilla de cama abatible — Asidero o barandilla de cama para incorporarse',
    asin: 'B0CNKGMWXT',
    ctaLabel: 'Ver KMINA Barandilla de cama abatible en Amazon.es',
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
