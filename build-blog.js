// Generates blog.html and blog/<slug>.html from Markdown files in content/blog/.
// Run manually with `npm run build`, or automatically on every deploy (see netlify.toml).
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { marked } = require('marked');

const ROOT = __dirname;
const POSTS_DIR = path.join(ROOT, 'content', 'blog');
const OUT_DIR = path.join(ROOT, 'blog');

const NAV_LINKS = [
  ['/index.html', 'Inicio'],
  ['/nosotros.html', 'Quiénes Somos'],
  ['/food-service.html', 'Food Service'],
  ['/retail.html', 'Retail'],
  ['/servicios.html', 'Servicios'],
  ['/sostenibilidad.html', 'Sostenibilidad'],
  ['/blog.html', 'Blog'],
  ['/contacto.html', 'Contacto'],
];

function nav(activeHref) {
  return NAV_LINKS.map(([href, label]) => {
    const active = href === activeHref ? ' active' : '';
    return `<li><a class="nav-link${active}" href="${href}">${label}</a></li>`;
  }).join('\n        ');
}

function layout({ title, description, activeHref, breadcrumb, body }) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${title}</title>
<meta name="description" content="${description}" />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/styles.css" />
<script src="https://unpkg.com/@phosphor-icons/web"></script>
</head>
<body>

<div class="topbar">
  <div class="container">
    <div class="topbar-contacts">
      <a href="mailto:ventas@biopackchile.com"><i class="ph ph-envelope"></i> ventas@biopackchile.com</a>
      <a href="tel:+56961898293"><i class="ph ph-phone"></i> +56 9 6189 8293</a>
    </div>
    <div class="topbar-contacts">
      <a href="https://www.instagram.com/biopackchile_/" target="_blank" rel="noopener">Instagram</a>
      <a href="https://www.linkedin.com/company/88949635" target="_blank" rel="noopener">LinkedIn</a>
    </div>
  </div>
</div>

<header class="site-header">
  <div class="container">
    <a href="/index.html" class="brand">
      <img src="/assets/img/logo.png" alt="BioPack Chile" />
    </a>
    <nav class="main-nav" data-main-nav>
      <ul>
        ${nav(activeHref)}
      </ul>
      <div class="header-ctas">
        <a class="btn btn-dark-outline btn-outline-desktop" href="https://meetings.hubspot.com/michael-hernandez4" target="_blank" rel="noopener">Agenda una reunión</a>
        <a class="btn btn-primary" href="/contacto.html#lead">Cotiza tu proyecto</a>
      </div>
    </nav>
    <button class="menu-toggle" data-menu-toggle aria-label="Abrir menú">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>

${body}

<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <img src="/assets/img/logo.png" alt="BioPack Chile" />
        <p>Packaging compostable para Food Service, Retail y marcas que quieren crecer de forma responsable.</p>
        <div class="footer-social">
          <a href="https://www.instagram.com/biopackchile_/" target="_blank" rel="noopener" aria-label="Instagram"><i class="ph ph-instagram-logo"></i></a>
          <a href="https://www.linkedin.com/company/88949635" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="ph ph-linkedin-logo"></i></a>
        </div>
      </div>
      <div>
        <h4>Canales</h4>
        <ul>
          <li><a href="/food-service.html">Food Service</a></li>
          <li><a href="/retail.html">Retail</a></li>
        </ul>
      </div>
      <div>
        <h4>Servicios</h4>
        <ul>
          <li><a href="/marca-propia.html">BioPrint</a></li>
          <li><a href="/servicios.html">Asesoría y diseño</a></li>
          <li><a href="/servicios.html">Producción y despacho</a></li>
        </ul>
      </div>
      <div>
        <h4>Empresa</h4>
        <ul>
          <li><a href="/nosotros.html">Quiénes somos</a></li>
          <li><a href="/sostenibilidad.html">Sostenibilidad</a></li>
          <li><a href="/blog.html">Blog</a></li>
        </ul>
      </div>
      <div>
        <h4>Contacto</h4>
        <ul>
          <li><a href="mailto:ventas@biopackchile.com">ventas@biopackchile.com</a></li>
          <li><a href="tel:+56961898293">+56 9 6189 8293</a></li>
          <li>Los Militares 4611, Las Condes, RM</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 BioPack Chile. Todos los derechos reservados.</span>
      <span>Envíos a todo el país</span>
    </div>
  </div>
</footer>

<a class="whatsapp-float" href="https://wa.me/56961898293" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="ph ph-whatsapp-logo"></i></a>

<script src="/js/main.js"></script>
</body>
</html>
`;
}

function formatDate(d) {
  return new Date(d).toLocaleDateString('es-CL', { year: 'numeric', month: 'long', day: 'numeric' });
}

function loadPosts() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const slug = file.replace(/\.md$/, '');
      const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf8');
      const { data, content } = matter(raw);
      return { slug, ...data, html: marked.parse(content) };
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

function renderPost(post) {
  const body = `
<div class="page-hero">
  <div class="container">
    <p class="breadcrumb"><a href="/index.html">Inicio</a> / <a href="/blog.html">Blog</a> / ${post.title}</p>
    <span class="eyebrow">${post.tag || 'Blog'}</span>
    <h1>${post.title}</h1>
    <p>${post.excerpt || ''}</p>
  </div>
</div>

<section>
  <div class="container">
    ${post.thumbnail ? `<div class="post-hero-img"><img src="${post.thumbnail}" alt="${post.title}" /></div>` : ''}
    <div class="post-content">
      ${post.html}
    </div>
    <div class="text-center" style="margin-top:40px;">
      <a class="btn btn-primary" href="/contacto.html#lead">Cotiza tu packaging</a>
    </div>
  </div>
</section>`;

  return layout({
    title: `${post.title} | BioPack Chile`,
    description: post.metaDescription || post.excerpt || '',
    activeHref: '/blog.html',
    body,
  });
}

function renderIndex(posts) {
  const cards = posts
    .map(
      (post) => `
      <article class="post-card">
        <div class="thumb"><img src="${post.thumbnail || '/assets/img/bowl.jpeg'}" alt="${post.title}" loading="lazy" /></div>
        <div class="info">
          <span class="post-date">${post.tag || 'Blog'} · ${formatDate(post.date)}</span>
          <h3>${post.title}</h3>
          <p>${post.excerpt || ''}</p>
          <a class="btn btn-dark-outline" href="/blog/${post.slug}.html">Leer artículo</a>
        </div>
      </article>`
    )
    .join('\n');

  const body = `
<div class="page-hero">
  <div class="container">
    <p class="breadcrumb"><a href="/index.html">Inicio</a> / Blog</p>
    <span class="eyebrow">Blog BioPack</span>
    <h1>Ideas y buenas prácticas de packaging sostenible</h1>
    <p>Contenido para Food Service, Retail y marcas que quieren empacar mejor.</p>
  </div>
</div>

<section>
  <div class="container">
    <div class="blog-grid">
      ${cards}
    </div>
  </div>
</section>

<section class="band-alt">
  <div class="container">
    <div class="cta-banner">
      <div>
        <h2>¿Quieres asesoría personalizada?</h2>
        <p>Cuéntanos tu operación y te recomendamos el packaging ideal.</p>
      </div>
      <div class="cta-actions">
        <a class="btn btn-primary" href="/contacto.html#lead">Cotiza tu proyecto</a>
        <a class="btn btn-outline" href="https://wa.me/56961898293" target="_blank" rel="noopener">WhatsApp</a>
      </div>
    </div>
  </div>
</section>`;

  return layout({
    title: 'Blog | BioPack Chile',
    description: 'Artículos sobre packaging compostable, sostenibilidad y buenas prácticas para Food Service y Retail.',
    activeHref: '/blog.html',
    body,
  });
}

function build() {
  const posts = loadPosts();

  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const post of posts) {
    fs.writeFileSync(path.join(OUT_DIR, `${post.slug}.html`), renderPost(post));
  }
  fs.writeFileSync(path.join(ROOT, 'blog.html'), renderIndex(posts));

  console.log(`Blog build OK: ${posts.length} post(s) -> blog.html + blog/*.html`);
}

build();
