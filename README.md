# Hogar y Despacho

Web estática de **hogarydespacho.es**: ergonomía real, teletrabajo bien diseñado y mobiliario duradero para casas en España.

Construida con [Astro](https://astro.build/) (`output: 'static'`) para desplegarse en **GitHub Pages** con el dominio en **Cloudflare en modo DNS-only**.

## Requisitos

- Node.js 22.23.4 o superior
- npm

## Arranque local

```bash
npm install
cp .env.example .env
npm run dev
```

La web queda en `http://localhost:4321`.

## Variable `PUBLIC_AMAZON_TAG`

Los enlaces a Amazon.es usan el identificador de Afiliados de Amazon España.

| Entorno | Cómo se define |
| --- | --- |
| Local | Archivo `.env` con `PUBLIC_AMAZON_TAG=tu-tag-21` |
| GitHub Actions | Variable del repositorio `PUBLIC_AMAZON_TAG` |
| Si falta | El código usa `hogarydespacho-21` |

En GitHub: **Settings → Secrets and variables → Actions → Variables → New repository variable**.

El tag es público (viaja en la URL). No lo trates como un secreto, pero sí usa el identificador real de tu cuenta de Asociados cuando el sitio esté aprobado.

Todos los enlaces comerciales salen con:

```html
rel="nofollow sponsored noopener noreferrer" target="_blank"
```

La configuración vive en `src/config/site.ts`.

## Compilar

```bash
npm run build
```

`astro check` y `astro build` generan `dist/`, con `sitemap-index.xml` y el fichero `CNAME`.

Para previsualizar el resultado:

```bash
npm run preview
```

## Despliegue en GitHub Pages + Cloudflare DNS-only

### 1. Repositorio en GitHub

1. Sube este proyecto a un repositorio de GitHub.
2. En **Settings → Pages**, elige **GitHub Actions** como fuente.
3. El workflow `.github/workflows/deploy.yml` se dispara en cada push a `main` y también a mano (`workflow_dispatch`).
4. En **Settings → Pages → Custom domain**, escribe `hogarydespacho.es` y guarda.

`public/CNAME` contiene `hogarydespacho.es` y Astro lo copia a `dist/`. Con dominio propio **no** hace falta `base` en `astro.config.mjs`: el sitio se sirve en la raíz.

### 2. DNS en Cloudflare (nube gris)

Deja los registros del sitio en **DNS only** (nube gris). El proxy naranja impide que GitHub verifique el dominio y emita el certificado HTTPS.

Registros del ápex `hogarydespacho.es`:

| Tipo | Nombre | Contenido | Proxy |
| --- | --- | --- | --- |
| A | `@` | `185.199.108.153` | DNS only |
| A | `@` | `185.199.109.153` | DNS only |
| A | `@` | `185.199.110.153` | DNS only |
| A | `@` | `185.199.111.153` | DNS only |
| AAAA | `@` | `2606:50c0:8000::153` | DNS only |
| AAAA | `@` | `2606:50c0:8001::153` | DNS only |
| AAAA | `@` | `2606:50c0:8002::153` | DNS only |
| AAAA | `@` | `2606:50c0:8003::153` | DNS only |

Opcional, para `www`:

| Tipo | Nombre | Contenido | Proxy |
| --- | --- | --- | --- |
| CNAME | `www` | `<usuario>.github.io` | DNS only |

Sustituye `<usuario>` por tu usuario u organización de GitHub. No apuntes el CNAME a `usuario.github.io/nombre-del-repo`.

Cuando GitHub muestre el dominio verificado, activa **Enforce HTTPS**. La emisión del certificado puede tardar.

Comprobación:

```bash
dig hogarydespacho.es +noall +answer -t A
```

Deben aparecer las cuatro IP de GitHub Pages, no IPs de Cloudflare.

### 3. Qué no hacer en esta configuración

- No actives el proxy de Cloudflare mientras GitHub emite o renueva el certificado.
- No uses un registro CNAME en el ápex.
- No configures `base: '/nombre-del-repo'` si el dominio es `hogarydespacho.es`.

## Estructura

- `/` portada
- `/sillas-ergonomicas/`, `/escritorios-elevables/`, `/iluminacion-monitores/`, `/espacios-pequenos/`, `/hogar-adaptado/`
- Cinco guías pilar bajo esas rutas
- `/herramientas/calculadora-ergonomica/` y `/herramientas/selector-silla/`
- `/aviso-legal/`, `/privacidad/`, `/politica-afiliados/`, `/como-analizamos/`

## Aviso

Los rangos de precio son orientativos. Esta web no publica precios exactos ni valoraciones de Amazon. Los contenidos no son consejo médico.
