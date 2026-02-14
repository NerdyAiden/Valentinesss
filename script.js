// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");

// Music Control
musicToggle.addEventListener("click", () => {
    if (bgMusic.paused) {
        bgMusic.play();
        musicToggle.textContent = "🔊";
        musicToggle.classList.remove("muted");
    } else {
        bgMusic.pause();
        musicToggle.textContent = "🔇";
        musicToggle.classList.add("muted");
    }
});

// Auto-play music on first interaction
document.addEventListener("click", function playMusicOnce() {
    if (bgMusic.paused) {
        bgMusic.play().catch(() => {
            // Autoplay might be blocked, that's okay
        });
        musicToggle.textContent = "🔊";
        musicToggle.classList.remove("muted");
    }
    document.removeEventListener("click", playMusicOnce);
});

// Click Envelope

envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";

    setTimeout( () => {
        document.querySelector(".letter-window").classList.add("open");
    },50);
});

// Logic to move the NO btn

function moveNoBtn() {
    const min = 200;
    const max = 200;

    const distance = Math.random() * (max - min) + min;
    const angle = Math.random() * Math.PI * 2;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.3s ease";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
}

// Mouse events for desktop
noBtn.addEventListener("mouseover", moveNoBtn);

// Touch events for mobile
noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveNoBtn();
});

// Also move on click for mobile
noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    moveNoBtn();
});

// Logic to make YES btn to grow

// let yesScale = 1;

// yesBtn.style.position = "relative"
// yesBtn.style.transformOrigin = "center center";
// yesBtn.style.transition = "transform 0.3s ease";

// noBtn.addEventListener("click", () => {
//     yesScale += 2;

//     if (yesBtn.style.position !== "fixed") {
//         yesBtn.style.position = "fixed";
//         yesBtn.style.top = "50%";
//         yesBtn.style.left = "50%";
//         yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
//     }else{
//         yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
//     }
// });

// YES is clicked

yesBtn.addEventListener("click", () => {
    title.textContent = "Yippeeee!";

    catImg.src = "cat_dance.gif";

    document.querySelector(".letter-window").classList.add("final");

    buttons.style.display = "none";

    finalText.style.display = "block";
});