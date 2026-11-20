const body = document.body;

const menuBtn = document.getElementById("menuBtn");

const themeBtn = document.getElementById("themeBtn");

const nav = document.getElementById("nav");


// ================= MOBILE MENU =================

menuBtn.addEventListener("click", () => {

    body.classList.toggle("nav-open");

});


// Close mobile menu after clicking a link

document.querySelectorAll("#nav a").forEach(link => {

    link.addEventListener("click", () => {

        body.classList.remove("nav-open");

    });

});


// ================= DARK / LIGHT MODE =================

themeBtn.addEventListener("click", () => {

    body.classList.toggle("light");

    if (body.classList.contains("light")) {

        document.documentElement.style.setProperty(
            "--bg",
            "#f5f7fb"
        );

        document.documentElement.style.setProperty(
            "--card",
            "#ffffff"
        );

        document.documentElement.style.setProperty(
            "--card2",
            "#ffffff"
        );

        document.documentElement.style.setProperty(
            "--text",
            "#111827"
        );

        document.documentElement.style.setProperty(
            "--muted",
            "#5b6472"
        );

        document.documentElement.style.setProperty(
            "--border",
            "#dce3ed"
        );

        themeBtn.textContent = "☾";

    } else {

        document.documentElement.style.setProperty(
            "--bg",
            "#07111f"
        );

        document.documentElement.style.setProperty(
            "--card",
            "#0d1a2d"
        );

        document.documentElement.style.setProperty(
            "--card2",
            "#101f35"
        );

        document.documentElement.style.setProperty(
            "--text",
            "#f4f7fb"
        );

        document.documentElement.style.setProperty(
            "--muted",
            "#9eacc0"
        );

        document.documentElement.style.setProperty(
            "--border",
            "#20324d"
        );

        themeBtn.textContent = "☀";

    }

});


// ================= CURRENT YEAR =================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ================= SCROLL ANIMATION =================

const observer = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {
        threshold: 0.12
    }

);


document.querySelectorAll(".reveal").forEach(element => {

    observer.observe(element);

});