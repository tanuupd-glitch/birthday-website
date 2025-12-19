const music = document.getElementById("bgMusic");
const mainCard = document.getElementById("mainCard");
const contentCard = document.getElementById("contentCard");
const finalCard = document.getElementById("finalCard");

/* OPEN HEART */
function openHeart() {
    const playPromise = music.play();

    if (playPromise !== undefined) {
        playPromise
            .then(() => {
                console.log("Music playing 🎶");
            })
            .catch(error => {
                console.log("Autoplay blocked, waiting for interaction");
            });
    }
    alert("If you see this, click OK — music should start");

    mainCard.classList.add("hidden");
    contentCard.classList.remove("hidden");
}


/* COUNTDOWN — CHANGE DATE */
const meetDate = new Date("2026-01-10").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const distance = meetDate - now;
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    document.getElementById("countdown").innerText =
        days + " days until I hug you ❤️";
}, 1000);

/* REASONS SLIDER */
const reasons = [
    "You make me feel loved 🥹",
    "You are my comfort person ❤️",
    "You always understand me",
    "Your smile fixes everything",
    "You are my safe place",
    "Because loving you feels right"
];

let index = 0;
document.getElementById("reason").innerText = reasons[index];

function nextReason() {
    index = (index + 1) % reasons.length;
    document.getElementById("reason").innerText = reasons[index];
}

/* FINAL SCREEN */
function finalScreen() {
    contentCard.classList.add("hidden");
    finalCard.classList.remove("hidden");
}

/* YES / NO LOGIC */
let noCount = 0;

function chooseNo() {
    noCount++;
    const warning = document.getElementById("warning");
    const yesBtn = document.getElementById("yesBtn");

    warning.classList.remove("hidden");

    if (noCount === 1) {
        warning.innerText = "Think again 😤❌ You’re doing it wrong… choose wisely 💖";
    } else {
        warning.innerText = "STILL NO?? 😡 Destiny says YES 😌❤️";
    }

    yesBtn.style.transform = `scale(${1 + noCount * 0.2})`;
}

function chooseYes() {
    document.getElementById("warning").classList.add("hidden");
    document.getElementById("yayScreen").classList.remove("hidden");
    startHeartRain();
}

/* FLOATING HEARTS */
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = ["💖","💘","💗","💓","❤️"][Math.floor(Math.random()*5)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
}

setInterval(createHeart, 400);

function startHeartRain() {
    setInterval(createHeart, 200);
}
