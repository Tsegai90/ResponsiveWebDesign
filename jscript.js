
// CodeNest Academy: English / Tigrinya

const translations = {
    en: {
        home: "Home",
        about: "About",
        courses: "Courses",
        live: "Live Classes",
        projects: "Projects",
        getStarted: "Get Started",

        heroEyebrow: "YOUR FREE ONLINE CODING ACADEMY",
        heroTitle: "Start Your Coding",
        heroTitle2: "Journey Today.",
        heroDescription: "Learn HTML, CSS and JavaScript from zero. Build real projects, improve your skills and discover the world of web development.",
        heroButton1: "Explore Free Courses →",
        heroButton2: "Discover Our Academy"
    },

    ti: {
        home: "ቤት",
        about: "ብዛዕባና",
        courses: "ኮርሳት",
        live: "ቀጥታ ትምህርቲ",
        projects: "ፕሮጀክታት",
        getStarted: "ጀምር",

        heroEyebrow: "ብነጻ ኮዲንግ ኣካዳሚኻ",
        heroTitle: "ጉዕዞ ኮዲንግካ",
        heroTitle2: "ሎሚ ጀምር።",
        heroDescription: "HTML, CSS ከምኡውን JavaScript ካብ መሰረቱ ተማሃር። ናይ ሓቂ ፕሮጀክታት ስራሕ፣ ክእለትካ ኣመሓይሽ፣ ናብ ዓለም ዌብ ደቨሎፕመንት ተኣታቶ።",
        heroButton1: "ናጻ ኮርሳት ርአ →",
        heroButton2: "ኣካዳሚና ፍለጥ"
    }
};

const languageSwitcher =
    document.getElementById("languageSwitcher");

function changeLanguage(language) {
    if (!translations[language]) return;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (translations[language][key]) {
            element.textContent = translations[language][key];
        }
    });

    localStorage.setItem("codenest-language", language);
}

// Language selector
if (languageSwitcher) {
    const savedLanguage =
        localStorage.getItem("codenest-language") || "en";

    languageSwitcher.value = savedLanguage;
    changeLanguage(savedLanguage);

    languageSwitcher.addEventListener("change", function () {
        changeLanguage(this.value);
    });
}

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// Automatic copyright year
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}
