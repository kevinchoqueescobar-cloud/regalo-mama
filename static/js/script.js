document.addEventListener('DOMContentLoaded', () => {
    // Login Logic
    const loginOverlay = document.getElementById('loginOverlay');
    const loginBtn = document.getElementById('loginBtn');
    const usernameInput = document.getElementById('usernameInput');
    const passwordInput = document.getElementById('passwordInput');
    const loginError = document.getElementById('loginError');

    loginBtn.addEventListener('click', handleLogin);
    passwordInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') handleLogin();
    });

    function handleLogin() {
        const user = usernameInput.value.trim().toLowerCase();
        const pass = passwordInput.value.trim().toLowerCase();

        if (user === 'jenny' && pass === 'kevin') {
            loginOverlay.classList.add('hidden');
            document.querySelector('.highlight').textContent = 'Jenny';
            createConfetti();
        } else {
            loginError.textContent = 'Nombre o contraseña incorrectos. Pista: Nombre de tu hijo mayor.';
            shakeElement(document.querySelector('.login-card'));
        }
    }

    function shakeElement(element) {
        element.animate([
            { transform: 'translateX(0)' },
            { transform: 'translateX(-10px)' },
            { transform: 'translateX(10px)' },
            { transform: 'translateX(-10px)' },
            { transform: 'translateX(10px)' },
            { transform: 'translateX(0)' }
        ], { duration: 400 });
    }

    const btn = document.getElementById('surpriseBtn');
    const spaceOverlay = document.getElementById('spaceOverlay');
    const closeSpaceBtn = document.getElementById('closeSpaceBtn');

    // Reveal space overlay
    btn.addEventListener('click', () => {
        spaceOverlay.classList.add('show');
        createConfetti();
        if(!spaceOverlay.hasAttribute('data-stars-generated')) {
            generateStars();
            spaceOverlay.setAttribute('data-stars-generated', 'true');
        }
    });

    // Close space overlay
    closeSpaceBtn.addEventListener('click', () => {
        spaceOverlay.classList.remove('show');
    });

    // Poem Overlay Logic
    const poemOverlay = document.getElementById('poemOverlay');
    const closePoemBtn = document.getElementById('closePoemBtn');
    const phrases = document.querySelectorAll('.phrase .text');

    phrases.forEach(phrase => {
        phrase.addEventListener('click', () => {
            poemOverlay.classList.remove('hidden');
        });
    });

    closePoemBtn.addEventListener('click', () => {
        poemOverlay.classList.add('hidden');
    });

    // Generate space stars
    function generateStars() {
        const overlay = document.getElementById('spaceOverlay');
        const starsContainer = document.createElement('div');
        starsContainer.classList.add('space-stars');
        
        for (let i = 0; i < 150; i++) {
            const star = document.createElement('div');
            star.classList.add('star');
            
            // Random properties
            const size = Math.random() * 3 + 1;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;
            
            // Random twinkle duration
            star.style.animationDuration = `${Math.random() * 2 + 1}s`;
            star.style.animationDelay = `${Math.random() * 2}s`;
            
            starsContainer.appendChild(star);
        }
        
        // Insert at the beginning of the overlay
        overlay.insertBefore(starsContainer, overlay.firstChild);
    }

    // Create falling elements (hearts/petals) in the background
    const container = document.querySelector('.background-animation');
    const elements = ['🌸', '❤️', '✨', '🌺'];
    
    function createFlake() {
        const flake = document.createElement('div');
        flake.classList.add('flake');
        
        // Randomize element
        flake.textContent = elements[Math.floor(Math.random() * elements.length)];
        
        // Randomize position, size, and animation duration
        const left = Math.random() * 100;
        const animationDuration = Math.random() * 5 + 6; // 6-11s
        const fontSize = Math.random() * 1.5 + 0.8; // 0.8 - 2.3rem
        const delay = Math.random() * 5;

        flake.style.left = `${left}%`;
        flake.style.animationDuration = `${animationDuration}s`;
        flake.style.animationDelay = `${delay}s`;
        flake.style.fontSize = `${fontSize}rem`;

        container.appendChild(flake);

        // Remove element after it falls
        setTimeout(() => {
            flake.remove();
        }, (animationDuration + delay) * 1000);
    }

    // Continuously create falling elements
    setInterval(createFlake, 800);
    
    // Initial burst of elements so the screen isn't empty
    for(let i=0; i<15; i++){
        setTimeout(createFlake, i * 200);
    }
});

// Simple confetti effect function
function createConfetti() {
    for (let i = 0; i < 40; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.classList.add('flake');
            confetti.textContent = '🎉';
            confetti.style.left = `${Math.random() * 100}%`;
            confetti.style.top = '40%';
            confetti.style.animation = `fall ${Math.random() * 2 + 2}s linear forwards`;
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 4000);
        }, i * 40);
    }
}
