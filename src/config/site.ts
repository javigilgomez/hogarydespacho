export const site = {
  name: 'Hogar y Despacho',
  domain: 'hogarydespacho.es',
  url: 'https://hogarydespacho.es',
  tagline:
    'Ergonomía real, teletrabajo bien diseñado y mobiliario duradero para casas en España',
  locale: 'es_ES',
  lang: 'es',
  email: 'redaccion@hogarydespacho.es',
} as const;

export const amazonTag =
  import.meta.env.PUBLIC_AMAZON_TAG || 'hogarydespacho-21';

export const amazonLinkAttrs = {
  rel: 'nofollow sponsored noopener noreferrer',
  target: '_blank',
} as const;

export function amazonSearchUrl(query: string): string {
  const url = new URL('https://www.amazon.es/s');
  url.searchParams.set('k', query);
  url.searchParams.set('tag', amazonTag);
  return url.toString();
}

export function amazonProductUrl(asin: string): string {
  const url = new URL(`https://www.amazon.es/dp/${asin}`);
  url.searchParams.set('tag', amazonTag);
  return url.toString();
}

export const clusters = [
  {
    slug: 'sillas-ergonomicas',
    href: '/sillas-ergonomicas/',
    title: 'Sillas ergonómicas',
    kicker: '01 · Sillas',
    summary:
      'Sillas de oficina bajo norma EN 1335, soporte lumbar regulable y malla transpirable para jornadas largas sentado.',
    guideHref: '/sillas-ergonomicas/mejores-sillas-ergonomicas-teletrabajo-espana/',
    guideTitle: 'Mejores sillas ergonómicas para teletrabajar en España',
  },
  {
    slug: 'escritorios-elevables',
    href: '/escritorios-elevables/',
    title: 'Escritorios elevables',
    kicker: '02 · Mesas',
    summary:
      'Standing desks de doble motor, estabilidad a 120 cm y tableros de al menos 25 mm para alternar trabajo sentado y de pie.',
    guideHref: '/escritorios-elevables/mejores-escritorios-elevables-doble-motor/',
    guideTitle: 'Mejores escritorios elevables de doble motor',
  },
  {
    slug: 'iluminacion-monitores',
    href: '/iluminacion-monitores/',
    title: 'Luz y monitores',
    kicker: '03 · Pantalla y luz',
    summary:
      'Brazos VESA para alinear la pantalla con los ojos, barras de luz asimétricas sin reflejos y control básico de reverberación.',
    guideHref: '/iluminacion-monitores/brazos-monitor-barras-luz-escritorio/',
    guideTitle: 'Brazos de monitor y barras de luz para el escritorio',
  },
  {
    slug: 'espacios-pequenos',
    href: '/espacios-pequenos/',
    title: 'Espacios pequeños',
    kicker: '04 · Distribución y orden',
    summary:
      'Despachos en habitaciones de 8–10 m², cajoneras bajo escritorio, gestión de cables y circulación libre sin muebles que estorben.',
    guideHref: '/espacios-pequenos/montar-despacho-ergonomico-habitacion-pequena/',
    guideTitle: 'Montar un despacho ergonómico en una habitación pequeña',
  },
  {
    slug: 'hogar-adaptado',
    href: '/hogar-adaptado/',
    title: 'Hogar adaptado',
    kicker: '05 · Accesibilidad',
    summary:
      'Ayudas domésticas para baño y dormitorio de mayores o personas con movilidad reducida: alzas, asientos de ducha y barras con fijación sólida.',
    guideHref: '/hogar-adaptado/mejores-ayudas-ergonomia-bano-dormitorio-mayores/',
    guideTitle: 'Ayudas de ergonomía para baño y dormitorio de mayores',
  },
] as const;

export const tools = [
  {
    href: '/herramientas/calculadora-ergonomica/',
    title: 'Calculadora ergonómica',
    summary:
      'Altura de silla, escritorio sentado y de pie, y borde superior del monitor según tu estatura en cm.',
  },
  {
    href: '/herramientas/selector-silla/',
    title: 'Selector de silla',
    summary:
      'Cruza estatura, horas diarias, presupuesto y molestia lumbar o cervical para acotar el tipo de silla.',
  },
] as const;

export const legalNav = [
  { href: '/aviso-legal/', title: 'Aviso legal' },
  { href: '/privacidad/', title: 'Privacidad' },
  { href: '/politica-afiliados/', title: 'Política de afiliados' },
  { href: '/como-analizamos/', title: 'Cómo analizamos' },
] as const;

export type Cluster = (typeof clusters)[number];
