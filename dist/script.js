// Edite os contatos e dados aqui. Não inclua +, espaços ou símbolos no WhatsApp.
const CONFIG = {name: 'Enzo Sonego', availability: 'Disponível para novos projetos', whatsapp: '5514996920447', email: 'enzosonego106@gmail.com', github: 'https://github.com/enzosonego10', linkedin: '', testimonials: []};
const ARCHIVED_PROJECTS = [
  {
    "id": "techub",
    "name": "TecHUB Biblioteca",
    "category": "PROJETO ESCOLAR · SISTEMA WEB",
    "description": "Uma biblioteca escolar digital com catálogo, reservas, fila de espera e gestão de empréstimos.",
    "technologies": [
      "HTML",
      "CSS",
      "JavaScript",
      "PHP",
      "SQL"
    ],
    "problem": "Facilitar a consulta ao acervo e organizar o fluxo de reservas, retiradas e devoluções em uma biblioteca escolar.",
    "demo": "https://techub-biblioteca.vercel.app/",
    "repository": "https://github.com/enzosonego10/techub-biblioteca",
    "image": "assets/techub-preview.webp",
    "imageLarge": "assets/techub-hd.webp",
    "features": [
      "Catálogo com busca e filtros",
      "Login por perfil e validação institucional",
      "Reservas e fila de espera",
      "Histórico e notificações do leitor",
      "Painel administrativo para livros, usuários e empréstimos"
    ],
    "implementation": "A interface em JavaScript se comunica com uma API em PHP. O código reúne controle de sessão, autorização por perfil e organização dos dados relacionais.",
    "note": "A captura mostra a interface de acesso do projeto. As áreas de aluno e administração exigem uma conta autorizada.",
    "challenges": "",
    "learnings": "",
    "screenshots": []
  },
  {
    "id": "conflitos",
    "name": "O Mundo em Conflito",
    "category": "PROJETO ESCOLAR · SITE EDUCACIONAL",
    "description": "Um dossiê visual sobre conflitos contemporâneos, com contexto histórico, linha do tempo e interação em JavaScript.",
    "technologies": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "problem": "Organizar conteúdo introdutório sobre quatro conflitos contemporâneos em uma experiência de leitura clara e navegável.",
    "demo": "",
    "repository": "https://github.com/enzosonego10/O-mundo-em-conflito",
    "image": "assets/conflitos-preview.webp",
    "imageLarge": "assets/conflitos-hd.webp",
    "features": [
      "Dossiês de quatro conflitos contemporâneos",
      "Seção de origens e atores centrais",
      "Linha do tempo conjunta",
      "Calculadora de duração com validação de campos",
      "Navegação responsiva e referências consultadas"
    ],
    "implementation": "A calculadora lê os dados do formulário, valida os anos e apresenta a duração aproximada. O conteúdo usa seções semânticas e imagens cartográficas para orientar a leitura.",
    "note": "Captura da versão local fornecida. Projeto de finalidade escolar e introdutória.",
    "challenges": "",
    "learnings": "",
    "screenshots": []
  },
  {
    "id": "war-news",
    "name": "War News Web",
    "category": "PROJETO DEMONSTRATIVO · PORTAL HISTÓRICO",
    "description": "Um portal sobre guerras e seus protagonistas, com visual editorial, navegação por categorias e perfis em modal.",
    "technologies": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "problem": "Reunir conteúdo histórico em uma interface organizada por temas, permitindo explorar diferentes categorias sem recarregar a página.",
    "demo": "",
    "repository": "https://github.com/enzosonego10/War-News-Web",
    "image": "assets/war-news-preview.webp",
    "imageLarge": "assets/war-news-hd.webp",
    "features": [
      "Navegação entre categorias sem recarregar a página",
      "Seções de guerras, líderes, soldados e eventos",
      "Cartões de soldados gerados por JavaScript",
      "Modais com perfis e fechamento por Escape",
      "Linha do tempo e layout responsivo"
    ],
    "implementation": "Os perfis são mantidos em uma estrutura de dados no JavaScript e renderizados em cartões e modais. A navegação alterna as seções de uma única página.",
    "note": "Captura da versão local fornecida, cuja marca interna é War Chronicle. Conteúdo educacional e demonstrativo.",
    "challenges": "",
    "learnings": "",
    "screenshots": []
  }
];
const PROJECTS = [
  {
    id: 'point-pet', name: 'Point Pet', category: 'PROJETO WEB · MAPA COLABORATIVO',
    description: 'Mapa colaborativo de locais para pets.', technologies: ['HTML'],
    problem: 'Reunir locais voltados a pets em um mapa colaborativo.',
    demo: 'https://point-pet-map.vercel.app/', repository: 'https://github.com/enzosonego10/point-pet', publicRepository: true,
    image: 'assets/point-pet-preview.webp', imageLarge: 'assets/point-pet-hd.webp', fit: 'contain', features: ['Mapa colaborativo de locais para pets', 'Repositório público no GitHub'],
    implementation: 'O repositório público identifica o projeto como uma aplicação em HTML. Os detalhes de implementação podem ser consultados diretamente no código.',
    note: 'Captura do mapa colaborativo em funcionamento.', challenges: '', learnings: '', screenshots: []
  },
  {
    id: 'manutencao-escola-agricola', name: 'Manutenção da Escola Agrícola', category: 'SISTEMA WEB · PROJETO ESCOLAR',
    description: 'Sistema para manutenção de instalações, espaços e equipamentos da escola.', technologies: ['PHP'],
    problem: 'Permitir que alunos registrem e acompanhem pedidos enquanto a equipe administrativa organiza a execução.',
    demo: '', repository: 'https://github.com/enzosonego10/manutencao-da-escola-agricola', publicRepository: true,
    image: 'assets/manutencao-escola-preview.webp', imageLarge: 'assets/manutencao-escola-hd.webp', fit: 'contain', features: ['Registro e acompanhamento de pedidos', 'Organização da execução pela equipe administrativa', 'Repositório público no GitHub'],
    implementation: 'O repositório público identifica o projeto como uma aplicação em PHP. Os detalhes de implementação podem ser consultados diretamente no código.',
    note: 'Captura da visão administrativa do painel de manutenção.', challenges: '', learnings: '', screenshots: []
  },
  {
    id: 'orgalume', name: 'OrgaLume', category: 'PAINEL PESSOAL · ORGANIZAÇÃO',
    description: 'Seu dia, mais organizado: painel pessoal com tarefas, agenda, projetos e notas.', technologies: ['HTML'],
    problem: 'Reunir em um só painel tarefas, agenda, projetos e notas pessoais.',
    demo: 'https://orgalume.vercel.app/', repository: 'https://github.com/enzosonego10/orgalume', publicRepository: true,
    image: 'assets/orgalume-preview.webp', imageLarge: 'assets/orgalume-hd.webp', fit: 'contain', features: ['Tarefas', 'Agenda', 'Projetos', 'Notas', 'Repositório público no GitHub'],
    implementation: 'O repositório público identifica o projeto como uma aplicação em HTML. Os detalhes de implementação podem ser consultados diretamente no código.',
    note: 'Captura do painel pessoal em funcionamento.', challenges: '', learnings: '', screenshots: []
  },
  {
    id: 'caderno-retirante-jogo', name: 'Caderno de Retirante', category: 'JOGO DIDÁTICO · PROJETO PRIVADO',
    description: 'Jogo didático de navegador inspirado em Vidas Secas, sobre seca, escolhas e migração forçada.', technologies: ['JavaScript'],
    problem: 'Criar uma experiência didática de navegador sobre seca, escolhas e migração forçada.',
    demo: '', repository: 'https://github.com/enzosonego10/caderno-de-retirante', publicRepository: false,
    image: 'assets/caderno-retirante-preview.webp', imageLarge: 'assets/caderno-retirante-hd.webp', fit: 'contain', features: ['Jogo didático de navegador', 'Tema inspirado em Vidas Secas', 'Repositório privado'],
    implementation: 'O repositório identifica o projeto como uma aplicação em JavaScript.',
    note: 'Captura da introdução do jogo didático. O repositório é privado.', challenges: '', learnings: '', screenshots: []
  },
  {
    id: 'war-news', name: 'War News Web', category: 'SITE EDUCATIVO · PROJETO PRIVADO',
    description: 'Site educativo sobre conflitos históricos e atuais, com descrições detalhadas de guerras e soldados.', technologies: ['JavaScript'],
    problem: 'Apresentar conflitos e seus protagonistas em uma experiência educativa de navegação simples.',
    demo: '', repository: 'https://github.com/enzosonego10/War-News-Web', publicRepository: false,
    image: 'assets/war-news-preview.webp', imageLarge: 'assets/war-news-hd.webp', features: ['Conteúdo sobre guerras e soldados', 'Projeto educativo', 'Repositório privado'],
    implementation: 'O repositório identifica o projeto como uma aplicação em JavaScript.',
    note: 'Captura local disponível. O repositório é privado.', challenges: '', learnings: '', screenshots: []
  },
  {
    id: 'mundo-conflito', name: 'O Mundo em Conflito', category: 'SITE EDUCATIVO · PROJETO PRIVADO',
    description: 'Trabalho escolar que apresenta conflitos modernos de forma simples e direta.', technologies: ['HTML'],
    problem: 'Organizar conteúdo introdutório sobre conflitos modernos para uso escolar.',
    demo: '', repository: 'https://github.com/enzosonego10/O-mundo-em-conflito', publicRepository: false,
    image: 'assets/conflitos-preview.webp', imageLarge: 'assets/conflitos-hd.webp', features: ['Conteúdo educativo sobre conflitos modernos', 'Projeto escolar', 'Repositório privado'],
    implementation: 'O repositório identifica o projeto como uma aplicação em HTML.',
    note: 'Captura local disponível. O repositório é privado.', challenges: '', learnings: '', screenshots: []
  },
  {
    id: 'techub', name: 'TecHUB Biblioteca', category: 'SISTEMA WEB · PROJETO PRIVADO',
    description: 'Sistema para a biblioteca da escola.', technologies: ['PHP'],
    problem: 'Apoiar as atividades da biblioteca escolar em um sistema web.',
    demo: 'https://techub-biblioteca.vercel.app/', repository: 'https://github.com/enzosonego10/techub-biblioteca', publicRepository: false,
    image: 'assets/techub-preview.webp', imageLarge: 'assets/techub-hd.webp', features: ['Sistema web para biblioteca escolar', 'Repositório privado'],
    implementation: 'O repositório identifica o projeto como uma aplicação em PHP.',
    note: 'Captura local disponível. O repositório é privado.', challenges: '', learnings: '', screenshots: []
  }
];
const SERVICES = [
 ['⌘','Sites institucionais','Uma presença digital para apresentar sua empresa, seus serviços e suas formas de contato.'],
 ['↗','Landing pages','Uma página focada na sua oferta, com conteúdo claro e um caminho para a próxima ação.'],
 ['⌨','Sistemas web','Formulários, cadastros e painéis conforme a necessidade e a viabilidade do projeto.'],
 ['⇄','APIs e bancos de dados','Conexões entre interfaces, serviços e dados, com escopo avaliado caso a caso.'],
 ['✳','Manutenção e melhorias','Atualizações, correções e ajustes para cuidar de um site que já existe.']
];
const TECHNOLOGIES = [['Front-end',['HTML5','CSS3','JavaScript'],'Estrutura, estilo e interação.'],['Back-end',['PHP','APIs','Lógica de programação'],'Funcionalidades, integrações e aplicações.'],['Banco de dados',['SQL','Modelagem relacional'],'Organização e relacionamento de dados.'],['Ferramentas',['Git','GitHub','Ferramentas web'],'Versionamento e desenvolvimento.']];
const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl = value => {try {const url=new URL(value);return ['https:','http:'].includes(url.protocol)?url.href:'';}catch{return '';}};
const external = (url,label) => safeUrl(url)?`<a class="text-link" href="${esc(safeUrl(url))}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`:'';
const projectCategory = project => /sistema|biblioteca|manutenção/i.test(project.category + project.name) ? 'sistema' : /educativo|jogo|conflito|war news/i.test(project.category + project.name) ? 'educativo' : 'web';
const projectVisual = (project, large = false) => project.image
  ? `<img class="${project.fit === 'contain' ? 'project-image-contain' : ''}" src="${esc(large ? (project.imageLarge || project.image) : project.image)}" alt="Captura${large ? ' em alta definição' : ''} da página de ${esc(project.name)}" loading="lazy" width="2560" height="1760">`
  : `<div class="project-placeholder${large ? ' viewer-placeholder' : ''}" role="img" aria-label="Projeto ${esc(project.name)} sem captura local"><span>PORTFÓLIO</span><strong>${esc(project.name)}</strong><small>CAPTURA A CONFIRMAR</small></div>`;
document.querySelector('#availability').textContent=CONFIG.availability;
document.querySelector('#year').textContent=new Date().getFullYear();
document.querySelector('#projects').innerHTML = PROJECTS.map(p => `<article class="project" data-category="${projectCategory(p)}">
  <div class="project-preview"><div class="preview-bar" aria-hidden="true"><span>● ● ●</span><span>${esc(p.name)}</span><span>↗</span></div>${projectVisual(p)}</div>
  <p class="category">${esc(p.category)}</p><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>
  <div class="tags">${p.technologies.map(t=>`<span>${esc(t)}</span>`).join('')}</div>
  <div class="project-actions"><button class="detail-button" data-project="${esc(p.id)}" aria-label="Ampliar projeto ${esc(p.name)}" aria-haspopup="dialog" aria-controls="project-dialog">Ampliar projeto <span aria-hidden="true">⤢</span></button>${external(p.repository,'GitHub')}</div>
</article>`).join('');
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(item => item.classList.toggle('is-active', item === button));
  document.querySelectorAll('#projects .project').forEach(project => project.classList.toggle('is-hidden', filter !== 'all' && project.dataset.category !== filter));
}));
document.querySelector('#services').innerHTML=SERVICES.map(([icon,title,description])=>`<article class="service"><span class="service-icon" aria-hidden="true">${icon}</span><h3>${esc(title)}</h3><p>${esc(description)}</p><a href="#contato" data-service="${esc(title)}">Conversar sobre o projeto <span>↗</span></a></article>`).join('');
document.querySelector('#technologies').innerHTML=TECHNOLOGIES.map(([title,items,note])=>`<article><h3>${esc(title)}</h3><p>${items.map(esc).join(' · ')}</p><small>${esc(note)}</small></article>`).join('');
const menu=document.querySelector('.menu'),nav=document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
window.addEventListener('resize',()=>{if(window.innerWidth>700)closeMenu();});
// O mesmo botão abre a ampliação ao clicar em qualquer parte do cartão.
const dialog = document.querySelector('#project-dialog');
const projectViewer = document.querySelector('#dialog-content');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let projectOpener = null;
let projectAnimation = null;
let projectClosing = false;

function openProject(project, trigger) {
  if (dialog.open || projectClosing) return;
  const source = trigger.closest('.project').querySelector('.project-preview').getBoundingClientRect();
  projectOpener = trigger;
  projectViewer.innerHTML = `
    <div class="viewer-header">
      <span class="viewer-caption"><span aria-hidden="true">⤢</span> VISUALIZAÇÃO DO PROJETO</span>
      <button class="viewer-close" type="button" aria-label="Fechar projeto ampliado" autofocus><span aria-hidden="true">×</span></button>
    </div>
    <div class="viewer-visual">
      <figure class="viewer-capture">
        <div class="preview-bar" aria-hidden="true"><span>● ● ●</span><span>${esc(project.name)}</span><span>⤢</span></div>
        ${projectVisual(project, true)}
      </figure>
      ${project.image ? `<button class="viewer-image-open" type="button" data-image="${esc(project.id)}" aria-haspopup="dialog" aria-controls="image-dialog">⤢ Ver imagem em tela cheia</button>` : ''}
      <p class="viewer-note">${esc(project.note)}</p>
    </div>
    <div class="viewer-info">
      <p class="eyebrow">${esc(project.category)}</p>
      <h2 id="project-title">${esc(project.name)}</h2>
      <p class="viewer-description">${esc(project.description)}</p>
      <div class="tags viewer-tags" aria-label="Tecnologias utilizadas">${project.technologies.map(tech=>`<span>${esc(tech)}</span>`).join('')}</div>
      <div class="viewer-detail"><h3>O objetivo</h3><p>${esc(project.problem)}</p></div>
      <div class="viewer-detail"><h3>Funcionalidades</h3><ul>${project.features.map(feature=>`<li>${esc(feature)}</li>`).join('')}</ul></div>
      <div class="viewer-detail"><h3>Por trás da interface</h3><p>${esc(project.implementation)}</p></div>
      ${project.challenges?`<div class="viewer-detail"><h3>Desafios técnicos</h3><p>${esc(project.challenges)}</p></div>`:''}
      ${project.learnings?`<div class="viewer-detail"><h3>Aprendizados</h3><p>${esc(project.learnings)}</p></div>`:''}
      <div class="viewer-links">${external(project.demo,'Visitar site')}${external(project.repository,'Código no GitHub')}</div>
      ${project.repository && !project.publicRepository?'<p class="viewer-repository-note">Repositório privado · acesso mediante permissão.</p>':''}
    </div>`;
  dialog.showModal();
  document.documentElement.classList.add('project-open');
  dialog.scrollTop = 0;
  projectViewer.querySelector('.viewer-info').scrollTop = 0;
  if (!reducedMotion.matches && typeof projectViewer.animate === 'function') {
    const destination = projectViewer.getBoundingClientRect();
    const deltaX = source.left + source.width / 2 - destination.left - destination.width / 2;
    const deltaY = source.top + source.height / 2 - destination.top - destination.height / 2;
    const scale = Math.max(0.2, Math.min(0.8, source.width / destination.width));
    projectAnimation = projectViewer.animate([
      {opacity: 0, transform: `translate(${deltaX}px, ${deltaY}px) scale(${scale})`},
      {opacity: 1, transform: 'translate(0, 0) scale(1)'}
    ], {duration: 420, easing: 'cubic-bezier(.22, 1, .36, 1)'});
  }
}

async function closeProject() {
  if (!dialog.open || projectClosing) return;
  projectClosing = true;
  projectAnimation?.cancel();
  if (!reducedMotion.matches && typeof projectViewer.animate === 'function') {
    projectAnimation = projectViewer.animate([
      {opacity: 1, transform: 'scale(1)'},
      {opacity: 0, transform: 'scale(.96)'}
    ], {duration: 160, easing: 'ease-in', fill: 'forwards'});
    await projectAnimation.finished.catch(() => {});
  }
  dialog.close();
}

document.querySelector('#projects').addEventListener('click', event => {
  const trigger = event.target.closest('[data-project]');
  if (!trigger) return;
  const project = PROJECTS.find(project => project.id === trigger.dataset.project);
  if (project) openProject(project, trigger);
});
dialog.addEventListener('click', event => {
  const imageButton = event.target.closest('[data-image]');
  if (imageButton) {
    const project = PROJECTS.find(project => project.id === imageButton.dataset.image);
    if (project) openProjectImage(project, imageButton);
    return;
  }
  if (event.target.closest('.viewer-close') || event.target === dialog) closeProject();
});
dialog.addEventListener('cancel', event => {
  event.preventDefault();
  closeProject();
});
dialog.addEventListener('close', () => {
  projectAnimation?.cancel();
  projectAnimation = null;
  projectClosing = false;
  document.documentElement.classList.remove('project-open');
  projectOpener?.focus({preventScroll: true});
});
// A captura em alta definição só é carregada quando o visitante abre o projeto.
const imageDialog = document.querySelector('#image-dialog');
const imageViewport = document.querySelector('#image-viewport');
const imagePhoto = document.querySelector('#image-photo');
const imageZoomLabel = document.querySelector('#image-zoom-label');
const zoomOutButton = document.querySelector('#image-zoom-out');
const zoomInButton = document.querySelector('#image-zoom-in');
let imageZoom = 100;
let imageTrigger = null;

function updateImageZoom(value) {
  imageZoom = Math.max(100, Math.min(400, value));
  imagePhoto.style.width = `${imageZoom}%`;
  imageZoomLabel.textContent = `${imageZoom}%`;
  zoomOutButton.disabled = imageZoom <= 100;
  zoomInButton.disabled = imageZoom >= 400;
  if (imageZoom === 100) imageViewport.scrollTo({top: 0, left: 0, behavior: 'instant'});
}

function openProjectImage(project, trigger) {
  imageTrigger = trigger;
  imagePhoto.src = project.imageLarge || project.image;
  imagePhoto.alt = `Captura em alta definição de ${project.name}`;
  document.querySelector('#image-title').textContent = project.name;
  updateImageZoom(100);
  imageDialog.showModal();
  imageViewport.scrollTop = 0;
  imageViewport.scrollLeft = 0;
}
zoomOutButton.addEventListener('click', () => updateImageZoom(imageZoom - 25));
zoomInButton.addEventListener('click', () => updateImageZoom(imageZoom + 25));
document.querySelector('#image-zoom-reset').addEventListener('click', () => updateImageZoom(100));
document.querySelector('#image-close').addEventListener('click', () => imageDialog.close());
imageDialog.addEventListener('click', event => {if (event.target === imageDialog) imageDialog.close();});
imageDialog.addEventListener('close', () => imageTrigger?.focus({preventScroll: true}));
const phoneValid=()=>/^\d{10,15}$/.test(CONFIG.whatsapp);
const emailValid=()=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONFIG.email);
function whatsappUrl(message){return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;}
const links=document.querySelector('#contact-links');
if(phoneValid()){const a=document.createElement('a');a.className='button';a.textContent='Conversar no WhatsApp ↗';a.href=whatsappUrl('Olá! Conheci seu portfólio e gostaria de conversar sobre a criação de um site para minha empresa.');a.target='_blank';a.rel='noopener noreferrer';links.append(a);document.querySelector('#contact-note').textContent='O formulário abre o WhatsApp com sua mensagem preenchida. Você revisa e envia na conversa.';document.querySelector('#contact-form button').innerHTML='Continuar no WhatsApp <span>↗</span>';}
if(emailValid()){const a=document.createElement('a');a.href=`mailto:${CONFIG.email}`;a.textContent='Enviar e-mail ↗';a.className='text-link';links.append(a);}
links.insertAdjacentHTML('beforeend',external(CONFIG.github,'GitHub')+external(CONFIG.linkedin,'LinkedIn'));
document.querySelector('#footer-socials').innerHTML=external(CONFIG.github,'GitHub')+external(CONFIG.linkedin,'LinkedIn');
const contactDetails=document.querySelector('#contact-details');
if(emailValid())contactDetails.textContent=CONFIG.email;
const form=document.querySelector('#contact-form');
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{const map={'Sites institucionais':'Site institucional','Landing pages':'Landing page','Sistemas web':'Sistema web','APIs e bancos de dados':'Integração de API ou banco de dados','Manutenção e melhorias':'Manutenção e melhorias'};form.elements.type.value=map[a.dataset.service];}));
form.addEventListener('submit',e=>{e.preventDefault();const contact=form.elements.contact;contact.setCustomValidity('');const value=contact.value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)&&value.replace(/\D/g,'').length<8){contact.setCustomValidity('Informe um e-mail válido ou um telefone com pelo menos 8 dígitos.');}if(!form.reportValidity())return;const data=new FormData(form);const msg=`Olá, Enzo Sonego! Meu nome é ${data.get('name').trim()}.\nContato: ${value}\nProjeto: ${data.get('type')}\nDescrição: ${data.get('description').trim()}\nOrçamento: ${data.get('budget')||'A conversar'}`;if(phoneValid())window.open(whatsappUrl(msg),'_blank','noopener,noreferrer');else document.querySelector('#form-status').textContent='Mensagem validada. O WhatsApp de Enzo Sonego ainda não foi configurado; nenhum dado foi enviado.';});
form.elements.contact.addEventListener('input',()=>form.elements.contact.setCustomValidity(''));
if(CONFIG.testimonials.length){document.querySelector('#testimonials').hidden=false;document.querySelector('#testimonial-list').innerHTML=CONFIG.testimonials.map(t=>`<blockquote><p>${esc(t.comment)}</p><cite>${esc(t.name)} · ${esc(t.role)}</cite></blockquote>`).join('');}
