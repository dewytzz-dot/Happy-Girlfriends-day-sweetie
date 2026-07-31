// Floating hearts background generator
function spawnHeart() {
    const container = document.getElementById('heart-bg-container');
    if (!container) return;

    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    
    const heartIcons = ['♥', '💖', '💗', '💕'];
    heart.innerHTML = heartIcons[Math.floor(Math.random() * heartIcons.length)];

    const randomX = Math.random() * 100;
    const randomDuration = Math.random() * 3 + 4;
    const randomSize = Math.random() * 1.2 + 1.2;

    heart.style.left = `${randomX}vw`;
    heart.style.animationDuration = `${randomDuration}s`;
    heart.style.fontSize = `${randomSize}rem`;

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, randomDuration * 1000);
}

setInterval(spawnHeart, 250);

// Falling Sakura petals (ONLY inside the glass card)
function spawnSakuraInsideContainer() {
    const container = document.querySelector('.container');
    if (!container) return;

    const sakura = document.createElement('div');
    sakura.classList.add('container-sakura');
    
    const sakuraIcons = ['🌸', '💮', '🌸', '🌺', '💖', '💕'];
    sakura.innerHTML = sakuraIcons[Math.floor(Math.random() * sakuraIcons.length)];

    const randomX = Math.random() * (container.clientWidth - 30); 
    const randomDuration = Math.random() * 3 + 4; 
    const randomSize = Math.random() * 0.8 + 0.8; 

    sakura.style.left = `${randomX}px`;
    sakura.style.animationDuration = `${randomDuration}s`;
    sakura.style.fontSize = `${randomSize}rem`;

    container.appendChild(sakura);

    setTimeout(() => {
        sakura.remove();
    }, randomDuration * 1000);
}

// Generate a sakura petal inside the container every 300ms
setInterval(spawnSakuraInsideContainer, 300);

// Spawns a burst of extra falling elements when letter opens
function triggerHeartBurst() {
    for (let i = 0; i < 15; i++) {
        setTimeout(spawnSakuraInsideContainer, i * 150);
    }
}

// Loading Animation + Letter Popup
function openLetter() {
    const loadingOverlay = document.getElementById("loadingOverlay");
    
    if (loadingOverlay) {
        loadingOverlay.style.display = "flex";
    }

    setTimeout(() => {
        if (loadingOverlay) {
            loadingOverlay.style.display = "none";
        }
        document.getElementById("letterPopup").style.display = "flex";
        
        // Trigger extra falling hearts burst when popup reveals
        triggerHeartBurst();
    }, 1800);
}

function closeLetter() {
    document.getElementById("letterPopup").style.display = "none";
}

// Music Play/Pause Toggle
function playMusic() {
    const music = document.getElementById("bg-music");
    if (music) {
        if (music.paused) {
            music.play();
        } else {
            music.pause();
        }
    }
}