document.addEventListener("DOMContentLoaded", () => {
const openBtn = document.getElementById("openBtn");
const startScreen = document.querySelector(".start-screen");
const container = document.querySelector(".container");

openBtn.addEventListener("click", () => {

    // 💥 create heart explosion
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement("span");
        heart.innerHTML = "💖";
        heart.classList.add("magic-heart");

        const x = (Math.random() - 0.5) * 300 + "px";
        const y = (Math.random() - 0.5) * 300 + "px";

        heart.style.setProperty("--x", x);
        heart.style.setProperty("--y", y);

        heart.style.left = openBtn.offsetLeft + "px";
        heart.style.top = openBtn.offsetTop + "px";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 1000);
    }

    // ✨ smooth fade transition
    startScreen.style.opacity = "0";

    setTimeout(() => {
        startScreen.style.display = "none";
        container.style.display = "block";
        container.style.opacity = "0";

        setTimeout(() => {
            container.style.opacity = "1";
        }, 100);
    }, 800);
    container.style.display = "block";
setTimeout(() => container.classList.add("show"), 100);
});
    const herName = "Joyce"; // change this
    const text = `Hey ${herName} 😊, I have something special to ask you... ❤️`;
    let index = 0;

    const typewriter = document.getElementById("typewriter");
    const question = document.getElementById("question");
    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");

    function typeEffect() {
        if (index < text.length) {
            typewriter.innerHTML += text.charAt(index);
            index++;
            setTimeout(typeEffect, 50);
        } else {
            question.style.display = "block";
        }
    }

    typeEffect();

    // ✅ YES button working
   yesBtn.addEventListener("click", () => {
    document.body.innerHTML = `
        <div class="love-page">
            <h1 class="love-text">Yaaay! 💖</h1>
            <h2 class="love-sub">${herName}, you just made me the happiest person 😊</h2>
            
            <p class="love-message">
                I promise to make you smile, laugh, and feel special every single day ❤️I never knew a day like this would come, but im really glad it finally came. May this be the start of a wonderful and the best moment in our lives
            </p>

            <p class="from-tony">From Tony ❤️</p>
        </div>

        <div class="hearts"></div>
    `;
    function startFloatingHearts() {
    const heartsContainer = document.createElement("div");
    heartsContainer.classList.add("hearts");
    document.body.appendChild(heartsContainer);

    setInterval(() => {
        const heart = document.createElement("span");
        heart.innerHTML = "💖";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.fontSize = Math.random() * 20 + 20 + "px";
        heartsContainer.appendChild(heart);

        setTimeout(() => heart.remove(), 6000);
    }, 400);
}

// Call it after question appears
setTimeout(() => {
    startFloatingHearts();
}, text.length * 50 + 500); // wait until typewriter finishes

    createHearts();
});

    // NO button runs away
    noBtn.addEventListener("mouseover", () => {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;

        noBtn.style.left = x + "px";
        noBtn.style.top = y + "px";
    });

});
function createHearts() {
    const heartsContainer = document.querySelector(".hearts");

    setInterval(() => {
        const heart = document.createElement("span");
        heart.innerHTML = "❤️";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = Math.random() * 20 + 20 + "px";

        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }, 300);
}