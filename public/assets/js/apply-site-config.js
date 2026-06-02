;(function applySiteConfig() {
  const c = window.SITE_CONFIG
  if (!c) return

  const $ = (sel, root = document) => root.querySelector(sel)
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]

  const setHtml = (sel, html) => {
    const el = $(sel)
    if (el && html != null) el.innerHTML = html
  }

  const setText = (sel, text) => {
    const el = $(sel)
    if (el && text != null) el.textContent = text
  }

  const esc = (s) =>
    String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')

  const titleHtml = (title) =>
    typeof title === 'string' ? esc(title).replace(/\n/g, '<br />') : title

  document.title = c.pageTitle || `${c.brand} | Portfolio`

  if (c.images?.favicon) {
    const link =
      $('link[rel="shortcut icon"]') ||
      $('link[rel="icon"]') ||
      (() => {
        const l = document.createElement('link')
        l.rel = 'shortcut icon'
        document.head.appendChild(l)
        return l
      })()
    link.href = c.images.favicon
  }

  setText('.nav__logo', c.brand)
  setHtml(
    '.home__name',
    c.name.line2
      ? `${esc(c.name.line1)} <br /> ${esc(c.name.line2)}`
      : esc(c.name.line1)
  )
  setText('.home__split', c.role.tagline)
  setText('.home__profession-1', c.role.profession1)
  setText('.home__profession-2', c.role.profession2)

  if (c.images?.hero) $('.home__profile')?.setAttribute('src', c.images.hero)
  if (c.images?.about) $('.about__profile')?.setAttribute('src', c.images.about)

  $$('a.home__cv, .about__data a.button').forEach((a) => {
    if (c.resume) a.href = c.resume
  })

  const aboutDesc = $('.about__description')
  if (aboutDesc) {
    aboutDesc.innerHTML = `I'm a <b>${esc(c.about.roleBold)}</b> ${esc(c.about.description)}`
  }

  const heroSocial = $('.home__social')
  if (heroSocial) {
    heroSocial.innerHTML = (c.heroSocial || [])
      .map(
        (s) =>
          `<a href="${esc(s.href)}" target="_blank" rel="noopener" class="home__social-link"><i class="${esc(s.icon)}"></i></a>`
      )
      .join('')
  }

  const projectCard = (p) => `
    <article class="projects__card swiper-slide">
      <div class="blob"></div>
      <div class="projects__number"><h1>${esc(p.num)}</h1><h3>${esc(p.category)}</h3></div>
      <div class="projects__data">
        <h1 class="projects__title">${titleHtml(p.title)}</h1>
        <p class="projects__subtitle">Techstack used</p>
        <p class="projects__description">${esc(p.tech)}</p>
      </div>
      <div class="projects__image">
        <img src="${esc(p.image)}" alt="Project" class="projects__img" />
        <a href="${esc(p.url)}" target="_blank" rel="noopener" class="projects__button">
          <i class="ri-arrow-right-up-long-line"></i>
        </a>
      </div>
    </article>`

  const wrapper = $('.projects__swiper .swiper-wrapper')
  if (wrapper && c.projects?.length) {
    wrapper.innerHTML = c.projects.map(projectCard).join('')
  }

  const workCard = (item) => `
    <div class="work__card">
      <div class="work__data">
        <div>
          <h1 class="work__title">${titleHtml(item.title)}</h1>
          <h3 class="work__subtitle">${esc(item.company || item.school)}</h3>
        </div>
        <h2 class="work__year">${titleHtml(item.year)}</h2>
      </div>
      <p class="work__description">${esc(item.description)}</p>
    </div>`

  const expEl = $('#experience')
  if (expEl && c.experience?.length) {
    expEl.innerHTML = c.experience.map(workCard).join('')
  }

  const eduEl = $('#education')
  if (eduEl && c.education?.length) {
    eduEl.innerHTML = c.education.map(workCard).join('')
  }

  const footerSpan = $('.footer__copy span')
  if (footerSpan) footerSpan.textContent = c.footerBrand || c.brand

  window.SITE_EMAIL = c.email
})()
