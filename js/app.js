const languageButton = document.querySelector("#languageButton");
const languageMenu = document.querySelector("#languageMenu");
const languageOptions = document.querySelectorAll("[data-set-language]");
const translatableElements = document.querySelectorAll("[data-en][data-bn]");
const placeholderElements = document.querySelectorAll("[data-placeholder-en][data-placeholder-bn]");
const altElements = document.querySelectorAll("[data-alt-en][data-alt-bn]");
const serviceSearch = document.querySelector("#serviceSearch");
const serviceCards = document.querySelectorAll("[data-service-card]");
const noResults = document.querySelector("#noServicesFound");
const clearFilter = document.querySelector("#clearCategoryFilter");

function closeLanguageMenu() {
    if (!languageButton || !languageMenu) {
        return;
    }

    languageMenu.hidden = true;
    languageButton.setAttribute("aria-expanded", "false");
}

function filterServices() {
    if (!serviceCards.length) {
        return;
    }

    const query = serviceSearch ? serviceSearch.value.trim().toLowerCase() : "";
    const category = new URLSearchParams(window.location.search).get("category");
    let visibleCount = 0;

    serviceCards.forEach((card) => {
        const searchText = [
            card.dataset.searchEn || "",
            card.dataset.searchBn || "",
            card.dataset.category || ""
        ].join(" ").toLowerCase();

        const matchesSearch = searchText.includes(query);
        const matchesCategory = !category || card.dataset.category === category;
        const isVisible = matchesSearch && matchesCategory;

        card.hidden = !isVisible;

        if (isVisible) {
            visibleCount += 1;
        }
    });

    if (noResults) {
        noResults.hidden = visibleCount > 0;
    }

    if (clearFilter) {
        clearFilter.hidden = !category;
    }
}

function setLanguage(language) {
    const selected = language === "bn" ? "bn" : "en";

    translatableElements.forEach((element) => {
        element.textContent = element.dataset[selected];
    });

    placeholderElements.forEach((element) => {
        element.placeholder = element.getAttribute(`data-placeholder-${selected}`);
    });

    altElements.forEach((element) => {
        element.alt = element.getAttribute(`data-alt-${selected}`);
    });

    document.documentElement.lang = selected;

    localStorage.setItem("fixit-language", selected);

    closeLanguageMenu();
    filterServices();
}

if (languageButton && languageMenu) {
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
}

if (serviceSearch) {
    serviceSearch.addEventListener("input", filterServices);
}

const savedLanguage = localStorage.getItem("fixit-language");
setLanguage(savedLanguage === "bn" ? "bn" : "en");
filterServices();
