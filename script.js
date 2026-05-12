const envelopeWrap = document.getElementById('envelopeWrap');
const secretBtn = document.getElementById('secretBtn');
const overlay = document.getElementById('overlay');
const heartPhoto = document.getElementById('photo-heart');

// 1. Create Floating Background Hearts
function createBackgroundHearts() {
    const heartCount = 15; // You can increase this for more hearts
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'bg-heart';
        heart.innerHTML = '❤';
        
        // Randomize position and timing
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
        heart.style.animationDuration = (Math.random() * 5 + 10) + 's';
        heart.style.animationDelay = (Math.random() * 10) + 's';
        
        document.body.appendChild(heart);
    }
}

// Initialize the background effect
createBackgroundHearts();

// 2. Envelope Click Logic
envelopeWrap.addEventListener('click', () => {
    envelopeWrap.classList.toggle('open');
});

// 3. Show the Secret Heart Photo
function showHeart(event) {
    // Prevents the envelope from closing when clicking the secret button
    event.stopPropagation();
    
    overlay.style.display = 'block';
    heartPhoto.style.display = 'block';
    
    envelopeWrap.style.transition = 'all 0.8s ease';
    envelopeWrap.style.opacity = '0';
    envelopeWrap.style.transform = 'scale(0.5) translateY(100px)';
    envelopeWrap.style.pointerEvents = 'none';
}

// 4. Close the Secret Heart Photo
overlay.addEventListener('click', () => {
    overlay.style.display = 'none';
    heartPhoto.style.display = 'none';
    
    envelopeWrap.style.opacity = '1';
    envelopeWrap.style.transform = 'scale(1) translateY(0)';
    envelopeWrap.style.pointerEvents = 'all';
});