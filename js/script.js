const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");
const translateBtn = document.getElementById("translateBtn");

const openProductModalBtn = document.getElementById("openProductModal");
const productModal = document.getElementById("productModal");
const closeModalBtn = document.getElementById("closeModal");
const modalBackdrop = document.getElementById("modalBackdrop");

const i18n = {
	en: {
		htmlLang: "en",
		title: "Global Ceiling | Premium Home Care",
		description:
			"Global Ceiling provides interior and exterior painting, pressure washing, and home fixture installation with trusted professional service.",
		translateButtonLabel: "ES",
		translateAria: "Translate page to Spanish",
		menu: "Menu",
		nav: ["Services", "Product", "About", "Contact"],
		brandKicker: "Trusted Home Care",
		heroEyebrow: "Polish. Protect. Elevate.",
		heroTitle:
			"Professional painting and exterior care that makes your home stand out.",
		heroCopy:
			"From flawless interior finishes to high-pressure exterior washing and precision wall installations, Global Ceiling brings dependable craftsmanship to every corner of your home.",
		whatsAppPrimary: "WhatsApp",
		textNow: "Text Now",
		heroMetrics: [
			"<strong>10+</strong> Years of service",
			"<strong>5-star</strong> Client experience",
			"<strong>Fast</strong> On-site estimates",
		],
		heroCardTitle: "Everything your home needs",
		heroCardCopy: "One team for paint, wash, details, and finishing touches.",
		heroCardList: [
			"Interior and exterior painting",
			"Pressure washer deep cleaning",
			"Picture and mirror mounting",
			"Detail-focused home finishing",
		],
		servicesEyebrow: "Core Services",
		servicesTitle: "Complete home beautification, inside and out.",
		serviceTitles: [
			"Interior Painting",
			"Exterior Painting",
			"Pressure Washing",
			"Home Fixture Setup",
		],
		serviceCopy: [
			"Clean prep, smooth finishes, and premium color application to transform your living spaces.",
			"Weather-ready coatings and sharp curb appeal with long-lasting protection for your home.",
			"High-pressure machine cleaning for walls, driveways, and exteriors that need a fresh reset.",
			"Secure installation of frames, mirrors, shelves, and details that complete your home design.",
		],
		productEyebrow: "Featured Product",
		productTitle: "One pro-grade product, chosen by our team.",
		productSubTitle: "Protective exterior finish for painted surfaces",
		productCopy:
			"Ideal for facades, trims, and high-exposure walls. Designed to help preserve color and resist weather wear.",
		viewDetails: "View Details",
		aboutEyebrow: "Why Global Ceiling",
		aboutTitle: "Reliable, transparent, and quality-driven.",
		aboutCopy:
			"Global Ceiling is built on trust, punctuality, and results that homeowners are proud to show. Every project starts with clear communication and ends with a polished finish that feels premium and authentic.",
		contactEyebrow: "Start Today",
		contactTitle: "Book your estimate in minutes.",
		chatWhatsapp: "Chat on WhatsApp",
		callLabel: "Call +1 (787) 999-9999",
		footer: "Global Ceiling - Professional Painting and Home Care",
		modalCloseAria: "Close product details",
		modalPill: "Single Product",
		modalDescription:
			"High-durability exterior seal designed to extend paint life and improve resistance to moisture, heat, and sun exposure.",
		modalCall: "Call",
		links: {
			heroWhatsapp:
				"https://wa.me/17879999999?text=Hi%20Global%20Ceiling%2C%20I%20want%20a%20quote",
			heroSms:
				"sms:+17879999999?body=Hi%20Global%20Ceiling%2C%20I%20want%20a%20quote",
			contactWhatsapp:
				"https://wa.me/17879999999?text=Hi%20Global%20Ceiling%2C%20I%20need%20service%20for%20my%20home",
			modalWhatsapp:
				"https://wa.me/17879999999?text=Hi%20Global%20Ceiling%2C%20I%20want%20to%20buy%20Global%20Shield%20Exterior%20Seal",
			modalAth:
				"https://wa.me/17879999999?text=Hi%20Global%20Ceiling%2C%20I%20want%20to%20pay%20for%20Global%20Shield%20via%20ATH%20Movil",
		},
	},
	es: {
		htmlLang: "es",
		title: "Global Ceiling | Cuidado Premium del Hogar",
		description:
			"Global Ceiling ofrece pintura interior y exterior, lavado a presion e instalacion de accesorios del hogar con servicio profesional y confiable.",
		translateButtonLabel: "EN",
		translateAria: "Translate page to English",
		menu: "Menu",
		nav: ["Servicios", "Producto", "Nosotros", "Contacto"],
		brandKicker: "Cuidado del Hogar",
		heroEyebrow: "Embellece. Protege. Eleva.",
		heroTitle:
			"Pintura profesional y cuidado exterior para que tu hogar se vea espectacular.",
		heroCopy:
			"Desde acabados interiores impecables hasta lavado exterior con maquina de presion e instalaciones precisas, Global Ceiling lleva calidad y confianza a cada espacio de tu casa.",
		whatsAppPrimary: "WhatsApp",
		textNow: "Escribir Ahora",
		heroMetrics: [
			"<strong>10+</strong> Anos de servicio",
			"<strong>5 estrellas</strong> Experiencia del cliente",
			"<strong>Rapido</strong> Estimados en sitio",
		],
		heroCardTitle: "Todo lo que tu hogar necesita",
		heroCardCopy:
			"Un solo equipo para pintura, lavado, detalles y acabados finales.",
		heroCardList: [
			"Pintura interior y exterior",
			"Lavado profundo con maquina de presion",
			"Montaje de cuadros y espejos",
			"Acabados detallistas para el hogar",
		],
		servicesEyebrow: "Servicios Principales",
		servicesTitle: "Embellecimiento completo del hogar, por dentro y por fuera.",
		serviceTitles: [
			"Pintura Interior",
			"Pintura Exterior",
			"Lavado a Presion",
			"Instalacion de Accesorios",
		],
		serviceCopy: [
			"Preparacion limpia, acabados uniformes y aplicacion premium de color para transformar tus espacios.",
			"Recubrimientos resistentes al clima y una imagen exterior elegante con proteccion duradera.",
			"Limpieza de alto impacto para paredes, entrada y exteriores que necesitan renovarse.",
			"Instalacion segura de cuadros, espejos, repisas y detalles que completan tu diseno.",
		],
		productEyebrow: "Producto Destacado",
		productTitle: "Un solo producto profesional, elegido por nuestro equipo.",
		productSubTitle: "Acabado protector exterior para superficies pintadas",
		productCopy:
			"Ideal para fachadas, molduras y paredes expuestas. Ayuda a preservar el color y resistir el desgaste del clima.",
		viewDetails: "Ver Detalles",
		aboutEyebrow: "Por que Global Ceiling",
		aboutTitle: "Confiable, transparente y enfocado en calidad.",
		aboutCopy:
			"Global Ceiling se basa en confianza, puntualidad y resultados que dan orgullo. Cada proyecto inicia con comunicacion clara y termina con un acabado premium y autentico.",
		contactEyebrow: "Comienza Hoy",
		contactTitle: "Agenda tu estimado en minutos.",
		chatWhatsapp: "Escribir por WhatsApp",
		callLabel: "Llamar +1 (787) 999-9999",
		footer: "Global Ceiling - Pintura Profesional y Cuidado del Hogar",
		modalCloseAria: "Cerrar detalles del producto",
		modalPill: "Producto Unico",
		modalDescription:
			"Sellador exterior de alta durabilidad para extender la vida de la pintura y mejorar la resistencia a humedad, calor y sol.",
		modalCall: "Llamar",
		links: {
			heroWhatsapp:
				"https://wa.me/17879999999?text=Hola%20Global%20Ceiling%2C%20quiero%20una%20cotizacion",
			heroSms:
				"sms:+17879999999?body=Hola%20Global%20Ceiling%2C%20quiero%20una%20cotizacion",
			contactWhatsapp:
				"https://wa.me/17879999999?text=Hola%20Global%20Ceiling%2C%20necesito%20servicio%20para%20mi%20casa",
			modalWhatsapp:
				"https://wa.me/17879999999?text=Hola%20Global%20Ceiling%2C%20quiero%20comprar%20Global%20Shield%20Exterior%20Seal",
			modalAth:
				"https://wa.me/17879999999?text=Hola%20Global%20Ceiling%2C%20quiero%20pagar%20Global%20Shield%20por%20ATH%20Movil",
		},
	},
};

function setText(selector, value) {
	const node = document.querySelector(selector);
	if (node) {
		node.textContent = value;
	}
}

function setHtml(selector, value) {
	const node = document.querySelector(selector);
	if (node) {
		node.innerHTML = value;
	}
}

function applyLanguage(lang) {
	const copy = i18n[lang] || i18n.en;

	document.documentElement.lang = copy.htmlLang;
	document.title = copy.title;

	const descMeta = document.querySelector('meta[name="description"]');
	if (descMeta) {
		descMeta.setAttribute("content", copy.description);
	}

	if (translateBtn) {
		translateBtn.textContent = copy.translateButtonLabel;
		translateBtn.setAttribute("aria-label", copy.translateAria);
	}

	if (menuBtn) {
		menuBtn.textContent = copy.menu;
	}

	const navLinks = mainNav ? mainNav.querySelectorAll("a") : [];
	navLinks.forEach((link, index) => {
		if (copy.nav[index]) {
			link.textContent = copy.nav[index];
		}
	});

	setText(".brand-kicker", copy.brandKicker);
	setText(".hero .eyebrow", copy.heroEyebrow);
	setText(".hero h1", copy.heroTitle);
	setText(".hero-copy", copy.heroCopy);
	setText(".hero-cta .btn-primary", copy.whatsAppPrimary);
	setText(".hero-cta .btn-secondary", copy.textNow);

	const metricItems = document.querySelectorAll(".hero-metrics li");
	metricItems.forEach((item, index) => {
		if (copy.heroMetrics[index]) {
			item.innerHTML = copy.heroMetrics[index];
		}
	});

	setText(".hero-card h2", copy.heroCardTitle);
	setText(".hero-card p", copy.heroCardCopy);
	const heroCardListItems = document.querySelectorAll(".hero-card li");
	heroCardListItems.forEach((item, index) => {
		if (copy.heroCardList[index]) {
			item.textContent = copy.heroCardList[index];
		}
	});

	setText("#services .eyebrow", copy.servicesEyebrow);
	setText("#services .section-head h2", copy.servicesTitle);
	const serviceTitles = document.querySelectorAll("#services .service-card h3");
	serviceTitles.forEach((item, index) => {
		if (copy.serviceTitles[index]) {
			item.textContent = copy.serviceTitles[index];
		}
	});
	const serviceCopy = document.querySelectorAll("#services .service-card p");
	serviceCopy.forEach((item, index) => {
		if (copy.serviceCopy[index]) {
			item.textContent = copy.serviceCopy[index];
		}
	});

	setText("#product .eyebrow", copy.productEyebrow);
	setText("#product .section-head h2", copy.productTitle);
	setText("#product .product-info h3", copy.productSubTitle);
	setText("#product .product-info p:last-of-type", copy.productCopy);
	setText("#openProductModal", copy.viewDetails);

	setText("#about .eyebrow", copy.aboutEyebrow);
	setText("#about .section-head h2", copy.aboutTitle);
	setText(".about-copy", copy.aboutCopy);

	setText("#contact .eyebrow", copy.contactEyebrow);
	setText("#contact .section-head h2", copy.contactTitle);
	setText("#contact .btn.btn-primary", copy.chatWhatsapp);
	setText("#contact .btn.btn-secondary", copy.callLabel);

	setText(".site-footer p", copy.footer);

	const closeButton = document.getElementById("closeModal");
	if (closeButton) {
		closeButton.setAttribute("aria-label", copy.modalCloseAria);
	}
	setText(".modal-content .pill", copy.modalPill);
	setText(".modal-content p:not(.pill):not(.price)", copy.modalDescription);
	setText(".modal-actions .btn.btn-secondary", copy.modalCall);

	const heroWhatsappLink = document.querySelector(".hero-cta .btn-primary");
	if (heroWhatsappLink) {
		heroWhatsappLink.setAttribute("href", copy.links.heroWhatsapp);
	}
	const heroSmsLink = document.querySelector(".hero-cta .btn-secondary");
	if (heroSmsLink) {
		heroSmsLink.setAttribute("href", copy.links.heroSms);
	}
	const contactWhatsappLink = document.querySelector("#contact .btn.btn-primary");
	if (contactWhatsappLink) {
		contactWhatsappLink.setAttribute("href", copy.links.contactWhatsapp);
	}
	const modalWhatsappLink = document.querySelector(".modal-actions .btn.btn-primary");
	if (modalWhatsappLink) {
		modalWhatsappLink.setAttribute("href", copy.links.modalWhatsapp);
	}
	const modalAthLink = document.querySelector(".modal-actions .btn.btn-ath");
	if (modalAthLink) {
		modalAthLink.setAttribute("href", copy.links.modalAth);
	}

	localStorage.setItem("global-ceiling-lang", lang);
}

if (translateBtn) {
	translateBtn.addEventListener("click", () => {
		const currentLang = document.documentElement.lang === "es" ? "es" : "en";
		const nextLang = currentLang === "en" ? "es" : "en";
		applyLanguage(nextLang);
	});
}

const savedLanguage = localStorage.getItem("global-ceiling-lang");
if (savedLanguage === "es" || savedLanguage === "en") {
	applyLanguage(savedLanguage);
}

if (menuBtn && mainNav) {
	menuBtn.addEventListener("click", () => {
		const expanded = menuBtn.getAttribute("aria-expanded") === "true";
		menuBtn.setAttribute("aria-expanded", String(!expanded));
		mainNav.classList.toggle("open");
	});

	mainNav.querySelectorAll("a").forEach((link) => {
		link.addEventListener("click", () => {
			mainNav.classList.remove("open");
			menuBtn.setAttribute("aria-expanded", "false");
		});
	});
}

function openModal() {
	if (!productModal) return;
	productModal.classList.add("open");
	productModal.setAttribute("aria-hidden", "false");
	document.body.style.overflow = "hidden";
}

function closeModal() {
	if (!productModal) return;
	productModal.classList.remove("open");
	productModal.setAttribute("aria-hidden", "true");
	document.body.style.overflow = "";
}

if (openProductModalBtn) {
	openProductModalBtn.addEventListener("click", openModal);
}

if (closeModalBtn) {
	closeModalBtn.addEventListener("click", closeModal);
}

if (modalBackdrop) {
	modalBackdrop.addEventListener("click", closeModal);
}

document.addEventListener("keydown", (event) => {
	if (event.key === "Escape") {
		closeModal();
	}
});

const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
	(entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add("revealed");
				observer.unobserve(entry.target);
			}
		});
	},
	{
		threshold: 0.18,
	}
);

reveals.forEach((item, index) => {
	item.style.transitionDelay = `${index * 70}ms`;
	observer.observe(item);
});
