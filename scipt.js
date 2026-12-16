
/* =========================================================
   AERON CLIMATIZAÇÃO
   Main JavaScript
   Version: 1.0
   ========================================================= */


/* =========================================================
   01. ELEMENTOS DO DOCUMENTO
   ========================================================= */

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

const navigationLinks = document.querySelectorAll(".nav-link");
const currentYear = document.getElementById("current-year");


/* =========================================================
   02. MENU MOBILE
   ========================================================= */

function openMenu() {
    if (!menuToggle || !navigation) return;

    navigation.classList.add("active");
    menuToggle.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Fechar menu");

    document.body.classList.add("menu-open");
}


function closeMenu() {
    if (!menuToggle || !navigation) return;

    navigation.classList.remove("active");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");

    document.body.classList.remove("menu-open");
}


function toggleMenu() {
    if (!navigation) return;

    const isOpen = navigation.classList.contains("active");

    if (isOpen) {
        closeMenu();
    } else {
        openMenu();
    }
}


function initializeMobileMenu() {
    if (!menuToggle || !navigation) {
        return;
    }

    menuToggle.addEventListener("click", toggleMenu);

    // Fecha o menu após selecionar uma seção.

    navigationLinks.forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    // Fecha o menu ao clicar fora dele.

    document.addEventListener("click", event => {
        const clickedInsideMenu = navigation.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {
            closeMenu();
        }
    });

    // Fecha o menu ao pressionar ESC.

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
            menuToggle.focus();
        }
    });

    // Garante que o menu não fique aberto ao voltar ao desktop.

    window.addEventListener("resize", () => {
        if (window.innerWidth > 850) {
            closeMenu();
        }
    });
}


/* =========================================================
   03. ANO AUTOMÁTICO DO RODAPÉ
   ========================================================= */

function initializeFooterYear() {
    if (!currentYear) {
        return;
    }

    currentYear.textContent = new Date().getFullYear();
}


/* =========================================================
   04. FORMULÁRIO DE ORÇAMENTO
   ========================================================= */

function initializeQuoteForm() {
    const quoteForm = document.getElementById("quote-form");

    if (!quoteForm) {
        return;
    }

    const serviceField = quoteForm.querySelector("#quote-service");
    const requestedService = new URLSearchParams(window.location.search)
        .get("servico");

    if (
        serviceField &&
        requestedService &&
        Array.from(serviceField.options).some(
            option => option.value === requestedService
        )
    ) {
        serviceField.value = requestedService;
    }

    quoteForm.addEventListener("submit", event => {
        event.preventDefault();

        const formData = new FormData(quoteForm);
        const name = String(formData.get("name") || "").trim();
        const phone = String(formData.get("phone") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const service = serviceField.options[
            serviceField.selectedIndex
        ].textContent.trim();
        const details = String(formData.get("details") || "").trim();
        const channel = String(formData.get("channel") || "");
        const message = [
            "Olá! Gostaria de solicitar um orçamento para climatização.",
            "",
            `Nome: ${name}`,
            `Telefone: ${phone || "Não informado"}`,
            `E-mail: ${email || "Não informado"}`,
            `Serviço: ${service}`,
            `Detalhes: ${details}`
        ].join("\n");
        const feedback = document.getElementById("quote-feedback");

        if (channel === "whatsapp") {
            const whatsappNumber = quoteForm.dataset.whatsappNumber;

            if (!whatsappNumber || !/^\d+$/.test(whatsappNumber)) {
                feedback.textContent =
                    "O WhatsApp de contato não está configurado.";
                return;
            }

            feedback.textContent =
                "Abrindo o WhatsApp com sua solicitação preenchida.";
            window.open(
                `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
                "_blank",
                "noopener,noreferrer"
            );
            return;
        }

        if (channel === "email") {
            const contactEmail = quoteForm.dataset.contactEmail;

            if (!contactEmail) {
                feedback.textContent =
                    "O e-mail de contato não está configurado.";
                return;
            }

            const subject = encodeURIComponent(
                "Solicitação de orçamento - AERON Climatização"
            );
            const body = encodeURIComponent(message);

            feedback.textContent =
                "Abrindo seu aplicativo de e-mail com a solicitação preenchida.";
            window.location.href =
                `mailto:${contactEmail}?subject=${subject}&body=${body}`;
            return;
        }

        feedback.textContent = "Selecione um canal para enviar a solicitação.";
    });
}


/* =========================================================
   05. NAVEGAÇÃO ATIVA
   ========================================================= */

function initializeActiveNavigation() {
    const sections = document.querySelectorAll(
        "main section[id]"
    );

    if (!sections.length || !navigationLinks.length) {
        return;
    }

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) {
                return;
            }

            const sectionId = entry.target.id;

            navigationLinks.forEach(link => {

                const isCurrentSection =
                    link.getAttribute("href") === `#${sectionId}`;

                link.classList.toggle(
                    "active",
                    isCurrentSection
                );

            });

        });

    }, {
        root: null,
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0
    });

    sections.forEach(section => {
        observer.observe(section);
    });
}


/* =========================================================
   06. INICIALIZAÇÃO GERAL
   ========================================================= */

function initializeAeronWebsite() {

    initializeMobileMenu();

    initializeFooterYear();

    initializeQuoteForm();

    initializeActiveNavigation();

    console.log("AERON Website inicializado com sucesso.");
}


// Aguarda o HTML estar completamente carregado.

document.addEventListener(
    "DOMContentLoaded",
    initializeAeronWebsite
);
