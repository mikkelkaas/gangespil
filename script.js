// Danish feedback messages
const correctMessages = [
    "Fantastisk! Du er en matematikstjerne! ⭐",
    "Perfekt! Sådan gør man! 🎉",
    "Helt rigtigt! Du er super klog! 🧠",
    "Fremragende! Du kan det! 💪",
    "Ja! Det var rigtigt! Du er skarp! ✨",
    "Sejt! Du regner som en computer! 🚀",
    "Spot on! Du er sej! 🎯",
    "Korrekt! Du er en gangetabel-mester! 👑",
    "Vildt godt! Fortsæt sådan! 🌟",
    "Det var rigtigt! Du er en haj! 🦈",
    "Du er et geni!",
    "Fint nok - men træerne vokser ikke ind i himlen",
    "JUHUUU! Det er helt rigigt ☺️",
    "Tillykke - du er den bedste regner jeg nogen sinde har set",
    "Wow, du regner sejt",
];

const wrongMessages = [
    "buuuuuuuuuuuuuh!",
    "Wow, det var næsten flot!",
    "Det er forkert, din båtnakke! 😅",
    "Godt at det ikke er en matematikprøve",
    "Tag dig sammen, du skal ikke være så dum!",
    "Har en hjerne som en guldfisk 🐠",
    "Sjældent har jeg dog set noget så dårlig!",
    "HÅBLØST!",
    "Av! Det var desværre ikke rigtigt! 🙈",
    "Du er vidst lidt træt i dag",
    "Du er ikke så skarp som jeg troede",
    "Hovsa! Prøv igen, din slyngel! 😜",
    "Øv! Det var ikke helt rigtigt. Tænk dig om! 🤪",
    "Næh! Det er ikke svaret, din fladpande! 😝",
    "Ups! Prøv igen, din tosse! 🥴",
    "Det var forkert, din spade!",
    "Hovsa-davsa! Ikke helt. Tænk dig om! 🐻",
    "Næsten! Men ikke helt. Tag dig lige sammen! 🎵",
    "Det var ikke det rigtige, din klovn! 🤡"
];

let num1, num2, correctAnswer;
let correctCount = 0;
let wrongCount = 0;
let stars = 0;
let fireworkTimeouts = [];

// Load progress from localStorage
function loadProgress() {
    const saved = localStorage.getItem('gangetabelProgress');
    if (saved) {
        const progress = JSON.parse(saved);
        correctCount = progress.correctCount || 0;
        wrongCount = progress.wrongCount || 0;
        stars = progress.stars || 0;
        document.getElementById('correct').textContent = correctCount;
        document.getElementById('wrong').textContent = wrongCount;
        updateStarsDisplay();
    }
}

// Save progress to localStorage
function saveProgress() {
    const progress = {
        correctCount: correctCount,
        wrongCount: wrongCount,
        stars: stars
    };
    localStorage.setItem('gangetabelProgress', JSON.stringify(progress));
}

// Reset progress
function resetProgress() {
    if (confirm('Er du sikker på, at du vil nulstille alle fremskridt?')) {
        correctCount = 0;
        wrongCount = 0;
        stars = 0;
        document.getElementById('correct').textContent = correctCount;
        document.getElementById('wrong').textContent = wrongCount;
        updateStarsDisplay();
        saveProgress();
    }
}

// Update stars display
function updateStarsDisplay() {
    const container = document.getElementById('starsContainer');
    const label = container.querySelector('div');
    container.innerHTML = '';
    container.appendChild(label);
    for (let i = 0; i < stars; i++) {
        const star = document.createElement('span');
        star.className = 'star';
        star.textContent = '⭐';
        container.appendChild(star);
    }
}

// Lock controls
document.getElementById('lockNum1').addEventListener('change', function() {
    document.getElementById('lockValue1').disabled = !this.checked;
    if (this.checked) {
        generateQuestion();
    }
});

document.getElementById('lockNum2').addEventListener('change', function() {
    document.getElementById('lockValue2').disabled = !this.checked;
    if (this.checked) {
        generateQuestion();
    }
});

document.getElementById('lockValue1').addEventListener('change', generateQuestion);
document.getElementById('lockValue2').addEventListener('change', generateQuestion);

// Enter key to submit
document.getElementById('answer').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const modal = document.getElementById('feedbackModal');
        if (!modal.classList.contains('show')) {
            e.preventDefault();
            checkAnswer();
        }
    }
});

function generateQuestion() {
    const lock1 = document.getElementById('lockNum1').checked;
    const lock2 = document.getElementById('lockNum2').checked;

    if (lock1) {
        num1 = parseInt(document.getElementById('lockValue1').value) || 7;
    } else {
        num1 = Math.floor(Math.random() * 10) + 1;
    }

    if (lock2) {
        num2 = parseInt(document.getElementById('lockValue2').value) || 7;
    } else {
        num2 = Math.floor(Math.random() * 10) + 1;
    }

    correctAnswer = num1 * num2;
    
    document.getElementById('num1').textContent = num1;
    document.getElementById('num2').textContent = num2;
    document.getElementById('answer').value = '';
    
    displayTables();
}

function displayTables() {
    const table1 = document.getElementById('table1');
    const table2 = document.getElementById('table2');

    table1.innerHTML = `<h3>Tabel for ${num1}</h3>`;
    for (let i = 1; i <= 10; i++) {
        table1.innerHTML += `<div class="table-row">${num1} × ${i} = ${num1 * i}</div>`;
    }

    table2.innerHTML = `<h3>Tabel for ${num2}</h3>`;
    for (let i = 1; i <= 10; i++) {
        table2.innerHTML += `<div class="table-row">${num2} × ${i} = ${num2 * i}</div>`;
    }
}

function checkAnswer() {
    const userAnswer = parseInt(document.getElementById('answer').value);
    const modal = document.getElementById('feedbackModal');
    const modalContent = document.getElementById('modalContent');
    const modalMessage = document.getElementById('modalMessage');
    const modalImage = document.getElementById('modalImage');

    if (isNaN(userAnswer)) {
        return;
    }

    if (userAnswer === correctAnswer) {
        modalContent.className = 'modal-content correct';
        modalMessage.textContent = correctMessages[Math.floor(Math.random() * correctMessages.length)];
        const rightImageNum = Math.floor(Math.random() * 3) + 1;
        modalImage.src = `right${rightImageNum}.jpg`;
        modalImage.alt = 'Rigtigt!';
        correctCount++;
        document.getElementById('correct').textContent = correctCount;
        
        // Check if earned a star (every 10 correct answers)
        if (correctCount % 10 === 0) {
            stars++;
            updateStarsDisplay();
        }
        
        saveProgress();
        document.getElementById('answer').blur();
        modal.classList.add('show');
        createFireworks();
    } else {
        modalContent.className = 'modal-content wrong';
        modalMessage.textContent = wrongMessages[Math.floor(Math.random() * wrongMessages.length)];
        const wrongImageNum = Math.floor(Math.random() * 3) + 1;
        modalImage.src = `wrong${wrongImageNum}.jpg`;
        modalImage.alt = 'Forkert!';
        wrongCount++;
        document.getElementById('wrong').textContent = wrongCount;
        saveProgress();
        document.getElementById('answer').blur();
        modal.classList.add('show');
    }
}

function closeModal() {
    const modal = document.getElementById('feedbackModal');
    modal.classList.remove('show');
    
    // Clear all pending firework timeouts
    fireworkTimeouts.forEach(timeout => clearTimeout(timeout));
    fireworkTimeouts = [];
    
    // Remove all fireworks
    document.querySelectorAll('.firework').forEach(fw => fw.remove());
    
    if (document.getElementById('modalContent').classList.contains('correct')) {
        generateQuestion();
        document.getElementById('answer').focus();
    } else {
        document.getElementById('answer').select();
    }
}

function createFireworks() {
    const colors = ['#ff6b6b', '#f582ae', '#8bd3dd', '#a7ff83', '#ffd93d', '#6bcf7f'];
    const fireworkCount = 20;

    for (let i = 0; i < fireworkCount; i++) {
        const timeoutId = setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            const particles = 40;

            for (let j = 0; j < particles; j++) {
                const particle = document.createElement('div');
                particle.className = 'firework';
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

                const angle = (Math.PI * 2 * j) / particles;
                const velocity = 150 + Math.random() * 200;
                const tx = Math.cos(angle) * velocity;
                const ty = Math.sin(angle) * velocity;

                particle.style.setProperty('--tx', tx + 'px');
                particle.style.setProperty('--ty', ty + 'px');
                particle.style.animation = 'fireworkExplode 2.5s ease-out forwards';

                document.body.appendChild(particle);

                // Remove after animation completes
                setTimeout(() => particle.remove(), 2500);
            }
        }, i * 300);
        
        fireworkTimeouts.push(timeoutId);
    }
}

function toggleTables() {
    const tablesContainer = document.getElementById('tablesContainer');
    tablesContainer.classList.toggle('hidden');
}

// Close modal when clicking outside
document.getElementById('feedbackModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// Close modal with Enter key (only when modal button or outside input has focus)
document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('feedbackModal');
    const answerInput = document.getElementById('answer');
    if (e.key === 'Enter' && modal.classList.contains('show') && document.activeElement !== answerInput) {
        e.preventDefault();
        closeModal();
    }
});

// Initialize game
loadProgress();
generateQuestion();
document.getElementById('answer').focus();
