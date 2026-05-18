// DARK MODE

const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")) {

        toggleBtn.textContent = "☀️";

    } else {

        toggleBtn.textContent = "🌙";

    }

});


// HAMBURGER MENU

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


// TYPING EFFECT

const typingElement = document.querySelector(".typing");

const texts = [
    "Frontend Developer",
    "Django Developer",
    "React Learner",
    "Future Full Stack Developer"
];

let textIndex = 0;
let charIndex = 0;

function typeEffect() {

    if(charIndex < texts[textIndex].length) {

        typingElement.textContent += texts[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 100);

    } else {

        setTimeout(eraseEffect, 2000);

    }

}

function eraseEffect() {

    if(charIndex > 0) {

        typingElement.textContent =
            texts[textIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseEffect, 50);

    } else {

        textIndex++;

        if(textIndex >= texts.length) {

            textIndex = 0;

        }

        setTimeout(typeEffect, 500);

    }

}

typeEffect();


// SCROLL ANIMATION

const fadeElements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if(entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

fadeElements.forEach((el) => observer.observe(el));


// PARTICLES

particlesJS("particles-js", {

    particles: {

        number: {

            value: 80

        },

        size: {

            value: 3

        },

        move: {

            speed: 2

        }

    }

});