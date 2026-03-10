// variables de base
let currentIndex = 0; 
let skillClickCount = 0;
let typewriterTimeout = null;

const heroTitle = document.getElementById("ProfileTitle");
const heroDescription = document.getElementById("ProfileDescription");

// les profils dispo, j'en rajoute quand je veux
const profiles = [
    {
        name: "Louni Elyas",
        subtitle: "Data Analyst / Scientist",
        description: "Passionné de Data et d'IA, je maîtrise Python, statistiques et automatisation pour transformer des données en décisions concrètes.",
        media: "Images/Samourai Avatar.mp4",
        type: "video"
    },
    {
        name: "Mark Evans",
        subtitle: "Gardien de but de Raimon",
        description: "Mark Evans est le protagoniste de la série Inazuma Eleven.",
        media: "https://i.redd.it/w0g5mvkfdadc1.png",
        type: "image"
    },
    {
        name: "Axel Blaze",
        subtitle: "Avant centre de Raimon",
        description: "Axel Blaze est l'un des principaux personnages de la série Inazuma Eleven.",
        media: "https://static.wikia.nocookie.net/inazuma-eleven/images/e/eb/Axel_EP59.png/revision/latest?cb=20250122095710&path-prefix=fr",
        type: "image"
    }
];

// met à jour la hero section avec le bon profil
function updateProfile() {
    const profile = profiles[currentIndex];
    heroTitle.textContent = profile.name;
    heroDescription.textContent = profile.description;
    ecrire(profile.subtitle);

    // vidéo ou image selon le type
    const container = document.getElementById("ProfileImage");
    if (profile.type === "video") {
        container.innerHTML = `<video width="500" height="550" autoplay loop>
            <source src="${profile.media}" type="video/mp4">
        </video>`;
    } else {
        container.innerHTML = `<img src="${profile.media}" alt="${profile.name}" style="height:500px; width:500px; border-radius:50%; object-fit:cover;">`;
    }
}

// bouton suivant
const NextProfileBtn = document.getElementById("NextProfileBtn");
NextProfileBtn.addEventListener("click", function() {
    currentIndex = (currentIndex + 1) % profiles.length;
    updateProfile();
});

// bouton précédent
const PrevProfileBtn = document.getElementById("PrevProfileBtn");
PrevProfileBtn.addEventListener("click", function() {
    currentIndex = (currentIndex - 1 + profiles.length) % profiles.length;
    updateProfile();
});

// écrit le texte lettre par lettre
// si une animation tourne déjà on l'arrête avant d'en lancer une nouvelle
function ecrire(texte) {
    const typewriterEl = document.getElementById("typewriter");
    typewriterEl.textContent = "";
    let i = 0;

    if (typewriterTimeout) {
        clearTimeout(typewriterTimeout);
    }

    function loop() {
        if (i < texte.length) {
            typewriterEl.textContent += texte[i];
            i++;
            typewriterTimeout = setTimeout(loop, 80);
        }
    }
    loop();
}

// on lance au chargement
ecrire("Data Analyst / Scientist");

// gestion des badges
const SkillBadges = document.querySelectorAll(".bdg");
const selectedSkillBadge = document.getElementById("selectedSkill");
const skillCounter = document.getElementById("skillCounter");

SkillBadges.forEach(function(badges) {
    badges.addEventListener("click", function() {
        const isSelected = badges.classList.contains("selected");

        // on reset tout
        SkillBadges.forEach(function(badgeChoisis) {
            badgeChoisis.classList.remove("selected");
        });

        if (isSelected) {
            selectedSkillBadge.textContent = "Select a skill";
        } else {
            badges.classList.add("selected");
            selectedSkillBadge.textContent = badges.textContent;
            skillClickCount++;
            skillCounter.textContent = "Nombre de skills cliqués : " + skillClickCount;
        }
    });
});

// fade in — les éléments déjà visibles au chargement passent direct en visible
const faders = document.querySelectorAll('.fade-in');

faders.forEach(function(fader) {
    if (fader.getBoundingClientRect().top < window.innerHeight) {
        fader.classList.add('visible');
    }
});

// pour les autres on surveille quand ils arrivent à l'écran
const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        } else {
            entry.target.classList.remove('visible');
        }
    });
}, { threshold: 0.1 });

faders.forEach(function(fader) {
    observer.observe(fader);
});

// navbar — on met le bon lien en surbrillance selon où on est sur la page
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", function() {
    let current = "";

    sections.forEach(function(section) {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(function(link) {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

// dark/light mode — on mémorise le choix dans le localStorage
const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "light") {
    document.documentElement.classList.add("light");
    themeToggle.textContent = "🌙";
}

themeToggle.addEventListener("click", function() {
    document.documentElement.classList.toggle("light");

    if (document.documentElement.classList.contains("light")) {
        themeToggle.textContent = "🌙";
        localStorage.setItem("theme", "light");
    } else {
        themeToggle.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    }
});

// formulaire contact — validation basique avant d'ouvrir le mailto
const sendEmailBtn = document.getElementById("sendEmailBtn");

sendEmailBtn.addEventListener("click", function() {
    const subject = document.getElementById("subjectInput").value.trim();
    const message = document.getElementById("messageInput").value.trim();
    const subjectError = document.getElementById("subjectError");
    const messageError = document.getElementById("messageError");

    subjectError.textContent = "";
    messageError.textContent = "";

    let valid = true;

    if (subject === "") {
        subjectError.textContent = "Sujet obligatoire";
        valid = false;
    }
    if (message === "") {
        messageError.textContent = "Message obligatoire";
        valid = false;
    }

    if (valid) {
        window.location.href = `mailto:lounielyas709@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    }
});

