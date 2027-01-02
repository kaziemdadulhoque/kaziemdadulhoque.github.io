(() => {
  const t = window.PortfolioLanguage.t;
  let data;
  function selectData(){data=window.PortfolioLanguage.language==='de'?window.PORTFOLIO_DATA_DE:window.PORTFOLIO_DATA;}
  const params = new URLSearchParams(location.search);
  const mediaRoot = 'assets/portfolio-media/';
  const escapeHtml = value => String(value ?? '').replace(/[&<>'"]/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[character]));
  const categoryById = id => data.categories.find(category => category.id === id);
  const projectById = id => data.projects.find(project => project.id === id);
  const imagePreview = (project, media) => `${mediaRoot}${project.id}/preview/${media[1]}.webp`;
  const imageFull = (project, media) => `${mediaRoot}${project.id}/full/${media[1]}.webp`;
  const videoPath = (project, media) => `${mediaRoot}${project.id}/video/${media[1]}.mp4`;
  const videoPoster = (project, media) => `${mediaRoot}${project.id}/preview/${media[1]}-poster.webp`;

  function renderCollection() {
    const root = document.querySelector('#collection-root');
    if (!root) return;
    const category = categoryById(params.get('category')) || data.categories[0];
    const projects = data.projects.filter(project => project.category === category.id);
    document.title = `${category.title} | Kazi Emdadul Hoque`;
    root.innerHTML = `
      <section class="collection-hero">
        <div><p class="collection-kicker">${t('COLLECTION','SAMMLUNG')} ${escapeHtml(category.number)}</p><h1>${escapeHtml(category.title)}</h1><p>${escapeHtml(category.subtitle)}</p></div>
        <div class="collection-cover"><img src="${mediaRoot}${escapeHtml(category.cover)}" alt="${escapeHtml(category.title)}${t(' featured work',' – ausgewähltes Projekt')}"></div>
      </section>
      <section class="collection-body">
        <div class="collection-head"><div><p class="section-kicker">${t('SELECTED WORK','AUSGEWÄHLTE PROJEKTE')}</p><h2>${projects.length} ${projects.length === 1 ? t('project','Projekt') : t('projects','Projekte')} ${t('in this collection','in dieser Sammlung')}</h2></div><span>${t('Choose a project to view its full story and high-resolution media.','Wählen Sie ein Projekt, um seine vollständige Geschichte und hochauflösende Medien anzusehen.')}</span></div>
        <div class="project-list">${projects.map((project,index) => {
          const media = project.media[0];
          const cover = media[0] === 'video' ? videoPoster(project,media) : imagePreview(project,media);
          return `<a class="work-card" href="project.html?id=${encodeURIComponent(project.id)}"><div class="work-image"><img src="${cover}" alt="${escapeHtml(media[2])}" loading="lazy"><span class="work-index">${String(index+1).padStart(2,'0')}</span></div><div class="work-copy"><p>${escapeHtml(project.kicker)}</p><h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.summary)}</p><b>${t('View project →','Projekt ansehen →')}</b></div></a>`;
        }).join('')}</div>
      </section>`;
  }

  function renderMedia(project, media, index) {
    const [type, name, title, caption] = media;
    if (type === 'video') {
      return `<article class="media-item"><video controls playsinline preload="metadata" poster="${videoPoster(project,media)}"><source src="${videoPath(project,media)}" type="video/mp4">${t('Your browser does not support HTML5 video.','Ihr Browser unterstützt keine HTML5-Videos.')}</video><div class="media-note"><span>${t('Full HD video · Original stereo sound','Full-HD-Video · Original-Stereoton')}</span><span>${t('Press play and use the speaker control for sound.','Starten Sie die Wiedergabe und nutzen Sie die Lautsprechersteuerung für den Ton.')}</span></div><div class="media-caption"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(caption)}</p></div></article>`;
    }
    return `<article class="media-item"><button class="media-view" data-full="${imageFull(project,media)}" data-title="${escapeHtml(title)}" aria-label="${t('Open','Öffnen:')} ${escapeHtml(title)} ${t('in high resolution','in hoher Auflösung')}"><img src="${imagePreview(project,media)}" alt="${escapeHtml(title)}" ${index ? 'loading="lazy"' : ''}></button><div class="media-note"><span>${t('High-resolution image · Original aspect ratio','Hochauflösendes Bild · Originalseitenverhältnis')}</span><span>${t('Click image to inspect full size.','Klicken Sie auf das Bild, um es in voller Größe anzusehen.')}</span></div><div class="media-caption"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(caption)}</p></div></article>`;
  }

  function renderCaseMedia(project, media, index, compact = false) {
    const [type, name, title, caption] = media;
    if (type === 'video') return renderMedia(project, media, index);
    return `<article class="case-media${compact ? ' case-media--compact' : ''}">
      <button class="media-view" data-full="${imageFull(project,media)}" data-title="${escapeHtml(title)}" aria-label="${t('Open','Öffnen:')} ${escapeHtml(title)} ${t('in high resolution','in hoher Auflösung')}">
        <img src="${imagePreview(project,media)}" alt="${escapeHtml(title)}" ${index ? 'loading="lazy"' : ''}>
        <span class="case-zoom">${t('View high resolution ↗','In hoher Auflösung ansehen ↗')}</span>
      </button>
      <div class="case-caption"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(caption)}</p></div>
    </article>`;
  }

  function renderCaseStudy(project) {
    return `<section class="case-study" aria-label="${t('BIM project workflow','BIM-Projektworkflow')}">
      <header class="case-study-intro"><div><p class="section-kicker">${t('END-TO-END PROJECT WORKFLOW','DURCHGÄNGIGER PROJEKTWORKFLOW')}</p><h2>${t('One project, developed through a complete digital workflow.','Ein Projekt, entwickelt in einem vollständigen digitalen Workflow.')}</h2></div><p>${t('The case study documents how an early architectural idea was translated into increasingly precise design information—from hand sketch to coordinated BIM documentation and final visualization.','Die Fallstudie dokumentiert, wie eine frühe Architekturidee in immer präzisere Entwurfsinformationen überführt wurde – von der Handskizze über die koordinierte BIM-Dokumentation bis zur finalen Visualisierung.')}</p></header>
      ${project.caseStudy.map(section => {
        const items = section.items.map(index => ({media:project.media[index],index}));
        return `<section class="case-stage case-stage--${escapeHtml(section.layout)}${items.length ? '' : ' case-stage--text-only'}" id="stage-${escapeHtml(section.number)}">
          <div class="case-stage-copy"><span class="case-number">${escapeHtml(section.number)}</span><div><p class="section-kicker">${escapeHtml(section.eyebrow)}</p><h2>${escapeHtml(section.title)}</h2><p>${escapeHtml(section.text)}</p></div></div>
          ${items.length ? `<div class="case-stage-media">${items.map(({media,index}) => renderCaseMedia(project,media,index,section.layout === 'document')).join('')}</div>` : ''}
        </section>`;
      }).join('')}
    </section>`;
  }

  function renderProject() {
    const root = document.querySelector('#project-root');
    if (!root) return;
    const project = projectById(params.get('id'));
    if (!project) {
      root.innerHTML = `<section class="empty-state"><h1>${t('Project not found','Projekt nicht gefunden')}</h1><p>${t('Please return to the portfolio and select a project.','Bitte kehren Sie zum Portfolio zurück und wählen Sie ein Projekt aus.')}</p><a href="index.html#projects">${t('Return to portfolio','Zurück zum Portfolio')}</a></section>`;
      return;
    }
    const category = categoryById(project.category);
    const categoryProjects = data.projects.filter(item => item.category === project.category);
    const nextProject = categoryProjects[(categoryProjects.findIndex(item => item.id === project.id) + 1) % categoryProjects.length];
    const first = project.media[0];
    const remainingMedia = project.media.slice(1);
    const hero = first[0] === 'video'
      ? `<video controls playsinline preload="metadata" poster="${videoPoster(project,first)}"><source src="${videoPath(project,first)}" type="video/mp4">${t('Your browser does not support HTML5 video.','Ihr Browser unterstützt keine HTML5-Videos.')}</video>`
      : `<button class="media-view" data-full="${imageFull(project,first)}" data-title="${escapeHtml(first[2])}" aria-label="${t('Open featured image in high resolution','Titelbild in hoher Auflösung öffnen')}"><img src="${imagePreview(project,first)}" alt="${escapeHtml(first[2])}" fetchpriority="high"></button>`;
    document.title = `${project.title} | Kazi Emdadul Hoque`;
    document.querySelector('#project-back').href = `work.html?category=${encodeURIComponent(category.id)}`;
    document.querySelector('#project-back').textContent = `← ${category.title}`;
    root.innerHTML = `
      <section class="detail-hero">
        <p class="detail-kicker">${escapeHtml(category.title)} · ${escapeHtml(project.kicker)}</p>
        <h1>${escapeHtml(project.title)}</h1>
        <p class="detail-lead">${escapeHtml(project.summary)}</p>
        <div class="detail-facts"><span>${escapeHtml(project.type)}</span>${project.year ? `<span>${escapeHtml(project.year)}</span>` : ''}${project.location ? `<span>${escapeHtml(project.location)}</span>` : ''}${project.area ? `<span>${escapeHtml(project.area)}</span>` : ''}</div>
        <div class="hero-media">${hero}</div>
      </section>
      <section class="project-overview">
        <div class="overview-label"><p class="section-kicker">${t('PROJECT OVERVIEW','PROJEKTÜBERSICHT')}</p><h2>${t('Purpose, process and contribution.','Ziel, Prozess und eigener Beitrag.')}</h2></div>
        <div class="overview-content"><p>${escapeHtml(project.description)}</p><div class="overview-meta"><div><span>${t('My role','Meine Rolle')}</span><b>${escapeHtml(project.role)}</b></div><div><span>${t('Tools','Werkzeuge')}</span><b>${escapeHtml(project.tools)}</b></div></div>${project.highlights ? `<div class="highlight-list">${project.highlights.map(item => `<span>${escapeHtml(item)}</span>`).join('')}</div>` : ''}</div>
      </section>
      ${project.caseStudy ? renderCaseStudy(project) : remainingMedia.length ? `<section class="gallery-section">
        <div class="gallery-heading"><p class="section-kicker">${t('PROJECT MEDIA','PROJEKTMEDIEN')}</p><h2>${t('Explore the work in detail.','Entdecken Sie das Projekt im Detail.')}</h2><p>${t('Images are displayed without changing their original proportions. Select any still to inspect the high-resolution version. Videos include their original sound and standard playback controls.','Bilder werden ohne Änderung ihrer Originalproportionen angezeigt. Wählen Sie ein Standbild, um die hochauflösende Version anzusehen. Videos enthalten ihren Originalton und die üblichen Wiedergabesteuerungen.')}</p></div>
        <div class="media-gallery">${remainingMedia.map((media,index) => renderMedia(project,media,index + 1)).join('')}</div>
      </section>` : ''}
      <section class="next-work"><p class="section-kicker">${t('NEXT IN','WEITER IN')} ${escapeHtml(category.title)}</p><h2>${escapeHtml(nextProject.title)}</h2><a href="project.html?id=${encodeURIComponent(nextProject.id)}">${t('View next project →','Nächstes Projekt ansehen →')}</a></section>`;
    bindLightbox();
  }

  function bindLightbox() {
    const dialog = document.querySelector('#portfolio-lightbox');
    if (!dialog) return;
    const image = document.querySelector('#lightbox-image');
    const title = document.querySelector('#lightbox-title');
    const link = document.querySelector('#lightbox-original');
    const closeButton = document.querySelector('#lightbox-close');
    document.querySelectorAll('.media-view').forEach(button => button.addEventListener('click', () => {
      image.src = button.dataset.full;
      image.alt = button.dataset.title;
      title.textContent = button.dataset.title;
      link.href = button.dataset.full;
      dialog.showModal();
      closeButton.focus();
    }));
    const close = () => { dialog.close(); image.removeAttribute('src'); };
    closeButton.onclick = close;
    dialog.onclick = event => { if (event.target === dialog) close(); };
  }

  function render(){
    selectData();
    const modal=document.querySelector('#portfolio-lightbox');
    if(modal?.open) modal.close();
    renderCollection();
    renderProject();
  }
  render();
  window.addEventListener('portfolio-language-change',render);
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
