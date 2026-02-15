const envelope = document.getElementById("envelope");
const valentineMoment = document.getElementById("valentineMoment");
const backgroundMusic = document.getElementById('backgroundMusic');
const instruction = document.querySelector('.instruction');
const loveChecker = document.querySelector('.love-checker');
const toLoveCheckerButton = document.getElementById('toLoveChecker');
const loveCheckerSection = document.querySelector('.love-checker');

// Toggle envelope open/close
envelope.addEventListener("click", () => {
    envelope.classList.toggle("open");
});

// Ensure music starts playing when the page loads
window.addEventListener('load', () => {
    backgroundMusic.play();
});

// Function to add floating photos with vertical ordering
function addFloatingPhotos() {
    const background = document.querySelector('.background');
    const directions = ['left', 'right', 'left']; // Alternate directions for photos

    for (let i = 0; i < 3; i++) {
        const photo = document.createElement('div');
        photo.classList.add('floating-photo');
        photo.style.backgroundImage = `url('images/photo${i + 1}.jpg')`;
        photo.style.top = 30 + i * 20 + '%'; // Order photos vertically
        photo.style.left = '50%'; // Start from the center horizontally
        photo.style.transform = 'translate(-50%, -50%)'; // Center alignment
        background.appendChild(photo);

        animatePhoto(photo, directions[i]);
    }
}

// Function to animate a photo horizontally
function animatePhoto(photo, direction) {
    const speed = Math.random() * 5 + 10; // Random speed between 10s and 15s
    const keyframes = direction === 'left' 
        ? [
            { transform: 'translate(-50%, -50%) translateX(0)' },
            { transform: 'translate(-50%, -50%) translateX(-100vw)' }
          ]
        : [
            { transform: 'translate(-50%, -50%) translateX(0)' },
            { transform: 'translate(-50%, -50%) translateX(100vw)' }
          ];

    photo.animate(keyframes, {
        duration: speed * 1000,
        iterations: Infinity
    });
}

// Function to add looping heart effects
function addHearts() {
    setInterval(() => {
        for (let i = 0; i < 10; i++) {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.style.left = Math.random() * 100 + '%';
            heart.style.bottom = Math.random() * 100 + 'px';
            document.body.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 5000);
        }
    }, 2000); // Loop every 2 seconds
}

// Show Valentine moment on envelope click
envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    valentineMoment.style.display = "block";
});

// Hide instruction text on envelope click
envelope.addEventListener('click', () => {
    if (instruction) {
        instruction.style.display = 'none';
    }
});

// Trigger floating photos and looping hearts on envelope click
envelope.addEventListener('click', () => {
    if (envelope.classList.contains('open')) {
        addFloatingPhotos();
        addHearts();
    }
});

envelope.addEventListener("click", () => {
    if (envelope.classList.contains("open")) {
        launchConfetti();
    }
});

// Show love-checker only after the envelope is opened
loveChecker.style.display = 'none';
envelope.addEventListener('click', () => {
    if (envelope.classList.contains('open')) {
        loveChecker.style.display = 'block';
    }
});

// Scroll to love-checker section on button click
toLoveCheckerButton.addEventListener('click', () => {
    loveCheckerSection.scrollIntoView({ behavior: 'smooth' });
});

// Ensure the transition button is only visible before the envelope is opened
toLoveCheckerButton.style.display = 'block';

envelope.addEventListener('click', () => {
    if (envelope.classList.contains('open')) {
        toLoveCheckerButton.style.display = 'none';
    }
});