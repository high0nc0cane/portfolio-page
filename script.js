'use strict';
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
document.addEventListener('click',e=>{if(!e.target.closest('.header'))closeMenu();});
const links=[...nav.querySelectorAll('a')];
const sections=[...document.querySelectorAll('main section[id]')];
function updateNavigation(){const position=window.scrollY+160;let current=sections[0];for(const section of sections){if(section.offsetTop<=position)current=section;}if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-10)current=sections[sections.length-1];links.forEach(a=>{const active=a.hash==='#'+current.id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});document.querySelector('.back-top').classList.toggle('visible',window.scrollY>500);}
let scheduled=false;window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{updateNavigation();scheduled=false;});}},{passive:true});window.addEventListener('resize',updateNavigation);updateNavigation();
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target);}}),{threshold:.07});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('revealed'));
const techTablist = document.querySelector('.tech-tabs');
const techTabs = [...techTablist.querySelectorAll('[role="tab"]')];
const techPanels = techTabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));

function selectTechTab(index) {
  techTabs.forEach((tab, position) => {
    const selected = position === index;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    techPanels[position].hidden = !selected;
  });
}

techTabs.forEach((tab, index) => {
  const panel = techPanels[index];
  panel.setAttribute('role', 'tabpanel');
  panel.tabIndex = 0;
  tab.addEventListener('click', () => selectTechTab(index));
  tab.addEventListener('keydown', event => {
    const last = techTabs.length - 1;
    const destinations = {
      ArrowLeft: (index + last) % techTabs.length,
      ArrowRight: (index + 1) % techTabs.length,
      Home: 0,
      End: last,
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    selectTechTab(destinations[event.key]);
    techTabs[destinations[event.key]].focus();
  });
});
selectTechTab(0);
techTablist.hidden = false;
const dialog=document.querySelector('#detail-dialog');const content=document.querySelector('#dialog-content');let returnFocus;let closeTimer;
function openDetails(details, trigger) {
  clearTimeout(closeTimer);
  returnFocus = trigger;
  content.replaceChildren(details.content.cloneNode(true));
  content.querySelector('[data-dialog-title]').id = 'dialog-title';
  dialog.classList.remove('closing');
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add('modal-open');
  dialog.querySelector('.close-dialog').focus();
}
function closeDetails(){if(!dialog.open||dialog.classList.contains('closing'))return;dialog.classList.add('closing');closeTimer=setTimeout(()=>{dialog.close();document.body.classList.remove('modal-open');returnFocus?.focus();},window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:170);}
document.querySelectorAll('[data-detail]').forEach(button => {
  const details = document.getElementById(button.dataset.detail);
  button.addEventListener('click', () => openDetails(details, button));
});
dialog.querySelector('.close-dialog').addEventListener('click',closeDetails);dialog.addEventListener('cancel',e=>{e.preventDefault();closeDetails();});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDetails();}});document.querySelector('#year').textContent=new Date().getFullYear();

document.querySelectorAll('.tech-toggle').forEach(title => {
  const card = title.closest('.tech-card');
  const description = document.getElementById(title.getAttribute('aria-controls'));
  let expanded = false;

  const updateDescription = (hovered = false) => {
    const visible = expanded || hovered;
    title.setAttribute('aria-expanded', String(visible));
    description.setAttribute('aria-hidden', String(!visible));
  };

  card.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') updateDescription(true);
  });
  card.addEventListener('pointerleave', () => updateDescription());
  title.addEventListener('click', () => {
    expanded = !expanded;
    updateDescription();
  });
});

const projectFilters = document.querySelectorAll('.project-filters button');
const projects = document.querySelectorAll('.project-grid [data-category]');
const projectToggle = document.querySelector('.project-toggle');
const previewCount = 4;

function displayProjects(category, expanded = false) {
  let count = 0;
  projects.forEach(project => {
    const matches = category === 'all' || project.dataset.category === category;
    if (matches) count++;
    project.hidden = !matches || (!expanded && count > previewCount);
  });
  projectToggle.hidden = count <= previewCount;
  projectToggle.setAttribute('aria-expanded', String(expanded));
  projectToggle.textContent = expanded ? 'Show fewer projects' : 'Show more projects';
}

projectFilters.forEach(filter => {
  filter.addEventListener('click', () => {
    projectFilters.forEach(button => button.setAttribute('aria-pressed', button === filter));
    displayProjects(filter.dataset.filter);
  });
});

if (projectToggle) {
  projectToggle.addEventListener('click', () => {
    const expanded = projectToggle.getAttribute('aria-expanded') === 'true';
    displayProjects(document.querySelector('.project-filters [aria-pressed="true"]').dataset.filter, !expanded);
    if (expanded) projectToggle.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    else document.querySelectorAll('.project:not([hidden]) .project-action')[previewCount].focus();
  });
  displayProjects('all');
}

const credentialsToggle = document.querySelector('.credentials-toggle');
const extraCredentials = document.querySelector('#extra-credentials');
credentialsToggle?.addEventListener('click', () => {
  extraCredentials.hidden = !extraCredentials.hidden;
  credentialsToggle.setAttribute('aria-expanded', String(!extraCredentials.hidden));
  credentialsToggle.textContent = extraCredentials.hidden ? 'View More Credentials ↓' : 'View Less ↑';
  if (extraCredentials.hidden) {
    credentialsToggle.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  } else {
    extraCredentials.querySelector('.award-link').focus();
  }
});
