// Genera la web en /public a partir de src/. Uso: npm run build
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { textos } from './src/textos.mjs';

const cfg = JSON.parse(fs.readFileSync('site.config.json', 'utf8'));
const URL_BASE = (process.env.SITE_URL || cfg.url || process.env.CF_PAGES_URL || '').replace(/\/$/, '');

const WA = '59896375238';
const TEL = '096 375 238';
const IG = 'https://www.instagram.com/almacen_ciudadvieja/';
const FB = 'https://www.facebook.com/almacen_ciudadvieja-104985571445104/';
const DIR = 'https://www.google.com/maps/dir/?api=1&destination=Almac%C3%A9n%20Ciudad%20Vieja%2C%20P%C3%A9rez%20Castellano%201401%2C%20Montevideo';
const RESENAS = 'https://www.google.com/maps/place/Almac%C3%A9n+Ciudad+Vieja/@-34.9082164,-56.2103258,17z/data=!4m8!3m7!1s0x959f7f9df2866cfd:0x2729421f0003d44b!8m2!3d-34.9082164!4d-56.2103258!9m1!1b1!16s%2Fg%2F11pv30_1gy';
const MAPA = (l) => `https://www.google.com/maps?q=Almac%C3%A9n%20Ciudad%20Vieja%2C%20P%C3%A9rez%20Castellano%201401%2C%20Montevideo&z=16&hl=${l}&output=embed`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const wa = (m) => `https://wa.me/${WA}?text=${encodeURIComponent(m)}`;
const hash = (f) => createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0, 8);
const ext = 'target="_blank" rel="noopener"';

fs.copyFileSync('src/style.css', 'public/assets/style.css');
fs.copyFileSync('src/main.js', 'public/assets/main.js');
const vCss = hash('src/style.css'), vJs = hash('src/main.js');

// dimensiones reales [ancho, alto] de la versión de 960
const V = [720, 1280], D = { fideua: [960, 1184], bife: [960, 1279], pasta: [960, 1280], vereda: [960, 1187], cuadro: [960, 1184], oficio: [960, 1280], empanada: [960, 1184], copa: [960, 1184], plato: [960, 1189] };
const img = (n, alt, sizes, cls = '') => {
  const [w, h] = D[n] || V;
  return `<img${cls && ` class="${cls}"`} src="/assets/img/${n}-480.webp" srcset="/assets/img/${n}-480.webp 480w, /assets/img/${n}-960.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
};
const logo = (cls, eager) => `<img class="${cls}" src="/assets/img/logo.webp" width="1399" height="311" alt="Almacén Ciudad Vieja"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;

const head = (t, sub, titulo, desc) => {
  const abs = (p) => URL_BASE + p;
  const alt = Object.values(textos).map((x) => `<link rel="alternate" hreflang="${x.lang}" href="${abs(x.ruta + sub)}">`).join('\n');
  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
${URL_BASE ? `<link rel="canonical" href="${abs(t.ruta + sub)}">\n${alt}\n<meta property="og:url" content="${abs(t.ruta + sub)}">` : ''}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Almacén Ciudad Vieja">
<meta property="og:locale" content="${t.lang.replace('-', '_')}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${abs('/assets/img/compartir.jpg')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#3d4a41">
<link rel="icon" type="image/png" href="/assets/img/icono.png">
<link rel="apple-touch-icon" href="/assets/img/icono.png">
<link rel="preload" href="/assets/fonts/bricolage.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/style.css?v=${vCss}">
<script src="/assets/main.js?v=${vJs}" defer></script>`;
};

const idiomas = (t, sub) => `<nav class="idiomas" aria-label="${t.menuIdiomas}">${Object.values(textos).map((x) =>
  `<a href="${x.ruta + sub}" hreflang="${x.lang}" lang="${x.lang}" aria-label="${x.idioma}" title="${x.idioma}"${x === t ? ' aria-current="true"' : ''}><img src="/assets/flags/${x.bandera}.svg" width="27" height="18" alt=""></a>`).join('')}</nav>`;

const pie = (t, sub) => `<footer class="pie">
<div class="ancho pie-in">
${logo('pie-logo')}
<address>Pérez Castellano 1401, ${t.esq}<br><a href="tel:+${WA}">${TEL}</a></address>
<p class="pie-links"><a href="${IG}" ${ext}>Instagram</a><a href="${FB}" ${ext}>Facebook</a><a href="${t.ruta}privacidad/">${t.priv}</a></p>
<p class="zajux">${t.hecho} <a href="https://www.zajux.com" ${ext}>ZAJUX</a></p>
</div>
</footer>`;

const ld = (t) => JSON.stringify({
  '@context': 'https://schema.org', '@type': 'Restaurant', name: 'Almacén Ciudad Vieja',
  ...(URL_BASE && { url: URL_BASE + t.ruta }), image: URL_BASE + '/assets/img/compartir.jpg',
  telephone: '+598 96 375 238', servesCuisine: 'Mediterranean', acceptsReservations: true,
  address: { '@type': 'PostalAddress', streetAddress: 'Pérez Castellano 1401', addressLocality: 'Montevideo', postalCode: '11000', addressCountry: 'UY' },
  geo: { '@type': 'GeoCoordinates', latitude: -34.9082164, longitude: -56.2103258 },
  openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '12:00', closes: '16:00' },
  sameAs: [IG, FB],
}).replace(/</g, '\\u003c');

const portada = (t) => `${head(t, '', t.titulo, t.desc)}
<script type="application/ld+json">${ld(t)}</script>
</head>
<body>
<a class="saltar" href="#contenido">${t.saltar}</a>
<header class="barra">
<div class="barra-in">
<a class="barra-logo" href="${t.ruta}">${logo('', true)}</a>
<nav class="secciones">${[['historia', t.nav.historia], ['cocina', t.nav.cocina], ['lugar', t.nav.lugar], ['visita', t.nav.visita]].map(([a, b]) => `<a href="#${a}">${b}</a>`).join('')}</nav>
${idiomas(t, '')}
<a class="btn btn-chico" href="#reservas">${t.reservar}</a>
</div>
</header>
<main id="contenido">
<section class="hero">
<div class="hero-video">
<video id="video" muted loop playsinline preload="metadata" poster="/assets/img/poster-960.webp" aria-hidden="true" tabindex="-1"><source src="/assets/video/portada.mp4" type="video/mp4"></video>
<button class="pausa" id="pausa" type="button" aria-label="${t.pausa}" data-pausa="${t.pausa}" data-play="${t.play}"><svg viewBox="0 0 16 16" aria-hidden="true"><path class="i-pausa" d="M4 3h3v10H4zM9 3h3v10H9z"/><path class="i-play" d="M5 3l8 5-8 5z"/></svg></button>
</div>
<div class="hero-txt">
${idiomas(t, '')}
${logo('hero-logo', true)}
<h1>${t.h1}</h1>
<p>${t.intro}</p>
<a class="btn" href="${esc(wa(t.waSimple))}" ${ext}>${t.cta}</a>
<p class="hero-dato">${t.hoy}<br>Pérez Castellano 1401</p>
</div>
</section>

<section class="historia ancho" id="historia">
<div class="historia-txt">
<h2>${t.hTit}</h2>
${t.h.map((p) => `<p>${p}</p>`).join('\n')}
</div>
<figure class="historia-cuadro">${img('cuadro', t.altCuadro, '(min-width:900px) 40vw, 92vw')}</figure>
<figure class="historia-oficio">${img('oficio', t.altOficio, '(min-width:900px) 40vw, 92vw')}<figcaption>${t.pieOficio}</figcaption></figure>
<div class="equipo">
<h2>${t.eTit}</h2>
${t.equipo.map(([n, b]) => `<h3>${n}</h3>\n<p>${b}</p>`).join('\n')}
</div>
</section>

<section class="cocina" id="cocina">
<div class="ancho">
<div class="cab"><h2>${t.cTit}</h2><p>${t.cInt}</p></div>
<ul class="platos">
${Object.entries(t.platos).map(([k, [n, d]]) => `<li class="p-${k}">${img(k, n, k === 'fideua' ? '(min-width:900px) 50vw, 92vw' : ['pasta', 'bife'].includes(k) ? '(min-width:900px) 50vw, 46vw' : '(min-width:900px) 25vw, 46vw')}<h3>${n}</h3><p>${d}</p></li>`).join('\n')}
</ul>
<a class="btn" href="${esc(wa(t.waCarta))}" ${ext}>${t.cCta}</a>
</div>
</section>

<section class="lugar" id="lugar">
<div class="ancho cab"><h2>${t.gTit}</h2><p>${t.gInt}</p>
<div class="flechas"><button type="button" data-mover="-1" aria-label="${t.ant}">←</button><button type="button" data-mover="1" aria-label="${t.sig}">→</button></div></div>
<div class="tira" id="tira" tabindex="0" role="group" aria-label="${t.galeria}">
${Object.entries(t.gal).map(([k, a]) => img(k, a, '(min-width:900px) 26rem, 75vw')).join('\n')}
</div>
</section>

<section class="eventos">
<div class="ancho eventos-in"><h2>${t.evTit}</h2><p>${t.evTxt}</p><a class="btn" href="${esc(wa(t.waEv))}" ${ext}>${t.evCta}</a></div>
</section>

<section class="resenas ancho" id="resenas">
<div class="cab"><h2>${t.rTit}</h2><p>${t.rNota}</p></div>
<div class="citas">
${t.res.map(([n, q]) => `<figure><p class="estrellas" role="img" aria-label="${t.estrellas}">★★★★★</p><blockquote>${q}</blockquote><figcaption>${n}</figcaption></figure>`).join('\n')}
</div>
${t.trad ? `<p class="trad">${t.trad}</p>` : ''}
<a class="enlace" href="${RESENAS}" ${ext}>${t.rCta}</a>
</section>

<section class="reservas" id="reservas">
<div class="ancho reservas-in">
<div><h2>${t.fTit}</h2><p>${t.fInt}</p></div>
<form id="form" action="https://wa.me/${WA}" method="get" target="_blank" data-wa="${WA}" data-msg="${esc(t.waRes)}" data-lang="${t.lang}">
<label class="todo">${t.f.nombre}<input id="nombre" type="text" autocomplete="name" required maxlength="60"></label>
<label>${t.f.personas}<input id="personas" type="number" inputmode="numeric" min="1" max="60" value="2" required></label>
<label>${t.f.hora}<select id="hora">${['12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00'].map((h) => `<option${h === '13:00' ? ' selected' : ''}>${h}</option>`).join('')}</select></label>
<label class="todo">${t.f.fecha}<input id="fecha" type="date" required></label>
<button class="btn todo" type="submit">${t.f.enviar}</button>
<p class="todo">${t.f.o} <a href="tel:+${WA}">${TEL}</a></p>
</form>
</div>
</section>

<section class="visita" id="visita">
<iframe src="${esc(MAPA(t.lang.slice(0, 2)))}" title="${t.mapa}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
<div class="visita-txt">
<h2>${t.vTit}</h2>
<dl>
<dt>${t.dir}</dt><dd>Pérez Castellano 1401, ${t.esq}</dd>
<dt>${t.hor}</dt><dd>${t.hoy}</dd>
<dt>${t.tel}</dt><dd><a href="tel:+${WA}">${TEL}</a></dd>
</dl>
<a class="btn" href="${DIR}" ${ext}>${t.vCta}</a>
</div>
</section>
</main>
${pie(t, '')}
</body>
</html>
`;

const simple = (t, sub, cuerpo, titulo, extra = '') => `${head(t, sub, titulo, t.desc)}${extra}
</head>
<body class="simple">
<header class="barra fija"><div class="barra-in"><a class="barra-logo" href="${t.ruta}">${logo('', true)}</a>${sub ? idiomas(t, sub) : ''}</div></header>
<main class="ancho texto">
${cuerpo}
<a class="enlace" href="${t.ruta}">${t.volver}</a>
</main>
${pie(t, sub)}
</body>
</html>
`;

for (const t of Object.values(textos)) {
  const dir = 'public' + t.ruta;
  fs.mkdirSync(dir + 'privacidad', { recursive: true });
  fs.writeFileSync(dir + 'index.html', portada(t));
  fs.writeFileSync(dir + 'privacidad/index.html', simple(t, 'privacidad/',
    `<h1>${t.pTit}</h1>\n${t.p.map(([a, b]) => `<h2>${a}</h2>\n<p>${b}</p>`).join('\n')}`, `${t.pTit} | Almacén Ciudad Vieja`));
}
fs.writeFileSync('public/404.html', simple(textos.es, '', `<h1>${textos.es.e404}</h1>`, '404 | Almacén Ciudad Vieja', '\n<meta name="robots" content="noindex">'));
fs.writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\n${URL_BASE ? `Sitemap: ${URL_BASE}/sitemap.xml\n` : ''}`);
if (URL_BASE) fs.writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.values(textos).map((t) => `<url><loc>${URL_BASE}${t.ruta}</loc></url>`).join('')}</urlset>\n`);
else console.warn('Aviso: falta el dominio en site.config.json. Sin él, la imagen no se ve al compartir el link.');
console.log('Web generada en public/');
