const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
const languageSelect = document.querySelector('#language-select');

const translations = {
  es: {
    skip: 'Saltar al contenido', navLabel: 'Navegación principal', aboutNav: 'Nuestra esencia', experiencesNav: 'Experiencias', inclusionNav: 'Inclusión', planNav: 'Planea tu aventura',
    heroEyebrow: 'Guatemala se vive en compañía', heroTitle: 'La aventura<br>es <em>para todos.</em>', heroCopy: 'Conectamos personas y destinos para descubrir la belleza de Guatemala con más accesibilidad, confianza y alegría.', heroCta: 'Encuentra tu experiencia', heroStory: 'Conoce nuestra historia <span aria-hidden="true">↓</span>', heroNote: 'Turismo inclusivo<br><strong>hecho con el corazón</strong>', heroBottom: 'DESCUBRE · CONECTA · DISFRUTA',
    introEyebrow: 'Mucho gusto, somos Amigos de Altura', introTitle: 'Hay lugares que se visitan.<br><em>Y otros que se sienten.</em>', introCopy: 'Creemos que viajar abre caminos y acerca corazones. Creamos experiencias para que más personas puedan explorar Guatemala a su manera, rodeadas de naturaleza, cultura y buena compañía.', introLink: 'Lo que nos mueve <span aria-hidden="true">↗</span>',
    experienceEyebrow: 'Tu próxima historia empieza aquí', experienceTitle: 'Guatemala, <em>a tu ritmo.</em>', experienceLead: 'Momentos para disfrutar con todos los sentidos, sin dejar a nadie atrás.', cat1: '01 / NATURALEZA', card1Title: 'Respira profundo', card1Copy: 'Senderos, paisajes y aire puro para reconectar con la naturaleza.', cat2: '02 / CULTURA', card2Title: 'Historias que nos unen', card2Copy: 'Sabores, tradiciones y encuentros que cuentan quiénes somos.', cat3: '03 / EN COMUNIDAD', card3Title: 'Mejor en compañía', card3Copy: 'Comparte una aventura nueva, conoce gente y crea recuerdos.', availability: 'Cada experiencia se adapta a las necesidades del grupo. <a href="#contacto">Cuéntanos qué tienes en mente ↗</a>', availabilityLink: 'Cuéntanos qué tienes en mente ↗',
    stampTop: 'VIAJAR', stampBottom: 'ES DE TODOS', photoCaption: 'COMPARTIMOS EL CAMINO, A NUESTRA MANERA.', inclusionEyebrow: 'Viajar también es pertenecer', inclusionTitle: 'La inclusión<br>hace el viaje <em>más grande.</em>', inclusionCopy: 'La mejor aventura es aquella donde cada quien puede participar y sentirse parte. Por eso escuchamos, nos preparamos y buscamos hacer cada recorrido más amable y accesible.', value1: '<span>01</span> Escuchamos antes de planear.', value2: '<span>02</span> Nos adaptamos a cada persona.', value3: '<span>03</span> Celebramos lo que compartimos.', inclusionCta: 'Hablemos de tu viaje',
    quote: 'Cuando el camino se comparte,<br>la aventura <em>se multiplica.</em>', contactEyebrow: 'Empecemos a soñar', contactTitle: 'Tu próxima aventura<br>te está <em>esperando.</em>', contactCopy: 'Cuéntanos qué te gustaría descubrir. Nos encantará ayudarte a encontrar un camino para hacerlo realidad.', whatsapp: 'Escríbenos por WhatsApp', contactNote: 'Conversemos sin prisa. Estamos para escucharte.', brandLine: 'Viajar nos acerca.<br><strong>Hagámoslo juntos.</strong>', footerLine: 'Turismo inclusivo en Guatemala<br><span>Con cariño, desde las alturas.</span>', backTop: 'Volver arriba ↑', menuOpen: 'Abrir menú', menuClose: 'Cerrar menú', languageLabel: 'Seleccionar idioma', logoAlt: 'Logo de Amigos de Altura', heroAlt: 'El grupo de Amigos de Altura reunido junto a su bandera en Guatemala', inclusionAlt: 'Una mamá y su hija comparten un abrazo junto a un lago', title: 'Amigos de Altura | Guatemala para compartir', description: 'Descubre Guatemala con Amigos de Altura: experiencias de turismo inclusivo, accesibles y hechas para compartir.', waText: 'Hola, Amigos de Altura. Quiero conocer sus experiencias.'
  },
  en: {
    skip: 'Skip to content', navLabel: 'Main navigation', aboutNav: 'Our story', experiencesNav: 'Experiences', inclusionNav: 'Inclusion', planNav: 'Plan your adventure',
    heroEyebrow: 'Experience Guatemala together', heroTitle: 'Adventure<br>is <em>for everyone.</em>', heroCopy: 'We connect people and places so more travelers can discover the beauty of Guatemala with access, confidence, and joy.', heroCta: 'Find your experience', heroStory: 'Get to know our story <span aria-hidden="true">↓</span>', heroNote: 'Inclusive tourism<br><strong>made with heart</strong>', heroBottom: 'DISCOVER · CONNECT · ENJOY',
    introEyebrow: 'Hello, we are Amigos de Altura', introTitle: 'Some places are visited.<br><em>Others are felt.</em>', introCopy: 'We believe travel opens paths and brings hearts closer. We create experiences so more people can explore Guatemala in their own way, surrounded by nature, culture, and good company.', introLink: 'What inspires us <span aria-hidden="true">↗</span>',
    experienceEyebrow: 'Your next story starts here', experienceTitle: 'Guatemala, <em>at your pace.</em>', experienceLead: 'Moments to enjoy with all your senses, with everyone included.', cat1: '01 / NATURE', card1Title: 'Take a deep breath', card1Copy: 'Trails, beautiful views, and fresh air to reconnect with nature.', cat2: '02 / CULTURE', card2Title: 'Stories that bring us together', card2Copy: 'Flavors, traditions, and encounters that tell us who we are.', cat3: '03 / COMMUNITY', card3Title: 'Better together', card3Copy: 'Share a new adventure, meet people, and make memories.', availability: 'Every experience can adapt to the needs of the group. <a href="#contacto">Tell us what you have in mind ↗</a>', availabilityLink: 'Tell us what you have in mind ↗',
    stampTop: 'TRAVEL', stampBottom: 'IS FOR ALL', photoCaption: 'WE SHARE THE JOURNEY, OUR OWN WAY.', inclusionEyebrow: 'Travel is also about belonging', inclusionTitle: 'Inclusion<br>makes the journey <em>richer.</em>', inclusionCopy: 'The best adventure is one where everyone can take part and feel included. That is why we listen, prepare, and work to make every trip more welcoming and accessible.', value1: '<span>01</span> We listen before we plan.', value2: '<span>02</span> We adapt to each person.', value3: '<span>03</span> We celebrate what we share.', inclusionCta: 'Let us plan your trip',
    quote: 'When the journey is shared,<br>adventure <em>grows.</em>', contactEyebrow: 'Let us start dreaming', contactTitle: 'Your next adventure<br>is <em>waiting.</em>', contactCopy: 'Tell us what you would like to discover. We would love to help you find a way to make it happen.', whatsapp: 'Message us on WhatsApp', contactNote: 'No rush. We are here to listen.', brandLine: 'Travel brings us closer.<br><strong>Let us go together.</strong>', footerLine: 'Inclusive tourism in Guatemala<br><span>With care, from the highlands.</span>', backTop: 'Back to top ↑', menuOpen: 'Open menu', menuClose: 'Close menu', languageLabel: 'Choose language', logoAlt: 'Amigos de Altura logo', heroAlt: 'The Amigos de Altura group gathered with their flag in Guatemala', inclusionAlt: 'A mother and daughter share a hug by a lake', title: 'Amigos de Altura | Guatemala, together', description: 'Discover Guatemala with Amigos de Altura: accessible, inclusive tourism experiences made to be shared.', waText: 'Hello, Amigos de Altura. I would like to learn about your experiences.'
  },
  pt: {
    skip: 'Pular para o conteúdo', navLabel: 'Navegação principal', aboutNav: 'Nossa essência', experiencesNav: 'Experiências', inclusionNav: 'Inclusão', planNav: 'Planeje sua aventura',
    heroEyebrow: 'A Guatemala se vive em boa companhia', heroTitle: 'A aventura<br>é <em>para todos.</em>', heroCopy: 'Conectamos pessoas e destinos para descobrir a beleza da Guatemala com mais acessibilidade, confiança e alegria.', heroCta: 'Encontre sua experiência', heroStory: 'Conheça nossa história <span aria-hidden="true">↓</span>', heroNote: 'Turismo inclusivo<br><strong>feito com o coração</strong>', heroBottom: 'DESCUBRA · CONECTE · APROVEITE',
    introEyebrow: 'Prazer, somos Amigos de Altura', introTitle: 'Há lugares que visitamos.<br><em>E outros que sentimos.</em>', introCopy: 'Acreditamos que viajar abre caminhos e aproxima corações. Criamos experiências para que mais pessoas possam explorar a Guatemala do seu jeito, cercadas pela natureza, cultura e boa companhia.', introLink: 'O que nos inspira <span aria-hidden="true">↗</span>',
    experienceEyebrow: 'Sua próxima história começa aqui', experienceTitle: 'Guatemala, <em>no seu ritmo.</em>', experienceLead: 'Momentos para aproveitar com todos os sentidos, sem deixar ninguém de fora.', cat1: '01 / NATUREZA', card1Title: 'Respire fundo', card1Copy: 'Trilhas, paisagens e ar puro para se reconectar com a natureza.', cat2: '02 / CULTURA', card2Title: 'Histórias que nos unem', card2Copy: 'Sabores, tradições e encontros que contam quem somos.', cat3: '03 / COMUNIDADE', card3Title: 'Juntos é melhor', card3Copy: 'Compartilhe uma nova aventura, conheça pessoas e crie lembranças.', availability: 'Cada experiência pode ser adaptada às necessidades do grupo. <a href="#contacto">Conte para nós o que você tem em mente ↗</a>', availabilityLink: 'Conte para nós o que você tem em mente ↗',
    stampTop: 'VIAJAR', stampBottom: 'É PARA TODOS', photoCaption: 'COMPARTILHAMOS O CAMINHO, DO NOSSO JEITO.', inclusionEyebrow: 'Viajar também é pertencer', inclusionTitle: 'A inclusão<br>torna a viagem <em>mais especial.</em>', inclusionCopy: 'A melhor aventura é aquela em que todos podem participar e se sentir parte. Por isso, ouvimos, nos preparamos e buscamos tornar cada passeio mais acolhedor e acessível.', value1: '<span>01</span> Ouvimos antes de planejar.', value2: '<span>02</span> Nos adaptamos a cada pessoa.', value3: '<span>03</span> Celebramos o que compartilhamos.', inclusionCta: 'Vamos planejar sua viagem',
    quote: 'Quando o caminho é compartilhado,<br>a aventura <em>se multiplica.</em>', contactEyebrow: 'Vamos começar a sonhar', contactTitle: 'Sua próxima aventura<br>está <em>esperando.</em>', contactCopy: 'Conte para nós o que você gostaria de conhecer. Vamos adorar ajudar a encontrar um jeito de tornar isso realidade.', whatsapp: 'Fale conosco pelo WhatsApp', contactNote: 'Sem pressa. Estamos aqui para ouvir você.', brandLine: 'Viajar nos aproxima.<br><strong>Vamos juntos.</strong>', footerLine: 'Turismo inclusivo na Guatemala<br><span>Com carinho, das alturas.</span>', backTop: 'Voltar ao topo ↑', menuOpen: 'Abrir menu', menuClose: 'Fechar menu', languageLabel: 'Selecionar idioma', logoAlt: 'Logo dos Amigos de Altura', heroAlt: 'O grupo Amigos de Altura reunido com sua bandeira na Guatemala', inclusionAlt: 'Mãe e filha compartilham um abraço à beira de um lago', title: 'Amigos de Altura | Guatemala para compartilhar', description: 'Descubra a Guatemala com Amigos de Altura: experiências de turismo inclusivo, acessíveis e feitas para compartilhar.', waText: 'Olá, Amigos de Altura. Quero conhecer suas experiências.'
  }
};

const textTargets = [
  ['.skip-link','skip'],['.main-nav>a[href="#nosotros"]','aboutNav'],['.main-nav>a[href="#experiencias"]','experiencesNav'],['.main-nav>a[href="#inclusion"]','inclusionNav'],['.main-nav .nav-cta','planNav'],
  ['.hero-content>.eyebrow','heroEyebrow'],['.hero h1','heroTitle'],['.hero-copy','heroCopy'],['.hero-actions .button','heroCta'],['.hero-actions .text-link','heroStory'],['.hero-note span:nth-child(2)','heroNote'],['.hero-bottom span:first-child','heroBottom'],
  ['.intro .eyebrow','introEyebrow'],['.intro h2','introTitle'],['.intro-copy>p','introCopy'],['.intro-copy .text-link','introLink'],['.section-heading .eyebrow','experienceEyebrow'],['.section-heading h2','experienceTitle'],['.section-heading>p','experienceLead'],
  ['.card-lake .card-top span:first-child','cat1'],['.card-lake h3','card1Title'],['.card-lake .card-info p','card1Copy'],['.card-culture .card-top span:first-child','cat2'],['.card-culture h3','card2Title'],['.card-culture .card-info p','card2Copy'],['.card-community .card-top span:first-child','cat3'],['.card-community h3','card3Title'],['.card-community .card-info p','card3Copy'],['.availability','availability'],
  ['.art-stamp span:first-child','stampTop'],['.art-stamp span:last-child','stampBottom'],['.photo-caption','photoCaption'],['.inclusion-copy .eyebrow','inclusionEyebrow'],['.inclusion-copy h2','inclusionTitle'],['.inclusion-copy>p:not(.eyebrow)','inclusionCopy'],['.values-list li:nth-child(1)','value1'],['.values-list li:nth-child(2)','value2'],['.values-list li:nth-child(3)','value3'],['.inclusion-copy .button','inclusionCta'],['.quote-inner p','quote'],
  ['.contact .eyebrow','contactEyebrow'],['.contact h2','contactTitle'],['.contact-inner>div:first-child>p:last-child','contactCopy'],['.contact-actions .button','whatsapp'],['.contact-actions>span','contactNote'],['.footer-brand>span','brandLine'],['.footer-inner>p','footerLine'],['.back-top','backTop']
];

function setLanguage(language) {
  if (!translations[language]) language = 'es';
  const dictionary = translations[language];
  document.documentElement.lang = language;
  textTargets.forEach(([selector, key]) => {
    const element = document.querySelector(selector);
    if (element) element.innerHTML = dictionary[key];
  });
  navigation.setAttribute('aria-label', dictionary.navLabel);
  document.title = dictionary.title;
  document.querySelector('meta[name="description"]').setAttribute('content', dictionary.description);
  document.querySelector('.brand').setAttribute('aria-label', dictionary.logoAlt + (language === 'es' ? ', inicio' : language === 'en' ? ', home' : ', início'));
  document.querySelector('.brand img').alt = dictionary.logoAlt;
  document.querySelector('.hero-photo').setAttribute('aria-label', dictionary.heroAlt);
  document.querySelector('.art-photo').setAttribute('aria-label', dictionary.inclusionAlt);
  languageSelect.setAttribute('aria-label', dictionary.languageLabel);
  languageSelect.value = language;
  const isMenuOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-label', isMenuOpen ? dictionary.menuClose : dictionary.menuOpen);
  const message = encodeURIComponent(dictionary.waText);
  document.querySelector('.contact-actions .button').href = 'https://wa.me/50242267467?text=' + message;

}

menuButton.addEventListener('click', () => {
  const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isExpanded));
  menuButton.setAttribute('aria-label', isExpanded ? translations[document.documentElement.lang].menuOpen : translations[document.documentElement.lang].menuClose);
  navigation.classList.toggle('is-open', !isExpanded);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', translations[document.documentElement.lang].menuOpen);
    navigation.classList.remove('is-open');
  });
});

languageSelect.addEventListener('change', () => {
  const language = languageSelect.value;
  setLanguage(language);
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', translations[language].menuOpen);
  navigation.classList.remove('is-open');
});

document.querySelector('#year').textContent = new Date().getFullYear();
setLanguage('es');






