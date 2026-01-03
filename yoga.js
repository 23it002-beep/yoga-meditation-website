const scrollOptions = {
    distance: "60px",
    duration: 1000,
    origin: "bottom",
};

const sr = ScrollReveal();

// Header
sr.reveal(".header__content h1", { ...scrollOptions });
sr.reveal(".header__content h2", { ...scrollOptions, delay: 500 });
sr.reveal(".header__content .btn", { ...scrollOptions, delay: 1000 });
sr.reveal(".header__image img", { ...scrollOptions, origin: "right" });

// Why Section
sr.reveal(".why__image img", { ...scrollOptions, origin: "left" });
sr.reveal(".why__content", { ...scrollOptions, origin: "right" });

// Classes
sr.reveal(".classes__card", { ...scrollOptions, interval: 300 });