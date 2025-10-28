// Typing effect
const typer = document.querySelector('.typer');
const words = ["Web Developer", "UI/UX Designer", "Freelancer"];
let wordIndex = 0;
let charIndex = 0;
let currentWord = "";
let isDeleting = false;
let typingDelay = 100;
let erasingDelay = 60;
let nextWordDelay = 1200;

function typeEffect() {
    if (wordIndex >= words.length) wordIndex = 0;
    currentWord = words[wordIndex];

    if (!isDeleting) {
        typer.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(typeEffect, nextWordDelay);
        } else {
            setTimeout(typeEffect, typingDelay);
        }
    } else {
        typer.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            wordIndex++;
            setTimeout(typeEffect, typingDelay);
        } else {
            setTimeout(typeEffect, erasingDelay);
        }
    }
}

// Smooth scroll for nav links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// On page load
document.addEventListener("DOMContentLoaded", () => {
    if (typer) typeEffect();
});
