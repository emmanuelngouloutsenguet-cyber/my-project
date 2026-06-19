const translations = {
  fr: {
    logo: "Ambassade du Congo - Kenya",
    nav_home: "Accueil",
    nav_about: "À propos",
    nav_services: "Services",
    nav_news: "Actualités",
    nav_contact: "Contact",
    hero_label: "Ambassade du Congo au Kenya",
    hero_title: "Bienvenue à l’Ambassade du Congo au Kenya",
    hero_desc: "Notre mission est de servir la communauté congolaise, de soutenir les relations diplomatiques et de garantir assistance et sécurité.",
    btn: "Prendre Rendez-vous",
    about_title: "Ambassade & Mission",
    about_desc: "Une représentation officielle, engagée dans la diplomatie, l’assistance consulaire et la coopération internationale.",
    location_title: "Localisation",
    emergency_title: "Contact d’urgence",
    hours_title: "Horaires",
    map_title: "Notre localisation",
    map_desc: "Retrouvez-nous au cœur du quartier diplomatique de Nairobi, accessible aux visiteurs et résidents.",
    services_title: "Services consulaires",
    services_desc: "Services dédiés aux citoyens, aux voyageurs et aux partenaires institutionnels.",
    news_title: "Actualités",
    news_desc: "Suivez les initiatives et la coopération diplomatique entre le Congo et le Kenya.",
    contact_title: "Contact",
    contact_desc: "Envoyez-nous un message pour toute demande de rendez-vous ou assistance consulaire.",
    label_name: "Nom",
    label_email: "Email",
    label_message: "Message",
    send: "Envoyer",
    address_title: "Adresse",
    phone_title: "Téléphone",
    office_title: "Bureau",
    footer_note: "Site officiel de l'ambassade du Congo au Kenya."
  },
  en: {
    logo: "Congo Embassy - Kenya",
    nav_home: "Home",
    nav_about: "About",
    nav_services: "Services",
    nav_news: "News",
    nav_contact: "Contact",
    hero_label: "Congo Embassy in Kenya",
    hero_title: "Welcome to the Congo Embassy in Kenya",
    hero_desc: "Our mission is to serve the Congolese community, support diplomatic relations and provide assistance with integrity.",
    btn: "Book Appointment",
    about_title: "Embassy & Mission",
    about_desc: "An official representation committed to diplomacy, consular support and international cooperation.",
    location_title: "Location",
    emergency_title: "Emergency Contact",
    hours_title: "Opening Hours",
    map_title: "Our Location",
    map_desc: "Find us in the heart of Nairobi’s diplomatic district, easily accessible for visitors and residents.",
    services_title: "Consular Services",
    services_desc: "Services dedicated to citizens, travelers and institutional partners.",
    news_title: "News",
    news_desc: "Follow the latest diplomatic initiatives and cooperation between Congo and Kenya.",
    contact_title: "Contact",
    contact_desc: "Send us a message for appointment requests or consular assistance.",
    label_name: "Name",
    label_email: "Email",
    label_message: "Message",
    send: "Send",
    address_title: "Address",
    phone_title: "Phone",
    office_title: "Office",
    footer_note: "Official website of the Congo Embassy in Kenya."
  }
};

const languageButtons = {
  fr: document.getElementById('fr-btn'),
  en: document.getElementById('en-btn')
};

function changeLanguage(lang) {
  const translation = translations[lang];
  if (!translation) return;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translation[key]) {
      el.innerText = translation[key];
    }
  });

  Object.keys(languageButtons).forEach(key => {
    languageButtons[key].classList.toggle('active', key === lang);
  });
}

function initLanguage() {
  changeLanguage('fr');
  Object.entries(languageButtons).forEach(([lang, button]) => {
    button.addEventListener('click', () => changeLanguage(lang));
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const targetId = link.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

function preventFormSubmit() {
  const form = document.querySelector('.contact-form');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.reset();
    alert('Votre message a été envoyé.');
  });
}

window.addEventListener('DOMContentLoaded', () => {
  initLanguage();
  initSmoothScroll();
  preventFormSubmit();
});