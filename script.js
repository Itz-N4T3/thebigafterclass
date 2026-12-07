document.addEventListener("keydown", (event) => {
    if (event.key === "0") {
        window.location.assign("https://www.google.com/");
    }
});

const themeToggle = document.querySelector(".theme-toggle");

if (themeToggle) {
    const applyTheme = (theme) => {
        const isLight = theme === "light";
        document.documentElement.dataset.theme = isLight ? "light" : "dark";
        themeToggle.textContent = isLight ? "☾" : "☼";
        const themeLanguage = document.documentElement.dataset.language || "en";
        const themeLabels = {
            en: { light: "Switch to light mode", dark: "Switch to dark mode" },
            es: { light: "Cambiar al modo claro", dark: "Cambiar al modo oscuro" },
            ru: { light: "Переключить на светлый режим", dark: "Переключить на темный режим" }
        };
        const label = isLight ? themeLabels[themeLanguage].dark : themeLabels[themeLanguage].light;
        themeToggle.setAttribute("aria-label", label);
        themeToggle.title = label;
        themeToggle.setAttribute("aria-pressed", String(isLight));
    };

    applyTheme(document.documentElement.dataset.theme);

    themeToggle.addEventListener("click", () => {
        const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
        applyTheme(nextTheme);
        localStorage.setItem("afterclass-theme", nextTheme);
    });
}

const languageSelectId = "language-select";
const translations = {
    es: {
        "Search": "Buscar",
        "Search resources...": "Buscar recursos...",
        "Search resources": "Buscar recursos",
        "Home": "Inicio",
        "About": "Acerca de",
        "About - AfterClass": "Acerca de - AfterClass",
        "Suggestions": "Sugerencias",
        "Educational Resources": "Recursos educativos",
        "Want to suggest more games?": "¿Quieres sugerir más juegos?",
        "Submit a suggestion": "Enviar una sugerencia",
        "About AfterClass": "Acerca de AfterClass",
        "Welcome to AfterClass! We are dedicated to providing a centralized platform for all the educational resources you need.": "¡Bienvenido a AfterClass! Estamos dedicados a ofrecer una plataforma centralizada para todos los recursos educativos que necesitas.",
        "Press 0 to use the panic key and open Google.": "Pulsa 0 para usar la tecla de pánico y abrir Google.",
        "Contributors:": "Colaboradores:",
        "Enter fullscreen": "Entrar en pantalla completa",
        "Exit fullscreen": "Salir de pantalla completa",
        "Fullscreen is not available in this browser.": "La pantalla completa no está disponible en este navegador.",
        "Footer": "Pie de página",
        "© 2026 AfterClass. All rights reserved. Made with hate for student monitoring in California": "© 2026 AfterClass. Todos los derechos reservados. Hecho con rechazo hacia la supervisión estudiantil en California",
        "Press 0 to open Google.": "Pulsa 0 para abrir Google.",
        "No resources found for": "No se encontraron recursos para",
        "resource found": "recurso encontrado",
        "resources found": "recursos encontrados",
        "AD-FREE youtube": "YouTube sin anuncios",
        "This resource is hosted by an external source and may display ads. We can’t control the ads shown in its embed.": "Este recurso está alojado en un sitio externo y puede mostrar anuncios. No podemos controlar los anuncios que aparecen en el contenido integrado."
    },
    ru: {
        "Search": "Поиск",
        "Search resources...": "Поиск ресурсов...",
        "Search resources": "Поиск ресурсов",
        "Home": "Главная",
        "About": "О сайте",
        "About - AfterClass": "О сайте - AfterClass",
        "Suggestions": "Предложения",
        "Educational Resources": "Образовательные ресурсы",
        "Want to suggest more games?": "Хотите предложить больше игр?",
        "Submit a suggestion": "Отправить предложение",
        "About AfterClass": "Об AfterClass",
        "Welcome to AfterClass! We are dedicated to providing a centralized platform for all the educational resources you need.": "Добро пожаловать в AfterClass! Мы предоставляем централизованную платформу для всех необходимых вам образовательных ресурсов.",
        "Press 0 to use the panic key and open Google.": "Нажмите 0, чтобы открыть Google с помощью тревожной клавиши.",
        "Contributors:": "Участники:",
        "Enter fullscreen": "Полноэкранный режим",
        "Exit fullscreen": "Выйти из полноэкранного режима",
        "Fullscreen is not available in this browser.": "Полноэкранный режим недоступен в этом браузере.",
        "Footer": "Нижний колонтитул",
        "© 2026 AfterClass. All rights reserved. Made with hate for student monitoring in California": "© 2026 AfterClass. Все права защищены. Создано с неприязнью к контролю студентов в Калифорнии",
        "Press 0 to open Google.": "Нажмите 0, чтобы открыть Google.",
        "No resources found for": "Не найдено ресурсов для",
        "resource found": "ресурс найден",
        "resources found": "ресурсов найдено",
        "AD-FREE youtube": "YouTube без рекламы",
        "This resource is hosted by an external source and may display ads. We can’t control the ads shown in its embed.": "Этот ресурс размещён на стороннем сайте и может показывать рекламу. Мы не можем контролировать рекламу во встроенном окне."
    }
};

const header = document.querySelector("header");
let languageSelect = document.getElementById(languageSelectId);

if (header && !languageSelect) {
    languageSelect = document.createElement("select");
    languageSelect.id = languageSelectId;
    languageSelect.className = "language-select";
    languageSelect.setAttribute("aria-label", "Language");
    languageSelect.innerHTML = `
        <option value="en">English</option>
        <option value="es">Español</option>
        <option value="ru">Русский</option>
    `;
    header.insertBefore(languageSelect, themeToggle);
}

const originalText = new WeakMap();
const originalPageTitle = document.title;

const applyTranslations = (language) => {
    document.documentElement.lang = language;
    document.documentElement.dataset.language = language;
    document.title = language === "en"
        ? originalPageTitle
        : (translations[language]?.[originalPageTitle] || originalPageTitle);

    const translateElement = (element) => {
        if (!originalText.has(element)) {
            originalText.set(element, element.textContent);
        }
        const original = originalText.get(element);
        element.textContent = language === "en" ? original : (translations[language]?.[original] || original);
    };

    document.querySelectorAll("h1, h2, p, a, input").forEach((element) => {
        if (element.matches("input")) {
            if (!originalText.has(element)) {
                originalText.set(element, element.placeholder);
            }
            const original = originalText.get(element);
            element.placeholder = language === "en" ? original : (translations[language]?.[original] || original);
            element.setAttribute("aria-label", language === "en"
                ? "Search resources"
                : translations[language]?.["Search resources"] || "Search resources");
        } else if (element.matches("h1") && element.querySelector("a")) {
            return;
        } else if (!element.matches("p") || (!element.querySelector("a") && !element.querySelector("br"))) {
            translateElement(element);
        }
    });

    const pageFullscreenButton = document.getElementById("fullscreen-button");
    if (pageFullscreenButton) {
        translateElement(pageFullscreenButton);
    }

    document.querySelectorAll(".site-search button").forEach((button) => {
        translateElement(button);
    });

    const invidiousImage = document.querySelector('.resource-card img[src="invidious.png"]');
    if (invidiousImage) {
        const cardButton = invidiousImage.closest("button");
        const cardTitle = cardButton?.querySelector(".game-title");
        const translatedSuffix = translations[language]?.["AD-FREE youtube"] || "AD-FREE youtube";

        [invidiousImage, cardButton, cardTitle].forEach((element) => {
            if (!element) return;
            const attribute = element === invidiousImage
                ? "alt"
                : element === cardButton
                    ? "aria-label"
                    : null;
            const original = attribute
                ? element.getAttribute(attribute)
                : element.textContent;
            if (!originalText.has(element)) {
                originalText.set(element, original);
            }
            const source = originalText.get(element);
            const translated = language === "en"
                ? source
                : source.replace("AD-FREE youtube", translatedSuffix);
            if (attribute) {
                element.setAttribute(attribute, translated);
            } else {
                element.textContent = translated;
            }
        });
    }

    document.querySelectorAll("footer p").forEach((paragraph) => {
        const br = paragraph.querySelector("br");
        if (br) {
            const parts = paragraph.childNodes;
            parts.forEach((node) => {
                if (node.nodeType === Node.TEXT_NODE) {
                    if (!originalText.has(node)) {
                        originalText.set(node, node.textContent);
                    }
                    const original = originalText.get(node);
                    node.textContent = language === "en"
                        ? original
                        : (translations[language]?.[original.trim()] || original);
                }
            });
        }
    });

    document.querySelectorAll(".suggestion-note").forEach((paragraph) => {
        paragraph.childNodes.forEach((node) => {
            if (node.nodeType === Node.TEXT_NODE) {
                if (!originalText.has(node)) {
                    originalText.set(node, node.textContent);
                }
                const original = originalText.get(node);
                node.textContent = language === "en"
                    ? original
                    : (translations[language]?.[original.trim()] || original);
            }
        });
    });

    if (languageSelect) {
        languageSelect.value = language;
        languageSelect.setAttribute("aria-label", language === "es"
            ? "Idioma"
            : language === "ru"
                ? "Язык"
                : "Language");
    }

    if (themeToggle) {
        const isLight = document.documentElement.dataset.theme === "light";
        const label = language === "es"
            ? (isLight ? "Cambiar al modo oscuro" : "Cambiar al modo claro")
            : language === "ru"
                ? (isLight ? "Переключить на темный режим" : "Переключить на светлый режим")
                : (isLight ? "Switch to dark mode" : "Switch to light mode");
        themeToggle.setAttribute("aria-label", label);
        themeToggle.title = label;
        themeToggle.setAttribute("aria-pressed", String(isLight));
    }
};

const savedLanguage = localStorage.getItem("afterclass-language");
const initialLanguage = ["en", "es", "ru"].includes(savedLanguage) ? savedLanguage : "en";

if (languageSelect) {
    languageSelect.value = initialLanguage;
    languageSelect.addEventListener("change", () => {
        localStorage.setItem("afterclass-language", languageSelect.value);
        applyTranslations(languageSelect.value);
    });
    applyTranslations(initialLanguage);
}

const sharedFullscreenButton = document.getElementById("fullscreen-button");
const sharedFullscreenStatus = document.getElementById("fullscreen-status");

if (sharedFullscreenButton || sharedFullscreenStatus) {
    const translateDynamicText = (element) => {
        if (!element) return;
        const language = document.documentElement.dataset.language || "en";
        if (language === "en") return;
        const translation = translations[language]?.[element.textContent];
        if (translation) element.textContent = translation;
    };

    const dynamicObserver = new MutationObserver(() => {
        translateDynamicText(sharedFullscreenButton);
        translateDynamicText(sharedFullscreenStatus);
    });

    if (sharedFullscreenButton) dynamicObserver.observe(sharedFullscreenButton, { childList: true, characterData: true, subtree: true });
    if (sharedFullscreenStatus) dynamicObserver.observe(sharedFullscreenStatus, { childList: true, characterData: true, subtree: true });
}

const searchInput = document.querySelector(".site-search input");
const resourceCards = document.querySelectorAll(".resource-card");
const searchResults = document.querySelector(".search-results");

if (searchInput && resourceCards.length > 0 && searchResults) {
    const searchParams = new URLSearchParams(window.location.search);
    const initialQuery = searchParams.get("search") || "";
    searchInput.value = initialQuery;

    const filterResources = () => {
        const query = searchInput.value.trim().toLocaleLowerCase();
        let visibleCount = 0;

        resourceCards.forEach((card) => {
            const title = card.querySelector("img")?.alt.toLocaleLowerCase() || "";
            const isMatch = title.includes(query);
            card.hidden = !isMatch;
            visibleCount += isMatch ? 1 : 0;
        });

        searchResults.hidden = query.length === 0;
        const language = document.documentElement.dataset.language || "en";
        if (query.length === 0) {
            searchResults.textContent = "";
        } else if (visibleCount === 0) {
            const prefix = translations[language]?.["No resources found for"] || "No resources found for";
            searchResults.textContent = `${prefix} "${searchInput.value.trim()}".`;
        } else {
            const label = visibleCount === 1
                ? (translations[language]?.["resource found"] || "resource found")
                : (translations[language]?.["resources found"] || "resources found");
            searchResults.textContent = `${visibleCount} ${label}.`;
        }
    };

    searchInput.addEventListener("input", filterResources);
    filterResources();
}
