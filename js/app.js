
const languageButton = document.querySelector("#languageButton");
const languageMenu = document.querySelector("#languageMenu");
const selectedLanguage = document.querySelector("#selectedLanguage");

const languageOptions = document.querySelectorAll("[data-set-language]");

const translatableElements = document.querySelectorAll("[data-en][data-bn]");

function closeLanguageMenu() {
    languageMenu.hidden = true;
    languageButton.setAttribute("aria-expanded", "false");
}

function setLanguage(language) {
    const selected = language === "bn" ? "bn" : "en";

    translatableElements.forEach((element) => {
        element.textContent = element.dataset[selected];
    });

    document.documentElement.lang = selected;

    selectedLanguage.textContent = selected === "bn" ? "বাংলা" : "English";

    document.title = selected === "bn"
        ? "FixIt | স্থানীয় সেবা বুকিং"
        : "FixIt | Local Service Booking";

    localStorage.setItem("fixit-language", selected);

    closeLanguageMenu();
}

languageButton.addEventListener("click", () => {
    const isOpen = languageButton.getAttribute("aria-expanded") === "true";

    languageMenu.hidden = isOpen;

    languageButton.setAttribute("aria-expanded", String(!isOpen));
});

languageOptions.forEach((option) => {
    option.addEventListener("click", () => {
        setLanguage(option.dataset.setLanguage);
    });
});

document.addEventListener("click", (event) => {
    if (!event.target.closest(".language-selector")) {
        closeLanguageMenu();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeLanguageMenu();
    }
});

const savedLanguage = localStorage.getItem("fixit-language");

setLanguage(savedLanguage === "bn" ? "bn" : "en");
