const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");
const navSearch = document.getElementById("nav-search");
const navSearchInput = navSearch.querySelector("input");
const navSearchBtn = navSearch.querySelector("span, button");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    const isOpen = navLinks.classList.contains("open");
    menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "ri-menu-line");
});

navSearchBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = navSearch.classList.toggle("open");

    if (isOpen) {
        navSearchInput?.focus();
    } else {
        navSearchInput?.blur();
    }
});

navSearchInput?.addEventListener("click", (e) => {
    e.stopPropagation();
});


navSearchInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        const term = navSearchInput.value.trim();
        if (term) {

            console.log("Buscar por:", term);
        }
        navSearch.classList.remove("open");
        navSearchInput.value = "";
        navSearchInput.blur();
    }
});

const scrollRevealOption = {
    distance: "50px",
    origin: "bottom",
    duration: "1000",
}

ScrollReveal().reveal(".hero_image img", {
    ...scrollRevealOption,
    origin: "right",
})

ScrollReveal().reveal(".hero_content div", {
    duration: 1000,
    delay: 500,
})
ScrollReveal().reveal(".hero_content h1", {
    ...scrollRevealOption,
    delay: 1000,
})
ScrollReveal().reveal(".hero_content p", {
    ...scrollRevealOption,
    delay: 1500,
})
ScrollReveal().reveal(".deals_container div", {
    ...scrollRevealOption,
    interval: 500,
})
ScrollReveal().reveal(".about_image img", {
    ...scrollRevealOption,
    origin: "right",
})
ScrollReveal().reveal(".about_card", {
    ...scrollRevealOption,
    duration: 2000,
    delay: 500,
    interval: 500,
})
const swiper = new Swiper('.swiper', {

    direction: 'horizontal',
    loop: true,

    slidesPerView: 1,
    spaceBetween: 0,

    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },

});