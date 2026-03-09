console.log("Hello");

const ButtonTest = document.getElementById("helloBtn");
const MessageTest = document.getElementById("message");
const counterText = document.getElementById("compteur")
let count = 0;
const profileChangerButton = document.getElementById("ChangeProfileBtn");
const heroTitle = document.getElementById("ProfileTitle");
const heroDescription = document.getElementById("ProfileDescription");
const heroVideo = document.querySelector("#ProfileImage video");
const heroVideoSource = document.querySelector("#ProfileImage source");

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
        description: "Mark Evans (円堂えんどう 守まもる, Endō Mamoru) est le personnage et le protagoniste de la série Inazuma Eleven, ainsi que du jeu et du manga éponymes. Il est le gardien de but, libéro et le capitaine de l'équipe du collège Raimon, et plus tard, celui de l'équipe Inazuma Japon, représentant le Japon au tournoi Football Frontier International.",
        media: "https://i.redd.it/w0g5mvkfdadc1.png",
        type: "image"
    },
    {
        name: "Axel Blaze",
        subtitle: "Avant centre de Raimon",
        description: "Axel Blaze (豪炎寺ごうえんじ 修也しゅうや, Gōenji Shūya) est l'un des principaux personnages de la série Inazuma Eleven. Il fut d'abord capitaine de l'équipe de Kirkwood, puis rejoignit Raimon après le match les opposant à la Royal Academy. C'est l'attaquant vedette de l'équipe durant la saison 1. Il sera absent durant une bonne partie de la saison 2 et reviendra avant la deuxième mi-temps contre le Nouvel Epsilon. Dans la saison 3, il fut sélectionné pour intégrer Inazuma Japon, aux côtés de ses meilleurs amis.",
        media: "https://static.wikia.nocookie.net/inazuma-eleven/images/e/eb/Axel_EP59.png/revision/latest?cb=20250122095710&path-prefix=fr",
        type: "image"
    },

];

let currentIndex = 0;

profileChangerButton.addEventListener("click", function() {
    currentIndex = (currentIndex + 1) % profiles.length;
    const profile = profiles[currentIndex];

    heroTitle.textContent = profile.name;
    heroDescription.textContent = profile.description;
    document.getElementById("typewriter").textContent = profile.subtitle;

    const container = document.getElementById("ProfileImage");

    if (profile.type === "video") {
        container.innerHTML = `<video width="500" height="550" autoplay loop>
            <source src="${profile.media}" type="video/mp4">
        </video>`;
    } else {
        container.innerHTML = `<img src="${profile.media}" alt="${profile.name}">`;
    }
    ecrire(profile.subtitle);
});

//Skills selection
const SkillBadges = document.querySelectorAll(".bdg");
const selectedSkillBadge = document.getElementById("selectedSkill")
SkillBadges.forEach(function (badges) {
    badges.addEventListener("click", function() {
        const isSelected = badges.classList.contains("selected")
        SkillBadges.forEach(function (badgeChoisis) {
            badgeChoisis.classList.remove("selected");
        });
        if (isSelected) {
            selectedSkillBadge.textContent = "Select a skill"
        } else {
                badges.classList.add("selected")
                 selectedSkillBadge.textContent = badges.textContent

            }
        
        
    });
});

const faders = document.querySelectorAll('.fade-in')
const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible')
        }
    });
}, {threshold: 0.1})    
faders.forEach(function(fader) {
    observer.observe(fader)
})

faders.forEach(function(fader) {
    if (fader.getBoundingClientRect().top < window.innerHeight) {
        fader.classList.add('visible');
    }
});

const texte = "Data Analyst / Scientist";
const typewriterEl = document.getElementById("typewriter");
let i = 0;
 
let typewriterTimeout = null; 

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
            typewriterTimeout = setTimeout(loop, 80); // ← typewriterTimeout ici !
        }
    }
    loop();
}

ecrire("Data Analyst / Scientist");

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", function() {
    let current = ""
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

