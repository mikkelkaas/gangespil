// ============================================================
// Constants & Configuration
// ============================================================

const API_BASE = 'https://cruttelut.sitedev.dk/rest';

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

const ACHIEVEMENTS = [
    { id: 'first_correct', name: 'Første rigtige!', icon: '🎯', desc: 'Svar rigtigt for første gang' },
    { id: 'ten_correct', name: 'Ti rigtige!', icon: '🔟', desc: 'Svar rigtigt 10 gange' },
    { id: 'fifty_correct', name: 'Halvtreds!', icon: '5️⃣', desc: 'Svar rigtigt 50 gange' },
    { id: 'hundred_correct', name: 'Hundrede!', icon: '💯', desc: 'Svar rigtigt 100 gange' },
    { id: 'five_hundred', name: 'Fem hundrede!', icon: '🏅', desc: 'Svar rigtigt 500 gange' },
    { id: 'streak_5', name: 'Ildsjæl', icon: '🔥', desc: '5 rigtige i træk' },
    { id: 'streak_10', name: 'På stribe!', icon: '⚡', desc: '10 rigtige i træk' },
    { id: 'streak_25', name: 'Ustoppelig!', icon: '🌋', desc: '25 rigtige i træk' },
    { id: 'streak_50', name: 'Legende!', icon: '👑', desc: '50 rigtige i træk' },
    { id: 'first_star', name: 'Stjerneskud', icon: '⭐', desc: 'Tjen din første stjerne' },
    { id: 'five_stars', name: 'Stjerneregn', icon: '🌟', desc: 'Tjen 5 stjerner' },
    { id: 'ten_stars', name: 'Superstjerne', icon: '✨', desc: 'Tjen 10 stjerner' },
    { id: 'speed_10', name: 'Lynregner', icon: '⚡', desc: 'Få 10+ i tidsudfordring' },
    { id: 'speed_20', name: 'Turbo!', icon: '🚀', desc: 'Få 20+ i tidsudfordring' },
    { id: 'duel_winner', name: 'Duellant', icon: '⚔️', desc: 'Vind en duel' },
    { id: 'daily_done', name: 'Daglig rutine', icon: '📅', desc: 'Gennemfør en daglig udfordring' },
    { id: 'all_modes', name: 'Alsidig', icon: '🎪', desc: 'Prøv alle 5 spilletyper' },
    { id: 'division_master', name: 'Divisor', icon: '➗', desc: '20 rigtige i division' },
    { id: 'mixed_master', name: 'Blandingsmester', icon: '🎲', desc: '30 rigtige i blandet' },
];

const THEMES = [
    { id: 'default', name: 'Standard', icon: '🎨', colors: ['#fef6e4', '#f582ae', '#8bd3dd', '#a7ff83', '#001858'] },
    { id: 'space', name: 'Rummet', icon: '🚀', colors: ['#0f0e2e', '#ff6bff', '#3a3a8e', '#00ff88', '#d0d0ff'] },
    { id: 'jungle', name: 'Jungle', icon: '🌴', colors: ['#f0ead2', '#ff9f1c', '#6a994e', '#a7c957', '#2d4a22'] },
    { id: 'ocean', name: 'Havet', icon: '🌊', colors: ['#caf0f8', '#f72585', '#0077b6', '#00b4d8', '#023e8a'] },
    { id: 'candy', name: 'Slik', icon: '🍬', colors: ['#fff0f5', '#ff69b4', '#dda0dd', '#98fb98', '#4a154b'] },
];

const modeTitles = {
    multiplication: '🧮 Gangetabel-spil 🧮',
    addition: '➕ Plus-spil ➕',
    subtraction: '➖ Minus-spil ➖',
    division: '➗ Divisions-spil ➗',
    mixed: '🎲 Blandet regning 🎲'
};

const modeOperators = {
    multiplication: '×',
    addition: '+',
    subtraction: '−',
    division: '÷',
    mixed: '?'
};

// ============================================================
// Game State
// ============================================================

let num1, num2, correctAnswer;
let correctCount = 0;
let wrongCount = 0;
let stars = 0;
let streak = 0;
let bestStreak = 0;
let fireworkTimeouts = [];
let gameMode = 'multiplication';
let difficultyLevel = 1;
let soundEnabled = true;
let playerName = '';
let currentTheme = 'default';

// Special mode state
let specialMode = null; // null, 'time', 'daily', 'duel'
let timerInterval = null;
let timerSeconds = 60;
let timeScore = 0;
let bestTimeScore = 0;

// Daily challenge state
let dailyQuestions = [];
let dailyIndex = 0;
let dailyCorrect = 0;
let dailyStartTime = 0;

// Duel state
let duelPlayers = ['', ''];
let duelScores = [0, 0];
let duelCurrentPlayer = 0;
let duelRound = 0;
let duelTotalRounds = 10;
let duelQuestionsPerPlayer = 5;

// Weakness tracking
let weaknesses = {};

// Achievement tracking
let unlockedAchievements = [];
let modesPlayed = [];
let divisionCorrect = 0;
let mixedCorrect = 0;
let dailiesCompleted = 0;
let duelsWon = 0;

// Sound system
let audioCtx = null;

// ============================================================
// Sound System
// ============================================================

function getAudioCtx() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    return audioCtx;
}

function playTone(freq, type, duration, delay, volume) {
    if (!soundEnabled) return;
    try {
        const ctx = getAudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = freq;
        osc.type = type || 'sine';
        gain.gain.setValueAtTime(volume || 0.12, ctx.currentTime + (delay || 0));
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (delay || 0) + duration);
        osc.start(ctx.currentTime + (delay || 0));
        osc.stop(ctx.currentTime + (delay || 0) + duration);
    } catch (e) { /* ignore audio errors */ }
}

function playCorrectSound() {
    [523.25, 659.25, 783.99].forEach((f, i) => playTone(f, 'sine', 0.3, i * 0.08, 0.12));
}

function playWrongSound() {
    playTone(200, 'sawtooth', 0.4, 0, 0.08);
    playTone(150, 'sawtooth', 0.3, 0.15, 0.06);
}

function playStarSound() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, 'sine', 0.5, i * 0.12, 0.1));
}

function playAchievementSound() {
    [392, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, 'triangle', 0.6, i * 0.1, 0.12));
}

function playStreakSound() {
    const freq = Math.min(400 + streak * 30, 1200);
    playTone(freq, 'sine', 0.15, 0, 0.08);
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    document.getElementById('soundBtn').textContent = soundEnabled ? '🔊' : '🔇';
    localStorage.setItem('gangespil_sound', JSON.stringify(soundEnabled));
}

// ============================================================
// API Helpers
// ============================================================

async function apiGet(collection) {
    try {
        const res = await fetch(`${API_BASE}/${collection}`);
        if (!res.ok) return [];
        return await res.json();
    } catch (e) { return []; }
}

async function apiPost(collection, data) {
    try {
        const res = await fetch(`${API_BASE}/${collection}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return await res.json();
    } catch (e) { return null; }
}

async function apiPut(collection, id, data) {
    try {
        const res = await fetch(`${API_BASE}/${collection}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return await res.json();
    } catch (e) { return null; }
}

// ============================================================
// Player Profile & Cloud Sync
// ============================================================

let cloudPlayerId = null; // MongoDB _id for current player
let syncTimeout = null;

function loadPlayerName() {
    const saved = localStorage.getItem('gangespil_player');
    if (saved) {
        playerName = saved;
        document.getElementById('playerNameDisplay').textContent = playerName;
    }
    cloudPlayerId = localStorage.getItem('gangespil_player_id') || null;
}

async function editPlayerName() {
    document.getElementById('playerNameInput').value = '';
    document.getElementById('playerModal').classList.add('show');
    document.getElementById('playerNameInput').focus();
    await refreshPlayerList();
}

async function refreshPlayerList() {
    const list = document.getElementById('playerList');
    list.innerHTML = '<div class="player-sync-status">Henter spillere...</div>';
    const players = await apiGet('gangespil_players');
    list.innerHTML = '';
    if (players.length === 0) {
        list.innerHTML = '<div class="player-sync-status">Ingen spillere endnu</div>';
        return;
    }
    players.sort((a, b) => (b.correctCount || 0) - (a.correctCount || 0));
    players.forEach(p => {
        const entry = document.createElement('div');
        entry.className = 'player-list-entry' + (p._id === cloudPlayerId ? ' current' : '');
        entry.innerHTML = `
            <span class="player-list-name">🧒 ${p.name}</span>
            <span class="player-list-stats">${p.correctCount || 0} rigtige | ${p.stars || 0} ⭐</span>
        `;
        entry.onclick = () => switchToPlayer(p);
        list.appendChild(entry);
    });
}

async function savePlayerName() {
    const input = document.getElementById('playerNameInput').value.trim();
    if (!input) return;

    // Save current player to cloud before switching
    if (playerName && cloudPlayerId) {
        await syncToCloud();
    }

    playerName = input;
    localStorage.setItem('gangespil_player', playerName);
    document.getElementById('playerNameDisplay').textContent = playerName;

    // Check if this player already exists in the cloud
    const players = await apiGet('gangespil_players');
    const existing = players.find(p => p.name.toLowerCase() === playerName.toLowerCase());

    if (existing) {
        // Restore from cloud
        await loadFromCloud(existing);
        setSyncStatus('Hentet fra skyen!');
    } else {
        // Create new cloud profile
        const result = await apiPost('gangespil_players', buildCloudProfile());
        if (result && result._id) {
            cloudPlayerId = result._id;
        } else if (result && result.insertedId) {
            cloudPlayerId = result.insertedId;
        }
        localStorage.setItem('gangespil_player_id', cloudPlayerId || '');
        setSyncStatus('Ny spiller oprettet i skyen!');
    }

    document.getElementById('playerModal').classList.remove('show');
}

async function switchToPlayer(cloudPlayer) {
    // Save current player first
    if (playerName && cloudPlayerId) {
        await syncToCloud();
    }

    // Load the selected player
    await loadFromCloud(cloudPlayer);
    document.getElementById('playerModal').classList.remove('show');
    setSyncStatus('');
}

function buildCloudProfile() {
    return {
        name: playerName,
        correctCount, wrongCount, stars, streak, bestStreak,
        bestTimeScore, modesPlayed, divisionCorrect, mixedCorrect,
        dailiesCompleted, duelsWon,
        weaknesses,
        achievements: unlockedAchievements,
        theme: currentTheme,
        lastUpdated: new Date().toISOString()
    };
}

async function loadFromCloud(cloudPlayer) {
    playerName = cloudPlayer.name;
    cloudPlayerId = cloudPlayer._id;
    correctCount = cloudPlayer.correctCount || 0;
    wrongCount = cloudPlayer.wrongCount || 0;
    stars = cloudPlayer.stars || 0;
    streak = cloudPlayer.streak || 0;
    bestStreak = cloudPlayer.bestStreak || 0;
    bestTimeScore = cloudPlayer.bestTimeScore || 0;
    modesPlayed = cloudPlayer.modesPlayed || [];
    divisionCorrect = cloudPlayer.divisionCorrect || 0;
    mixedCorrect = cloudPlayer.mixedCorrect || 0;
    dailiesCompleted = cloudPlayer.dailiesCompleted || 0;
    duelsWon = cloudPlayer.duelsWon || 0;
    weaknesses = cloudPlayer.weaknesses || {};
    unlockedAchievements = cloudPlayer.achievements || [];
    if (cloudPlayer.theme) applyTheme(cloudPlayer.theme);

    localStorage.setItem('gangespil_player', playerName);
    localStorage.setItem('gangespil_player_id', cloudPlayerId);
    document.getElementById('playerNameDisplay').textContent = playerName;
    document.getElementById('correct').textContent = correctCount;
    document.getElementById('wrong').textContent = wrongCount;
    updateStarsDisplay();
    updateStreakDisplay();
    saveProgress();
}

async function syncToCloud() {
    if (!playerName || !cloudPlayerId) return;
    await apiPut('gangespil_players', cloudPlayerId, buildCloudProfile());
}

// Debounced cloud sync — runs 3s after last saveProgress call
function scheduleSyncToCloud() {
    if (!playerName || !cloudPlayerId) return;
    if (syncTimeout) clearTimeout(syncTimeout);
    syncTimeout = setTimeout(() => syncToCloud(), 3000);
}

function setSyncStatus(msg) {
    const el = document.getElementById('syncStatus');
    if (el) el.textContent = msg;
}

// ============================================================
// Theme System
// ============================================================

function loadTheme() {
    const saved = localStorage.getItem('gangespil_theme');
    if (saved) {
        currentTheme = saved;
        applyTheme(currentTheme);
    }
}

function applyTheme(themeId) {
    if (themeId === 'default') {
        document.body.removeAttribute('data-theme');
    } else {
        document.body.setAttribute('data-theme', themeId);
    }
    currentTheme = themeId;
    localStorage.setItem('gangespil_theme', themeId);
}

function showThemeSelector() {
    const grid = document.getElementById('themeGrid');
    grid.innerHTML = '';
    THEMES.forEach(theme => {
        const card = document.createElement('div');
        card.className = 'theme-card' + (currentTheme === theme.id ? ' active' : '');
        const preview = document.createElement('div');
        preview.className = 'theme-card-preview';
        theme.colors.forEach(c => {
            const s = document.createElement('span');
            s.style.backgroundColor = c;
            preview.appendChild(s);
        });
        const name = document.createElement('div');
        name.className = 'theme-card-name';
        name.textContent = theme.icon + ' ' + theme.name;
        card.appendChild(preview);
        card.appendChild(name);
        card.onclick = () => {
            applyTheme(theme.id);
            grid.querySelectorAll('.theme-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
        };
        grid.appendChild(card);
    });
    document.getElementById('themeModal').classList.add('show');
}

// ============================================================
// Progress Persistence
// ============================================================

function loadProgress() {
    const saved = localStorage.getItem('gangetabelProgress');
    if (saved) {
        const p = JSON.parse(saved);
        correctCount = p.correctCount || 0;
        wrongCount = p.wrongCount || 0;
        stars = p.stars || 0;
        streak = p.streak || 0;
        bestStreak = p.bestStreak || 0;
        bestTimeScore = p.bestTimeScore || 0;
        modesPlayed = p.modesPlayed || [];
        divisionCorrect = p.divisionCorrect || 0;
        mixedCorrect = p.mixedCorrect || 0;
        dailiesCompleted = p.dailiesCompleted || 0;
        duelsWon = p.duelsWon || 0;
        document.getElementById('correct').textContent = correctCount;
        document.getElementById('wrong').textContent = wrongCount;
        updateStarsDisplay();
        updateStreakDisplay();
    }
    // Load weaknesses
    const ws = localStorage.getItem('gangespil_weaknesses');
    if (ws) weaknesses = JSON.parse(ws);
    // Load achievements
    const ac = localStorage.getItem('gangespil_achievements');
    if (ac) unlockedAchievements = JSON.parse(ac);
    // Load sound setting
    const snd = localStorage.getItem('gangespil_sound');
    if (snd !== null) {
        soundEnabled = JSON.parse(snd);
        document.getElementById('soundBtn').textContent = soundEnabled ? '🔊' : '🔇';
    }
}

function saveProgress() {
    const progress = {
        correctCount, wrongCount, stars, streak, bestStreak,
        bestTimeScore, modesPlayed, divisionCorrect, mixedCorrect,
        dailiesCompleted, duelsWon
    };
    localStorage.setItem('gangetabelProgress', JSON.stringify(progress));
    localStorage.setItem('gangespil_weaknesses', JSON.stringify(weaknesses));
    localStorage.setItem('gangespil_achievements', JSON.stringify(unlockedAchievements));
    scheduleSyncToCloud();
}

function resetProgress() {
    if (confirm('Er du sikker på, at du vil nulstille alle fremskridt?')) {
        correctCount = 0;
        wrongCount = 0;
        stars = 0;
        streak = 0;
        bestStreak = 0;
        bestTimeScore = 0;
        modesPlayed = [];
        divisionCorrect = 0;
        mixedCorrect = 0;
        dailiesCompleted = 0;
        duelsWon = 0;
        weaknesses = {};
        unlockedAchievements = [];
        document.getElementById('correct').textContent = 0;
        document.getElementById('wrong').textContent = 0;
        updateStarsDisplay();
        updateStreakDisplay();
        saveProgress();
    }
}

// ============================================================
// Stars Display
// ============================================================

function updateStarsDisplay() {
    const container = document.getElementById('starsContainer');
    const label = document.createElement('div');
    label.className = 'stars-label';
    label.textContent = 'Stjerner:';
    container.innerHTML = '';
    container.appendChild(label);
    for (let i = 0; i < stars; i++) {
        const star = document.createElement('span');
        star.className = 'star';
        star.textContent = '⭐';
        container.appendChild(star);
    }
}

// ============================================================
// Streak Display
// ============================================================

function updateStreakDisplay() {
    document.getElementById('streakCount').textContent = streak;
    document.getElementById('bestStreakCount').textContent = bestStreak;
    const fire = document.getElementById('streakFire');
    if (streak === 0) {
        fire.textContent = '';
    } else if (streak < 5) {
        fire.textContent = '🔥';
    } else if (streak < 10) {
        fire.textContent = '🔥🔥';
    } else if (streak < 25) {
        fire.textContent = '🔥🔥🔥';
    } else {
        fire.textContent = '🔥🔥🔥🔥';
    }
}

// ============================================================
// Weakness Tracking
// ============================================================

function getProblemKey(mode, a, b) {
    if (mode === 'multiplication' || mode === 'addition') {
        return `${mode}:${Math.min(a, b)}:${Math.max(a, b)}`;
    }
    return `${mode}:${a}:${b}`;
}

function recordProblem(mode, a, b, correct) {
    const key = getProblemKey(mode, a, b);
    if (!weaknesses[key]) {
        weaknesses[key] = { correct: 0, wrong: 0, lastAttempt: Date.now() };
    }
    if (correct) {
        weaknesses[key].correct++;
    } else {
        weaknesses[key].wrong++;
    }
    weaknesses[key].lastAttempt = Date.now();
}

function getWeakProblems(mode) {
    const weak = [];
    for (const [key, data] of Object.entries(weaknesses)) {
        if (!key.startsWith(mode + ':')) continue;
        const total = data.correct + data.wrong;
        if (total >= 3 && data.wrong / total > 0.4) {
            const parts = key.split(':');
            weak.push({ a: parseInt(parts[1]), b: parseInt(parts[2]), errorRate: data.wrong / total });
        }
    }
    weak.sort((x, y) => y.errorRate - x.errorRate);
    return weak;
}

function tryWeakQuestion(mode) {
    if (Math.random() > 0.3) return false;
    const weak = getWeakProblems(mode);
    if (weak.length === 0) return false;
    const pick = weak[Math.floor(Math.random() * Math.min(weak.length, 5))];
    num1 = pick.a;
    num2 = pick.b;
    // Randomly swap for commutative operations
    if ((mode === 'multiplication' || mode === 'addition') && Math.random() > 0.5) {
        [num1, num2] = [num2, num1];
    }
    switch (mode) {
        case 'multiplication': correctAnswer = num1 * num2; break;
        case 'addition': correctAnswer = num1 + num2; break;
        case 'subtraction': correctAnswer = num1 - num2; break;
        case 'division': correctAnswer = num1 / num2; break;
    }
    return true;
}

// ============================================================
// Mode Switching
// ============================================================

function switchMode(mode) {
    gameMode = mode;

    // Track modes played
    if (!modesPlayed.includes(mode)) {
        modesPlayed.push(mode);
        saveProgress();
    }

    // Update active button
    document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`.mode-btn[data-mode="${mode}"]`);
    if (activeBtn) activeBtn.classList.add('active');

    // Update title and operator
    document.getElementById('gameTitle').textContent = modeTitles[mode];
    document.getElementById('operator').textContent = modeOperators[mode];

    // Show/hide lock controls (only for multiplication and division)
    const showLock = mode === 'multiplication' || mode === 'division';
    document.getElementById('lockControls').style.display = showLock ? 'flex' : 'none';

    // Show/hide helper tables (only for multiplication)
    document.getElementById('toggleTablesSection').style.display = mode === 'multiplication' ? 'block' : 'none';
    document.getElementById('tablesContainer').classList.add('hidden');

    // Show/hide difficulty selector (only for addition/subtraction)
    const showDiff = mode === 'addition' || mode === 'subtraction';
    document.getElementById('difficultySelector').style.display = showDiff ? 'flex' : 'none';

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

function setDifficulty(level) {
    difficultyLevel = level;
    document.querySelectorAll('.diff-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`.diff-btn[data-level="${level}"]`).classList.add('active');
    generateQuestion();
    document.getElementById('answer').focus();
}

// ============================================================
// Question Generation
// ============================================================

function generateQuestion() {
    const effectiveMode = (gameMode === 'mixed') ? pickRandomMode() : gameMode;

    // Try weakness-based question first (not in special modes for fairness)
    if (!specialMode && effectiveMode !== 'mixed') {
        if (tryWeakQuestion(effectiveMode)) {
            updateQuestionDisplay(effectiveMode);
            return;
        }
    }

    switch (effectiveMode) {
        case 'multiplication': generateMultiplicationQuestion(); break;
        case 'addition': generateAdditionQuestion(); break;
        case 'subtraction': generateSubtractionQuestion(); break;
        case 'division': generateDivisionQuestion(); break;
    }

    updateQuestionDisplay(effectiveMode);
}

function updateQuestionDisplay(effectiveMode) {
    const op = modeOperators[effectiveMode] || modeOperators[gameMode];
    document.getElementById('operator').textContent = op;
    document.getElementById('num1').textContent = num1;
    document.getElementById('answer').value = '';

    if (gameMode === 'addition' && difficultyLevel === 4) {
        document.getElementById('num2').textContent = '?';
        document.getElementById('questionSuffix').textContent = '= 10';
    } else {
        document.getElementById('num2').textContent = num2;
        document.getElementById('questionSuffix').textContent = '= ?';
    }

    if (effectiveMode === 'multiplication') {
        displayTables();
    }
}

function pickRandomMode() {
    const modes = ['multiplication', 'addition', 'subtraction', 'division'];
    return modes[Math.floor(Math.random() * modes.length)];
}

function generateMultiplicationQuestion() {
    const lock1 = document.getElementById('lockNum1').checked;
    const lock2 = document.getElementById('lockNum2').checked;

    num1 = lock1 ? (parseInt(document.getElementById('lockValue1').value) || 7) : Math.floor(Math.random() * 10) + 1;
    num2 = lock2 ? (parseInt(document.getElementById('lockValue2').value) || 7) : Math.floor(Math.random() * 10) + 1;
    correctAnswer = num1 * num2;
}

function generateAdditionQuestion() {
    if (difficultyLevel === 1) {
        num1 = Math.floor(Math.random() * 9) + 1;
        const maxNum2 = 10 - num1;
        num2 = Math.floor(Math.random() * maxNum2) + 1;
    } else if (difficultyLevel === 2) {
        num1 = Math.floor(Math.random() * 10) + 1;
        num2 = Math.floor(Math.random() * 10) + 1;
    } else if (difficultyLevel === 3) {
        num1 = Math.floor(Math.random() * 19) + 1;
        const maxNum2 = Math.min(19, 20 - num1);
        num2 = Math.floor(Math.random() * maxNum2) + 1;
    } else if (difficultyLevel === 4) {
        num1 = Math.floor(Math.random() * 9) + 1;
        num2 = 10 - num1;
    }
    correctAnswer = (difficultyLevel === 4) ? 10 - num1 : num1 + num2;
}

function generateSubtractionQuestion() {
    if (difficultyLevel === 1) {
        num1 = Math.floor(Math.random() * 10) + 1;
        num2 = Math.floor(Math.random() * num1) + 1;
    } else if (difficultyLevel === 2) {
        num2 = Math.floor(Math.random() * 10) + 1;
        num1 = num2 + Math.floor(Math.random() * 10);
        num1 = Math.min(num1, 20);
    } else {
        num1 = Math.floor(Math.random() * 20) + 1;
        num2 = Math.floor(Math.random() * num1) + 1;
    }
    correctAnswer = num1 - num2;
}

function generateDivisionQuestion() {
    const lock1 = document.getElementById('lockNum1').checked;
    const lock2 = document.getElementById('lockNum2').checked;

    // Generate as multiplication then reverse: dividend ÷ divisor = quotient
    let divisor, quotient;
    if (lock2) {
        divisor = parseInt(document.getElementById('lockValue2').value) || 2;
    } else {
        divisor = Math.floor(Math.random() * 9) + 2; // 2-10
    }
    if (lock1) {
        quotient = parseInt(document.getElementById('lockValue1').value) || 5;
    } else {
        quotient = Math.floor(Math.random() * 10) + 1; // 1-10
    }

    num1 = divisor * quotient; // dividend
    num2 = divisor;
    correctAnswer = quotient;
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

// ============================================================
// Answer Checking
// ============================================================

function checkAnswer() {
    const userAnswer = parseInt(document.getElementById('answer').value);
    if (isNaN(userAnswer)) return;

    // Determine effective mode for tracking
    const effectiveMode = gameMode;

    const isCorrect = userAnswer === correctAnswer;

    // Record weakness data
    if (gameMode !== 'mixed') {
        recordProblem(gameMode, num1, num2, isCorrect);
    }

    if (specialMode === 'duel') {
        handleDuelAnswer(isCorrect);
        return;
    }

    if (specialMode === 'daily') {
        handleDailyAnswer(isCorrect);
        return;
    }

    const modal = document.getElementById('feedbackModal');
    const modalContent = document.getElementById('modalContent');
    const modalMessage = document.getElementById('modalMessage');
    const modalImage = document.getElementById('modalImage');

    if (isCorrect) {
        modalContent.className = 'modal-content correct';
        modalMessage.textContent = correctMessages[Math.floor(Math.random() * correctMessages.length)];
        const rightImageNum = Math.floor(Math.random() * 4) + 1;
        modalImage.src = `right${rightImageNum}.jpg`;
        modalImage.alt = 'Rigtigt!';

        // Update streak
        streak++;
        if (streak > bestStreak) bestStreak = streak;
        updateStreakDisplay();
        playStreakSound();

        if (!specialMode) {
            correctCount++;
            document.getElementById('correct').textContent = correctCount;

            // Track mode-specific counters
            if (effectiveMode === 'division') divisionCorrect++;
            if (effectiveMode === 'mixed') mixedCorrect++;

            if (correctCount % 10 === 0) {
                stars++;
                updateStarsDisplay();
                playStarSound();
            }
        }

        if (specialMode === 'time') {
            timeScore++;
        }

        playCorrectSound();
        saveProgress();

        // Don't show modal in time challenge - keep going fast
        if (specialMode === 'time') {
            generateQuestion();
            document.getElementById('answer').focus();
            return;
        }

        document.getElementById('answer').blur();
        modal.classList.add('show');
        createFireworks();
        checkAchievements();
    } else {
        modalContent.className = 'modal-content wrong';

        // Show the correct answer in the message
        const wrongMsg = wrongMessages[Math.floor(Math.random() * wrongMessages.length)];
        modalMessage.textContent = wrongMsg;

        const wrongImageNum = Math.floor(Math.random() * 4) + 1;
        modalImage.src = `wrong${wrongImageNum}.jpg`;
        modalImage.alt = 'Forkert!';

        streak = 0;
        updateStreakDisplay();

        if (!specialMode) {
            wrongCount++;
            document.getElementById('wrong').textContent = wrongCount;
        }

        playWrongSound();
        saveProgress();

        if (specialMode === 'time') {
            // In time mode, show correct answer briefly then continue
            generateQuestion();
            document.getElementById('answer').focus();
            return;
        }

        document.getElementById('answer').blur();
        modal.classList.add('show');
    }
}

// ============================================================
// Modal Management
// ============================================================

function closeModal() {
    const modal = document.getElementById('feedbackModal');
    modal.classList.remove('show');

    fireworkTimeouts.forEach(timeout => clearTimeout(timeout));
    fireworkTimeouts = [];
    document.querySelectorAll('.firework').forEach(fw => fw.remove());

    if (document.getElementById('modalContent').classList.contains('correct')) {
        generateQuestion();
        document.getElementById('answer').focus();
    } else {
        document.getElementById('answer').select();
    }
}

// ============================================================
// Fireworks
// ============================================================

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
                setTimeout(() => particle.remove(), 2500);
            }
        }, i * 300);

        fireworkTimeouts.push(timeoutId);
    }
}

// ============================================================
// Time Challenge
// ============================================================

function startTimeChallenge() {
    specialMode = 'time';
    timeScore = 0;
    timerSeconds = 60;
    streak = 0;
    updateStreakDisplay();

    // Hide normal UI elements
    document.getElementById('modeSelector').style.display = 'flex';
    document.getElementById('specialModes').style.display = 'none';
    document.getElementById('scoreSection').style.display = 'none';
    document.getElementById('starsContainer').style.display = 'none';
    document.getElementById('resetSection').style.display = 'none';

    // Show timer
    document.getElementById('timerBar').style.display = 'block';
    document.getElementById('timerSeconds').textContent = '60';
    document.getElementById('timerFill').style.width = '100%';
    document.getElementById('timerFill').className = 'timer-fill';

    generateQuestion();
    document.getElementById('answer').focus();

    // Start countdown
    timerInterval = setInterval(() => {
        timerSeconds--;
        document.getElementById('timerSeconds').textContent = timerSeconds;
        document.getElementById('timerFill').style.width = ((timerSeconds / 60) * 100) + '%';

        if (timerSeconds <= 10) {
            document.getElementById('timerFill').className = 'timer-fill danger';
        } else if (timerSeconds <= 20) {
            document.getElementById('timerFill').className = 'timer-fill warning';
        }

        if (timerSeconds <= 0) {
            endTimeChallenge();
        }
    }, 1000);
}

function endTimeChallenge() {
    clearInterval(timerInterval);
    timerInterval = null;

    const isNewBest = timeScore > bestTimeScore;
    if (isNewBest) {
        bestTimeScore = timeScore;
        saveProgress();
    }

    document.getElementById('timeResultScore').textContent = timeScore;
    document.getElementById('timeResultBest').textContent = isNewBest
        ? '🎉 Ny rekord!'
        : `Personlig rekord: ${bestTimeScore}`;

    document.getElementById('timeResultModal').classList.add('show');

    // Submit to leaderboard
    if (playerName) {
        apiPost('gangespil_scores', {
            playerName,
            score: timeScore,
            type: 'time_challenge',
            mode: gameMode,
            date: new Date().toISOString()
        });
    }

    checkAchievements();
}

function closeTimeResultModal() {
    document.getElementById('timeResultModal').classList.remove('show');
    startTimeChallenge(); // Play again
}

// ============================================================
// Daily Challenge
// ============================================================

function seededRandom(seed) {
    let s = seed;
    return function () {
        s = (s * 1664525 + 1013904223) & 0xFFFFFFFF;
        return (s >>> 0) / 0xFFFFFFFF;
    };
}

function getDailySeed() {
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
    let hash = 0;
    for (let i = 0; i < dateStr.length; i++) {
        hash = ((hash << 5) - hash) + dateStr.charCodeAt(i);
        hash = hash & hash;
    }
    return Math.abs(hash);
}

function generateDailyQuestions() {
    const seed = getDailySeed();
    const rng = seededRandom(seed);
    const questions = [];
    const ops = ['multiplication', 'addition', 'subtraction', 'division'];

    for (let i = 0; i < 10; i++) {
        const op = ops[Math.floor(rng() * ops.length)];
        let a, b, answer;

        switch (op) {
            case 'multiplication':
                a = Math.floor(rng() * 10) + 1;
                b = Math.floor(rng() * 10) + 1;
                answer = a * b;
                break;
            case 'addition':
                a = Math.floor(rng() * 10) + 1;
                b = Math.floor(rng() * 10) + 1;
                answer = a + b;
                break;
            case 'subtraction':
                b = Math.floor(rng() * 10) + 1;
                a = b + Math.floor(rng() * 10) + 1;
                answer = a - b;
                break;
            case 'division':
                b = Math.floor(rng() * 9) + 2;
                answer = Math.floor(rng() * 10) + 1;
                a = b * answer;
                break;
        }

        questions.push({ num1: a, num2: b, op, answer, operator: modeOperators[op] });
    }

    return questions;
}

function startDailyChallenge() {
    specialMode = 'daily';
    dailyQuestions = generateDailyQuestions();
    dailyIndex = 0;
    dailyCorrect = 0;
    dailyStartTime = Date.now();

    // Hide normal UI
    document.getElementById('modeSelector').style.display = 'none';
    document.getElementById('specialModes').style.display = 'none';
    document.getElementById('difficultySelector').style.display = 'none';
    document.getElementById('lockControls').style.display = 'none';
    document.getElementById('scoreSection').style.display = 'none';
    document.getElementById('starsContainer').style.display = 'none';
    document.getElementById('resetSection').style.display = 'none';
    document.getElementById('toggleTablesSection').style.display = 'none';
    document.getElementById('timerBar').style.display = 'none';

    document.getElementById('gameTitle').textContent = '📅 Daglig udfordring - spørgsmål 1/10';

    showDailyQuestion();
    document.getElementById('answer').focus();
}

function showDailyQuestion() {
    if (dailyIndex >= dailyQuestions.length) {
        endDailyChallenge();
        return;
    }
    const q = dailyQuestions[dailyIndex];
    num1 = q.num1;
    num2 = q.num2;
    correctAnswer = q.answer;

    document.getElementById('num1').textContent = num1;
    document.getElementById('operator').textContent = q.operator;
    document.getElementById('num2').textContent = num2;
    document.getElementById('questionSuffix').textContent = '= ?';
    document.getElementById('answer').value = '';
    document.getElementById('gameTitle').textContent = `📅 Daglig udfordring - spørgsmål ${dailyIndex + 1}/10`;
}

function handleDailyAnswer(isCorrect) {
    if (isCorrect) {
        dailyCorrect++;
        playCorrectSound();
    } else {
        playWrongSound();
    }
    dailyIndex++;

    if (dailyIndex >= dailyQuestions.length) {
        endDailyChallenge();
    } else {
        showDailyQuestion();
        document.getElementById('answer').focus();
    }
}

function endDailyChallenge() {
    const elapsed = Math.round((Date.now() - dailyStartTime) / 1000);
    dailiesCompleted++;
    saveProgress();

    const content = document.getElementById('dailyResultContent');
    content.innerHTML = `
        <div class="daily-score-big">${dailyCorrect}/10</div>
        <div class="daily-detail">Tid: ${elapsed} sekunder</div>
        <div class="daily-detail">${dailyCorrect >= 8 ? 'Fantastisk! 🌟' : dailyCorrect >= 5 ? 'Godt klaret! 👍' : 'Øv mere i morgen! 💪'}</div>
    `;
    document.getElementById('dailyResultModal').classList.add('show');

    // Submit to leaderboard
    if (playerName) {
        apiPost('gangespil_scores', {
            playerName,
            score: dailyCorrect,
            time: elapsed,
            type: 'daily',
            date: new Date().toISOString().split('T')[0]
        });
    }

    checkAchievements();
}

// ============================================================
// Duel Mode
// ============================================================

function startDuel() {
    document.getElementById('duelNameInput1').value = '';
    document.getElementById('duelNameInput2').value = '';
    document.getElementById('duelSetupModal').classList.add('show');
    document.getElementById('duelNameInput1').focus();
}

function beginDuel() {
    const name1 = document.getElementById('duelNameInput1').value.trim() || 'Spiller 1';
    const name2 = document.getElementById('duelNameInput2').value.trim() || 'Spiller 2';
    duelPlayers = [name1, name2];
    duelScores = [0, 0];
    duelCurrentPlayer = 0;
    duelRound = 1;
    specialMode = 'duel';

    document.getElementById('duelSetupModal').classList.remove('show');

    // Hide normal UI
    document.getElementById('modeSelector').style.display = 'flex';
    document.getElementById('specialModes').style.display = 'none';
    document.getElementById('scoreSection').style.display = 'none';
    document.getElementById('starsContainer').style.display = 'none';
    document.getElementById('resetSection').style.display = 'none';
    document.getElementById('timerBar').style.display = 'none';

    // Show duel scoreboard
    document.getElementById('duelScoreboard').style.display = 'flex';
    document.getElementById('duelName1').textContent = name1;
    document.getElementById('duelName2').textContent = name2;
    document.getElementById('duelScore1').textContent = '0';
    document.getElementById('duelScore2').textContent = '0';
    document.getElementById('duelRound').textContent = '1';

    document.getElementById('gameTitle').textContent = `⚔️ ${name1}s tur`;
    updateDuelActivePlayer();

    generateQuestion();
    document.getElementById('answer').focus();
}

function updateDuelActivePlayer() {
    document.getElementById('duelPlayer1').classList.toggle('active', duelCurrentPlayer === 0);
    document.getElementById('duelPlayer2').classList.toggle('active', duelCurrentPlayer === 1);
}

function handleDuelAnswer(isCorrect) {
    if (isCorrect) {
        duelScores[duelCurrentPlayer]++;
        playCorrectSound();
    } else {
        playWrongSound();
    }

    document.getElementById('duelScore1').textContent = duelScores[0];
    document.getElementById('duelScore2').textContent = duelScores[1];

    // Switch player
    if (duelCurrentPlayer === 0) {
        duelCurrentPlayer = 1;
    } else {
        duelCurrentPlayer = 0;
        duelRound++;
        document.getElementById('duelRound').textContent = Math.min(duelRound, duelTotalRounds);
    }

    if (duelRound > duelTotalRounds) {
        endDuel();
        return;
    }

    // Show turn transition
    document.getElementById('duelTurnTitle').textContent = `🎮 ${duelPlayers[duelCurrentPlayer]}`;
    document.getElementById('duelTurnMessage').textContent = 'Din tur! Giv telefonen videre.';
    document.getElementById('duelTurnModal').classList.add('show');
}

function continueDuelTurn() {
    document.getElementById('duelTurnModal').classList.remove('show');
    updateDuelActivePlayer();
    document.getElementById('gameTitle').textContent = `⚔️ ${duelPlayers[duelCurrentPlayer]}s tur`;
    generateQuestion();
    document.getElementById('answer').focus();
}

function endDuel() {
    const scores = document.getElementById('duelFinalScores');
    let winnerText;
    if (duelScores[0] > duelScores[1]) {
        winnerText = `🏆 ${duelPlayers[0]} vinder!`;
        duelsWon++;
    } else if (duelScores[1] > duelScores[0]) {
        winnerText = `🏆 ${duelPlayers[1]} vinder!`;
        duelsWon++;
    } else {
        winnerText = '🤝 Uafgjort!';
    }

    scores.innerHTML = `
        <div class="duel-winner">${winnerText}</div>
        <div class="duel-final-player"><span>${duelPlayers[0]}</span><span>${duelScores[0]}/${duelTotalRounds}</span></div>
        <div class="duel-final-player"><span>${duelPlayers[1]}</span><span>${duelScores[1]}/${duelTotalRounds}</span></div>
    `;

    saveProgress();
    document.getElementById('duelResultModal').classList.add('show');
    checkAchievements();
}

// ============================================================
// Exit Special Mode
// ============================================================

function exitSpecialMode() {
    // Close any open modals
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('show'));

    // Clear timer if running
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }

    specialMode = null;

    // Restore normal UI
    document.getElementById('modeSelector').style.display = 'flex';
    document.getElementById('specialModes').style.display = 'flex';
    document.getElementById('scoreSection').style.display = '';
    document.getElementById('starsContainer').style.display = '';
    document.getElementById('resetSection').style.display = '';
    document.getElementById('timerBar').style.display = 'none';
    document.getElementById('duelScoreboard').style.display = 'none';

    // Re-apply current mode
    switchMode(gameMode);
}

// ============================================================
// Achievements
// ============================================================

function checkAchievements() {
    const stats = {
        totalCorrect: correctCount,
        bestStreak,
        stars,
        bestTimeScore,
        modesPlayed,
        duelsWon,
        dailiesCompleted,
        divisionCorrect,
        mixedCorrect
    };

    const checks = {
        'first_correct': stats.totalCorrect >= 1,
        'ten_correct': stats.totalCorrect >= 10,
        'fifty_correct': stats.totalCorrect >= 50,
        'hundred_correct': stats.totalCorrect >= 100,
        'five_hundred': stats.totalCorrect >= 500,
        'streak_5': stats.bestStreak >= 5,
        'streak_10': stats.bestStreak >= 10,
        'streak_25': stats.bestStreak >= 25,
        'streak_50': stats.bestStreak >= 50,
        'first_star': stats.stars >= 1,
        'five_stars': stats.stars >= 5,
        'ten_stars': stats.stars >= 10,
        'speed_10': stats.bestTimeScore >= 10,
        'speed_20': stats.bestTimeScore >= 20,
        'duel_winner': stats.duelsWon >= 1,
        'daily_done': stats.dailiesCompleted >= 1,
        'all_modes': stats.modesPlayed.length >= 5,
        'division_master': stats.divisionCorrect >= 20,
        'mixed_master': stats.mixedCorrect >= 30,
    };

    for (const [id, condition] of Object.entries(checks)) {
        if (condition && !unlockedAchievements.includes(id)) {
            unlockAchievement(id);
        }
    }
}

function unlockAchievement(id) {
    unlockedAchievements.push(id);
    saveProgress();

    const achievement = ACHIEVEMENTS.find(a => a.id === id);
    if (!achievement) return;

    playAchievementSound();

    // Show toast
    document.getElementById('achievementToastIcon').textContent = achievement.icon;
    document.getElementById('achievementToastTitle').textContent = achievement.name;
    document.getElementById('achievementToastDesc').textContent = achievement.desc;

    const toast = document.getElementById('achievementToast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

function showAchievements() {
    const grid = document.getElementById('achievementGrid');
    grid.innerHTML = '';
    ACHIEVEMENTS.forEach(a => {
        const card = document.createElement('div');
        card.className = 'achievement-card' + (unlockedAchievements.includes(a.id) ? '' : ' locked');
        card.innerHTML = `
            <span class="achievement-card-icon">${a.icon}</span>
            <div class="achievement-card-name">${a.name}</div>
            <div class="achievement-card-desc">${a.desc}</div>
        `;
        grid.appendChild(card);
    });
    document.getElementById('achievementModal').classList.add('show');
}

// ============================================================
// Leaderboard
// ============================================================

async function showLeaderboard() {
    document.getElementById('leaderboardModal').classList.add('show');
    showLeaderboardTab('time');
}

async function showLeaderboardTab(tab) {
    // Update tab buttons
    document.querySelectorAll('.lb-tab').forEach(t => t.classList.remove('active'));
    document.querySelector(`.lb-tab[data-tab="${tab}"]`).classList.add('active');

    const list = document.getElementById('leaderboardList');
    list.innerHTML = '<div class="leaderboard-loading">Henter...</div>';

    const data = await apiGet('gangespil_scores');
    const filtered = data.filter(d => d.type === (tab === 'time' ? 'time_challenge' : 'daily'));

    // Sort by score descending
    filtered.sort((a, b) => (b.score || 0) - (a.score || 0));

    if (filtered.length === 0) {
        list.innerHTML = '<div class="leaderboard-loading">Ingen resultater endnu. Spil en runde!</div>';
        return;
    }

    list.innerHTML = '';
    filtered.slice(0, 20).forEach((entry, i) => {
        const el = document.createElement('div');
        el.className = 'leaderboard-entry';
        const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}.`;
        el.innerHTML = `
            <span class="leaderboard-rank">${medal}</span>
            <span class="leaderboard-name">${entry.playerName || 'Anonym'}</span>
            <span class="leaderboard-score">${entry.score}${tab === 'daily' ? '/10' : ''}</span>
        `;
        list.appendChild(el);
    });
}

// ============================================================
// Parent Dashboard
// ============================================================

function showParentDashboard() {
    const dashboard = document.getElementById('parentDashboard');
    const total = correctCount + wrongCount;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    let html = '<div class="parent-section"><h3>Overordnet statistik</h3>';
    html += `<div class="parent-stat"><span>Rigtige svar:</span><span>${correctCount}</span></div>`;
    html += `<div class="parent-stat"><span>Forkerte svar:</span><span>${wrongCount}</span></div>`;
    html += `<div class="parent-stat"><span>Træfsikkerhed:</span><span>${accuracy}%</span></div>`;
    html += `<div class="parent-stat"><span>Stjerner:</span><span>${stars}</span></div>`;
    html += `<div class="parent-stat"><span>Bedste stribe:</span><span>${bestStreak}</span></div>`;
    html += `<div class="parent-stat"><span>Bedste tidsudfordring:</span><span>${bestTimeScore}</span></div>`;
    html += `<div class="parent-stat"><span>Daglige udfordringer:</span><span>${dailiesCompleted}</span></div>`;
    html += `<div class="parent-stat"><span>Dueller vundet:</span><span>${duelsWon}</span></div>`;
    html += `<div class="parent-stat"><span>Præstationer:</span><span>${unlockedAchievements.length}/${ACHIEVEMENTS.length}</span></div>`;
    html += '</div>';

    // Per-table accuracy for multiplication
    html += '<div class="parent-section"><h3>Gangetabel-oversigt</h3>';
    for (let t = 1; t <= 10; t++) {
        let tableCorrect = 0, tableWrong = 0;
        for (const [key, data] of Object.entries(weaknesses)) {
            if (!key.startsWith('multiplication:')) continue;
            const parts = key.split(':');
            const a = parseInt(parts[1]), b = parseInt(parts[2]);
            if (a === t || b === t) {
                tableCorrect += data.correct;
                tableWrong += data.wrong;
            }
        }
        const tableTotal = tableCorrect + tableWrong;
        const tableAcc = tableTotal > 0 ? Math.round((tableCorrect / tableTotal) * 100) : -1;
        const barClass = tableAcc < 0 ? '' : tableAcc < 60 ? 'weak' : tableAcc < 80 ? 'medium' : '';
        html += `<div class="parent-bar-container">
            <div class="parent-bar-label">${t}-tabellen: ${tableAcc >= 0 ? tableAcc + '%' : 'Ikke prøvet'} (${tableTotal} forsøg)</div>
            <div class="parent-bar"><div class="parent-bar-fill ${barClass}" style="width: ${tableAcc >= 0 ? tableAcc : 0}%"></div></div>
        </div>`;
    }
    html += '</div>';

    // Most missed problems
    const allProblems = Object.entries(weaknesses)
        .map(([key, data]) => {
            const total = data.correct + data.wrong;
            return { key, ...data, total, errorRate: total > 0 ? data.wrong / total : 0 };
        })
        .filter(p => p.total >= 2 && p.errorRate > 0.3)
        .sort((a, b) => b.errorRate - a.errorRate);

    if (allProblems.length > 0) {
        html += '<div class="parent-section"><h3>Sværeste opgaver</h3><ul class="parent-problem-list">';
        allProblems.slice(0, 8).forEach(p => {
            const parts = p.key.split(':');
            const mode = parts[0];
            const a = parts[1], b = parts[2];
            const op = modeOperators[mode] || '?';
            html += `<li><span>${a} ${op} ${b}</span><span>${Math.round(p.errorRate * 100)}% forkert (${p.total} forsøg)</span></li>`;
        });
        html += '</ul></div>';
    }

    // Strongest areas
    const strongProblems = Object.entries(weaknesses)
        .map(([key, data]) => {
            const total = data.correct + data.wrong;
            return { key, ...data, total, successRate: total > 0 ? data.correct / total : 0 };
        })
        .filter(p => p.total >= 3 && p.successRate >= 0.9)
        .sort((a, b) => b.total - a.total);

    if (strongProblems.length > 0) {
        html += '<div class="parent-section"><h3>Stærkeste områder</h3><ul class="parent-problem-list">';
        strongProblems.slice(0, 8).forEach(p => {
            const parts = p.key.split(':');
            const op = modeOperators[parts[0]] || '?';
            html += `<li><span>${parts[1]} ${op} ${parts[2]}</span><span>${Math.round(p.successRate * 100)}% rigtig (${p.total} forsøg)</span></li>`;
        });
        html += '</ul></div>';
    }

    dashboard.innerHTML = html;
    document.getElementById('parentModal').classList.add('show');
}

// ============================================================
// Helper Tables Toggle
// ============================================================

function toggleTables() {
    document.getElementById('tablesContainer').classList.toggle('hidden');
}

// ============================================================
// Event Listeners
// ============================================================

// Lock controls
document.getElementById('lockNum1').addEventListener('change', function () {
    document.getElementById('lockValue1').disabled = !this.checked;
    if (this.checked) generateQuestion();
});

document.getElementById('lockNum2').addEventListener('change', function () {
    document.getElementById('lockValue2').disabled = !this.checked;
    if (this.checked) generateQuestion();
});

document.getElementById('lockValue1').addEventListener('change', generateQuestion);
document.getElementById('lockValue2').addEventListener('change', generateQuestion);

// Enter key to submit
document.getElementById('answer').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        // Don't submit if any modal is open
        if (document.querySelector('.modal.show')) return;
        e.preventDefault();
        checkAnswer();
    }
});

// Enter for player name modal
document.getElementById('playerNameInput').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') savePlayerName();
});

// Close modal when clicking outside
document.getElementById('feedbackModal').addEventListener('click', function (e) {
    if (e.target === this) closeModal();
});

// Close modals when clicking outside
['achievementModal', 'leaderboardModal', 'themeModal', 'playerModal', 'parentModal'].forEach(id => {
    document.getElementById(id).addEventListener('click', function (e) {
        if (e.target === this) this.classList.remove('show');
    });
});

// Close modal with Enter key
document.addEventListener('keydown', function (e) {
    const modal = document.getElementById('feedbackModal');
    const answerInput = document.getElementById('answer');
    if (e.key === 'Enter' && modal.classList.contains('show') && document.activeElement !== answerInput) {
        e.preventDefault();
        closeModal();
    }

    // Escape closes any modal
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.show').forEach(m => {
            if (m.id === 'feedbackModal') {
                closeModal();
            } else {
                m.classList.remove('show');
            }
        });
    }
});

// ============================================================
// Initialize
// ============================================================

loadPlayerName();
loadTheme();
loadProgress();
generateQuestion();
document.getElementById('answer').focus();
