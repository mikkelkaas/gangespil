// Danish feedback messages
const correctMessages = [
    "Fantastisk! Du er en matematikstjerne! ⭐",
    "Perfekt! Sådan gør man! 🎉",
    "Helt rigtigt! Du er super klog! 🧠",
    "Fremragende! Du kan det! 💪",
    "Ja! Det var rigtigt! Du er skarp! ✨",
    "Sejt! Du regner som en computer! 🚀",
    "Spot on! Du er sej! 🎯",
    "Korrekt! Du er en matematik-mester! 👑",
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
let gameMode = 'multiplication'; // 'multiplication', 'addition', 'subtraction'
let difficultyLevel = 1; // 1 = Nem, 2 = Mellem, 3 = Svær

const modeTitles = {
    multiplication: '🧮 Gangetabel-spil 🧮',
    addition: '➕ Plus-spil ➕',
    subtraction: '➖ Minus-spil ➖'
};

const modeOperators = {
    multiplication: '×',
    addition: '+',
    subtraction: '−'
};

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

// Switch game mode
function switchMode(mode) {
    gameMode = mode;

    // Update active button
    document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`.mode-btn[data-mode="${mode}"]`).classList.add('active');

    // Update title and operator
    document.getElementById('gameTitle').textContent = modeTitles[mode];
    document.getElementById('operator').textContent = modeOperators[mode];

    // Show/hide lock controls (only for multiplication)
    document.getElementById('lockControls').style.display = mode === 'multiplication' ? 'flex' : 'none';

    // Show/hide helper tables (only for multiplication)
    document.getElementById('toggleTablesSection').style.display = mode === 'multiplication' ? 'block' : 'none';
    document.getElementById('tablesContainer').classList.add('hidden');

    // Show/hide difficulty selector (only for addition/subtraction)
    document.getElementById('difficultySelector').style.display = mode === 'multiplication' ? 'none' : 'flex';

    // Show/hide 10'er-venner button (only for addition)
    const tienerBtn = document.querySelector('.diff-btn[data-level="4"]');
    tienerBtn.style.display = mode === 'addition' ? '' : 'none';

    // Reset to level 1 if switching away from addition while on 10'er-venner
    if (mode !== 'addition' && difficultyLevel === 4) {
        setDifficulty(1);
        return;
    }

    generateQuestion();
    document.getElementById('answer').focus();
}

// Set difficulty level
function setDifficulty(level) {
    difficultyLevel = level;

    // Update active button
    document.querySelectorAll('.diff-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`.diff-btn[data-level="${level}"]`).classList.add('active');

    generateQuestion();
    document.getElementById('answer').focus();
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
    if (gameMode === 'multiplication') {
        generateMultiplicationQuestion();
    } else if (gameMode === 'addition') {
        generateAdditionQuestion();
    } else {
        generateSubtractionQuestion();
    }

    document.getElementById('operator').textContent = modeOperators[gameMode];
    document.getElementById('num1').textContent = num1;
    document.getElementById('answer').value = '';

    if (gameMode === 'addition' && difficultyLevel === 4) {
        // 10'er-venner: show "num1 + ? = 10"
        document.getElementById('num2').textContent = '?';
        document.getElementById('questionSuffix').textContent = '= 10';
    } else {
        document.getElementById('num2').textContent = num2;
        document.getElementById('questionSuffix').textContent = '= ?';
    }

    if (gameMode === 'multiplication') {
        displayTables();
    }
}

function generateMultiplicationQuestion() {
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
}

function generateAdditionQuestion() {
    if (difficultyLevel === 1) {
        // Nem: sum ≤ 10, numbers 1-9
        num1 = Math.floor(Math.random() * 9) + 1; // 1-9
        const maxNum2 = 10 - num1;
        num2 = Math.floor(Math.random() * maxNum2) + 1; // 1 to (10-num1)
    } else if (difficultyLevel === 2) {
        // Mellem: numbers 1-10, sum up to 20
        num1 = Math.floor(Math.random() * 10) + 1; // 1-10
        num2 = Math.floor(Math.random() * 10) + 1; // 1-10
    } else if (difficultyLevel === 3) {
        // Svær: numbers 1-19, sum ≤ 20
        num1 = Math.floor(Math.random() * 19) + 1; // 1-19
        const maxNum2 = Math.min(19, 20 - num1);
        num2 = Math.floor(Math.random() * maxNum2) + 1; // 1 to min(19, 20-num1)
    } else if (difficultyLevel === 4) {
        // 10'er-venner: find the friend of 10
        num1 = Math.floor(Math.random() * 9) + 1; // 1-9
        num2 = 10 - num1;
    }

    correctAnswer = (difficultyLevel === 4) ? 10 - num1 : num1 + num2;
}

function generateSubtractionQuestion() {
    if (difficultyLevel === 1) {
        // Nem: both numbers ≤ 10, result ≥ 0
        num1 = Math.floor(Math.random() * 10) + 1; // 1-10
        num2 = Math.floor(Math.random() * num1) + 1; // 1 to num1 (so result ≥ 0)
    } else if (difficultyLevel === 2) {
        // Mellem: num1 up to 20, num2 1-10, result ≥ 0
        num2 = Math.floor(Math.random() * 10) + 1; // 1-10
        num1 = num2 + Math.floor(Math.random() * 10); // num2 to num2+9 (result 0-9, num1 up to 19)
        num1 = Math.min(num1, 20); // cap at 20
    } else {
        // Svær: numbers 1-20, result ≥ 0
        num1 = Math.floor(Math.random() * 20) + 1; // 1-20
        num2 = Math.floor(Math.random() * num1) + 1; // 1 to num1 (so result ≥ 0)
    }

    correctAnswer = num1 - num2;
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
        const rightImageNum = Math.floor(Math.random() * 4) + 1;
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
        const wrongImageNum = Math.floor(Math.random() * 4) + 1;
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
