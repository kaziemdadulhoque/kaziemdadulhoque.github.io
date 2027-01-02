const t = window.PortfolioLanguage.t;
const body = document.body;
const nav = document.querySelector('.topbar nav');
const themeButton = document.querySelector('.theme');
const menuButton = document.querySelector('.menu');

if (localStorage.getItem('theme') === 'dark') body.classList.add('dark');
themeButton.addEventListener('click', () => {
  body.classList.toggle('dark');
  localStorage.setItem('theme', body.classList.contains('dark') ? 'dark' : 'light');
});

menuButton.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.add('visible');
    revealObserver.unobserve(entry.target);
  }
}), { threshold: .08 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

const navLinks = [...nav.querySelectorAll('a')];
const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
}), { rootMargin: '-35% 0px -58% 0px' });
document.querySelectorAll('main > section[id]').forEach(section => sectionObserver.observe(section));

const experienceCards = document.querySelectorAll('.experience-card');
if (experienceCards[0]) experienceCards[0].id = 'imagine';
if (experienceCards[1]) experienceCards[1].id = 'take-care';

const dialog = document.querySelector('#detail-dialog');
const dialogContent = dialog.querySelector('.dialog-content');
const closeButton = dialog.querySelector('.dialog-close');
const detailCards = document.querySelectorAll('.info-card, .experience-card, .project-card, .certificate');

detailCards.forEach(card => {
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  const updateCardLabel = () => card.setAttribute('aria-label', t('Open details for ', 'Details öffnen: ') + (card.querySelector('h3')?.textContent || t('this item','dieser Eintrag')));
  updateCardLabel();
  window.addEventListener('portfolio-language-change', updateCardLabel);
  const open = () => {
    dialogContent.innerHTML = `<p class="dialog-label">${t('SELECTED DETAIL','AUSGEWÄHLTES DETAIL')}</p>${card.innerHTML}`;
    const detailImage = dialogContent.querySelector('img');
    if (detailImage) {
      detailImage.loading = 'eager';
      detailImage.title = t('Click to open the full-resolution image','Klicken, um das Bild in voller Auflösung zu öffnen');
      detailImage.setAttribute('aria-label', t('Open full-resolution image','Bild in voller Auflösung öffnen'));
      detailImage.tabIndex = 0;
      const openFullImage = () => window.open(detailImage.currentSrc || detailImage.src, '_blank', 'noopener,noreferrer');
      detailImage.addEventListener('click', openFullImage);
      detailImage.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openFullImage();
        }
      });
    }
    dialog.showModal();
    closeButton.focus();
  };
  card.addEventListener('click', event => {
    if (event.target.closest('a')) return;
    open();
  });
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); }
  });
});

closeButton.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
document.querySelector('#year').textContent = new Date().getFullYear();
