// ============================================================
// Constants & Configuration
// ============================================================

const API_BASE = 'https://cruttelut.kaasfrich.dk/rest';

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
let currentOp = 'multiplication'; // operation of the question on screen
let currentFriends = false;       // is the question a 10'er-venner question?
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
let timeDeadline = 0;
let timeScore = 0;
let bestTimeScore = 0;

// Daily challenge state
let dailyQuestions = [];
let dailyIndex = 0;
let dailyCorrect = 0;
let dailyStartTime = 0;
let dailyDate = '';      // the date the running daily challenge belongs to
let lastDailyDate = '';  // last date a daily challenge was completed (YYYY-MM-DD)

// Duel state
let duelPlayers = ['', ''];
let duelScores = [0, 0];
let duelCurrentPlayer = 0;
let duelRound = 0;
let duelTotalRounds = 10;

// Weakness tracking
let weaknesses = {};

// Achievement tracking
let unlockedAchievements = [];
let modesPlayed = [];
let divisionCorrect = 0;
let mixedCorrect = 0;
let dailiesCompleted = 0;
let duelsWon = 0;
let resetAt = 0; // when progress was last reset; lets a reset win when devices sync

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

const OBJECT_ID_RE = /^[0-9a-f]{24}$/;
const enc = (o) => encodeURIComponent(JSON.stringify(o));

// Returns an array, or null if the request failed.
async function apiList(collection, { filter, sort, limit } = {}) {
    const params = [];
    if (filter) params.push(`filter=${enc(filter)}`);
    if (sort) params.push(`sort=${enc(sort)}`);
    if (limit) params.push(`limit=${limit}`);
    const query = params.length ? `?${params.join('&')}` : '';
    try {
        const res = await fetch(`${API_BASE}/${collection}${query}`);
        if (!res.ok) return null;
        const data = await res.json();
        return Array.isArray(data) ? data : null;
    } catch (e) { return null; }
}

// Returns { doc }, { missing: true } on 404, or { error: true }.
async function apiGetOne(collection, id) {
    try {
        const res = await fetch(`${API_BASE}/${collection}/${id}`);
        if (res.status === 404) return { missing: true };
        if (!res.ok) return { error: true };
        const doc = await res.json();
        return (doc && typeof doc === 'object') ? { doc } : { error: true };
    } catch (e) { return { error: true }; }
}

// Returns the new document's id, or null if the request failed.
// (The API answers a POST with { id } only - it does not echo the document.)
async function apiPost(collection, data) {
    try {
        const res = await fetch(`${API_BASE}/${collection}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) return null;
        const body = await res.json();
        return (body && typeof body.id === 'string' && OBJECT_ID_RE.test(body.id)) ? body.id : null;
    } catch (e) { return null; }
}

// Returns true if the document was replaced.
async function apiPut(collection, id, data) {
    try {
        const res = await fetch(`${API_BASE}/${collection}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return res.ok;
    } catch (e) { return false; }
}

// ============================================================
// Player Profile & Cloud Sync
// ============================================================

const COUNTER_KEYS = [
    'correctCount', 'wrongCount', 'stars', 'bestStreak', 'bestTimeScore',
    'divisionCorrect', 'mixedCorrect', 'dailiesCompleted', 'duelsWon'
];
const GAME_MODES = ['multiplication', 'addition', 'subtraction', 'division', 'mixed'];
const PROBLEM_KEY_RE = /^[a-z0-9]+:\d{1,3}:\d{1,3}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

let cloudPlayerId = null; // MongoDB _id for current player
let syncTimeout = null;
let syncChain = Promise.resolve();

function readJson(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
    } catch (e) { return fallback; }
}

function toCount(v) {
    return (typeof v === 'number' && Number.isFinite(v) && v > 0) ? Math.floor(v) : 0;
}

function sanitizeWeaknesses(raw) {
    const out = {};
    if (!raw || typeof raw !== 'object') return out;
    for (const [key, d] of Object.entries(raw)) {
        if (!PROBLEM_KEY_RE.test(key) || !d || typeof d !== 'object') continue;
        out[key] = { correct: toCount(d.correct), wrong: toCount(d.wrong), lastAttempt: toCount(d.lastAttempt) };
    }
    return out;
}

// Profiles come from localStorage or from a public, unauthenticated API,
// so never trust their shape.
function sanitizeProfile(raw) {
    const src = (raw && typeof raw === 'object') ? raw : {};
    const profile = {};
    COUNTER_KEYS.forEach(k => { profile[k] = toCount(src[k]); });
    profile.streak = toCount(src.streak);
    profile.modesPlayed = Array.isArray(src.modesPlayed)
        ? GAME_MODES.filter(m => src.modesPlayed.includes(m)) : [];
    profile.achievements = Array.isArray(src.achievements)
        ? ACHIEVEMENTS.map(a => a.id).filter(id => src.achievements.includes(id)) : [];
    profile.weaknesses = sanitizeWeaknesses(src.weaknesses);
    profile.lastDailyDate = (typeof src.lastDailyDate === 'string' && DATE_RE.test(src.lastDailyDate))
        ? src.lastDailyDate : '';
    profile.resetAt = toCount(src.resetAt);
    return profile;
}

function emptyProfile() {
    return sanitizeProfile({});
}

function getLocalProfile() {
    return {
        correctCount, wrongCount, stars, bestStreak, bestTimeScore,
        divisionCorrect, mixedCorrect, dailiesCompleted, duelsWon,
        streak, modesPlayed, weaknesses, lastDailyDate, resetAt,
        achievements: unlockedAchievements
    };
}

function applyProfile(p, keepStreak) {
    correctCount = p.correctCount;
    wrongCount = p.wrongCount;
    stars = p.stars;
    bestStreak = p.bestStreak;
    bestTimeScore = p.bestTimeScore;
    divisionCorrect = p.divisionCorrect;
    mixedCorrect = p.mixedCorrect;
    dailiesCompleted = p.dailiesCompleted;
    duelsWon = p.duelsWon;
    modesPlayed = p.modesPlayed;
    weaknesses = p.weaknesses;
    unlockedAchievements = p.achievements;
    lastDailyDate = p.lastDailyDate;
    resetAt = p.resetAt;
    if (!keepStreak) streak = p.streak;

    document.getElementById('correct').textContent = correctCount;
    document.getElementById('wrong').textContent = wrongCount;
    updateStarsDisplay();
    updateStreakDisplay();
    saveLocal();
}

// Combine progress made on two devices. A newer "nulstil" wins outright;
// otherwise nothing that either side has earned is lost.
function mergeProfiles(local, cloud) {
    if (local.resetAt > cloud.resetAt) return local;
    if (cloud.resetAt > local.resetAt) return cloud;

    const merged = { streak: local.streak, resetAt: local.resetAt };
    COUNTER_KEYS.forEach(k => { merged[k] = Math.max(local[k], cloud[k]); });
    merged.modesPlayed = GAME_MODES.filter(m => local.modesPlayed.includes(m) || cloud.modesPlayed.includes(m));
    merged.achievements = ACHIEVEMENTS.map(a => a.id)
        .filter(id => local.achievements.includes(id) || cloud.achievements.includes(id));
    merged.lastDailyDate = local.lastDailyDate > cloud.lastDailyDate ? local.lastDailyDate : cloud.lastDailyDate;
    merged.weaknesses = {};
    const keys = new Set([...Object.keys(local.weaknesses), ...Object.keys(cloud.weaknesses)]);
    keys.forEach(key => {
        const a = local.weaknesses[key] || { correct: 0, wrong: 0, lastAttempt: 0 };
        const b = cloud.weaknesses[key] || { correct: 0, wrong: 0, lastAttempt: 0 };
        merged.weaknesses[key] = {
            correct: Math.max(a.correct, b.correct),
            wrong: Math.max(a.wrong, b.wrong),
            lastAttempt: Math.max(a.lastAttempt, b.lastAttempt)
        };
    });
    return merged;
}

function buildCloudProfile() {
    return {
        name: playerName,
        nameLower: playerName.toLowerCase(),
        ...getLocalProfile(),
        theme: currentTheme,
        lastUpdated: new Date().toISOString()
    };
}

// --- Players known on this device ---------------------------------
// The picker only lists players that have been used on this device;
// other players are found by typing their name.

function getKnownPlayers() {
    const list = readJson('gangespil_known_players', []);
    if (!Array.isArray(list)) return [];
    return list.filter(p => p && typeof p.name === 'string' && typeof p.id === 'string' && OBJECT_ID_RE.test(p.id));
}

function rememberPlayer(id, name) {
    const list = getKnownPlayers().filter(p => p.id !== id);
    list.push({ id, name });
    localStorage.setItem('gangespil_known_players', JSON.stringify(list));
}

function forgetPlayer(id) {
    const list = getKnownPlayers().filter(p => p.id !== id);
    localStorage.setItem('gangespil_known_players', JSON.stringify(list));
}

function setCloudPlayerId(id) {
    cloudPlayerId = id;
    localStorage.setItem('gangespil_player_id', id || '');
    if (id && playerName) rememberPlayer(id, playerName);
}

function loadPlayerName() {
    const saved = localStorage.getItem('gangespil_player');
    if (saved) {
        playerName = saved;
        document.getElementById('playerNameDisplay').textContent = playerName;
    }
    const id = localStorage.getItem('gangespil_player_id');
    cloudPlayerId = (id && OBJECT_ID_RE.test(id)) ? id : null;
}

// Returns the cloud document for a name, null if there is none,
// or undefined if the cloud could not be reached.
async function findCloudPlayer(name) {
    const matches = await apiList('gangespil_players', {
        filter: { $or: [{ nameLower: name.toLowerCase() }, { name }] },
        sort: { correctCount: -1 },
        limit: 1
    });
    if (matches === null) return undefined;
    const doc = matches[0];
    if (!doc || typeof doc._id !== 'string' || !OBJECT_ID_RE.test(doc._id)) return null;
    return doc;
}

// --- Sync ---------------------------------------------------------

// Fetch the cloud copy, merge it with local progress, and store the result.
// Merging first means a device with old data can never overwrite newer progress.
async function doSync() {
    if (!playerName) return false;
    const forName = playerName;
    let cloud = null;

    if (cloudPlayerId) {
        const r = await apiGetOne('gangespil_players', cloudPlayerId);
        if (r.error) return false;
        if (playerName !== forName) return false;
        if (r.missing) {
            forgetPlayer(cloudPlayerId);
            setCloudPlayerId(null);
        } else {
            cloud = r.doc;
        }
    }

    if (!cloudPlayerId) {
        const found = await findCloudPlayer(forName);
        if (found === undefined) return false;
        if (playerName !== forName) return false;
        if (found) {
            cloud = found;
            setCloudPlayerId(found._id);
        }
    }

    if (cloud) {
        applyProfile(mergeProfiles(getLocalProfile(), sanitizeProfile(cloud)), true);
    }

    if (cloudPlayerId) {
        return apiPut('gangespil_players', cloudPlayerId, buildCloudProfile());
    }

    const id = await apiPost('gangespil_players', buildCloudProfile());
    if (!id) return false;
    if (playerName === forName) setCloudPlayerId(id);
    return true;
}

// Syncs run one at a time, in order.
function syncToCloud() {
    if (syncTimeout) {
        clearTimeout(syncTimeout);
        syncTimeout = null;
    }
    syncChain = syncChain.then(doSync).catch(() => false);
    return syncChain;
}

// Debounced cloud sync - runs 3s after the last saveProgress call
function scheduleSyncToCloud() {
    if (!playerName) return;
    if (syncTimeout) clearTimeout(syncTimeout);
    syncTimeout = setTimeout(() => syncToCloud(), 3000);
}

function setSyncStatus(msg) {
    const el = document.getElementById('syncStatus');
    if (el) el.textContent = msg;
}

// --- Player picker ------------------------------------------------

function closePlayerModal() {
    document.getElementById('playerModal').classList.remove('show');
}

async function editPlayerName() {
    document.getElementById('playerNameInput').value = '';
    setSyncStatus('');
    document.getElementById('playerModal').classList.add('show');
    document.getElementById('playerNameInput').focus();
    await refreshPlayerList();
}

async function refreshPlayerList() {
    const list = document.getElementById('playerList');
    const known = getKnownPlayers();
    list.textContent = '';
    if (known.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'player-sync-status';
        empty.textContent = 'Ingen spillere på denne enhed endnu';
        list.appendChild(empty);
        return;
    }

    const render = (stats) => {
        list.textContent = '';
        known.forEach(p => {
            const entry = document.createElement('div');
            entry.className = 'player-list-entry' + (p.id === cloudPlayerId ? ' current' : '');
            const name = document.createElement('span');
            name.className = 'player-list-name';
            name.textContent = '🧒 ' + p.name;
            entry.appendChild(name);
            const s = stats[p.id];
            if (s) {
                const info = document.createElement('span');
                info.className = 'player-list-stats';
                info.textContent = `${s.correctCount} rigtige | ${s.stars} ⭐`;
                entry.appendChild(info);
            }
            entry.onclick = () => switchToPlayer(p.id);
            list.appendChild(entry);
        });
    };

    render({});
    const docs = await apiList('gangespil_players', { filter: { _id: { $in: known.map(p => p.id) } } });
    if (!docs) return;
    const stats = {};
    docs.forEach(d => { if (d && typeof d._id === 'string') stats[d._id] = sanitizeProfile(d); });
    // The current player's local numbers are at least as fresh as the cloud's
    if (cloudPlayerId && stats[cloudPlayerId]) stats[cloudPlayerId] = getLocalProfile();
    render(stats);
}

// Make another player the active one on this device.
function activatePlayer(name, id, profile, theme) {
    if (syncTimeout) {
        clearTimeout(syncTimeout);
        syncTimeout = null;
    }
    playerName = name;
    localStorage.setItem('gangespil_player', playerName);
    document.getElementById('playerNameDisplay').textContent = playerName;
    setCloudPlayerId(id);
    applyProfile(profile, false);
    if (theme) applyTheme(theme);
}

async function savePlayerName() {
    const input = document.getElementById('playerNameInput').value.trim().slice(0, 20);
    if (!input) return;
    if (playerName && input.toLowerCase() === playerName.toLowerCase()) {
        closePlayerModal();
        return;
    }

    setSyncStatus('Et øjeblik...');
    const wasGuest = !playerName;
    if (!wasGuest) await syncToCloud(); // store the current player before leaving

    const existing = await findCloudPlayer(input);
    if (existing === undefined) {
        setSyncStatus('Kunne ikke få forbindelse. Prøv igen.');
        return;
    }

    if (existing) {
        const name = (typeof existing.name === 'string' && existing.name.trim()) ? existing.name.trim().slice(0, 20) : input;
        activatePlayer(name, existing._id, sanitizeProfile(existing), existing.theme);
    } else {
        // A guest keeps what they have earned so far; otherwise a new player starts from zero
        activatePlayer(input, null, wasGuest ? getLocalProfile() : emptyProfile(), null);
        await syncToCloud();
    }

    setSyncStatus('');
    closePlayerModal();
    if (!specialMode) generateQuestion();
}

async function switchToPlayer(id) {
    if (id === cloudPlayerId) {
        closePlayerModal();
        return;
    }
    setSyncStatus('Et øjeblik...');
    if (playerName) await syncToCloud();

    const r = await apiGetOne('gangespil_players', id);
    if (r.error) {
        setSyncStatus('Kunne ikke få forbindelse. Prøv igen.');
        return;
    }
    if (r.missing) {
        forgetPlayer(id);
        setSyncStatus('Spilleren findes ikke længere.');
        refreshPlayerList();
        return;
    }

    const known = getKnownPlayers().find(p => p.id === id);
    const name = (typeof r.doc.name === 'string' && r.doc.name.trim())
        ? r.doc.name.trim().slice(0, 20) : (known ? known.name : 'Spiller');
    activatePlayer(name, id, sanitizeProfile(r.doc), r.doc.theme);
    setSyncStatus('');
    closePlayerModal();
    if (!specialMode) generateQuestion();
}

// ============================================================
// Theme System
// ============================================================

function isValidTheme(themeId) {
    return THEMES.some(t => t.id === themeId);
}

function loadTheme() {
    const saved = localStorage.getItem('gangespil_theme');
    if (saved) applyTheme(saved);
}

function applyTheme(themeId) {
    if (!isValidTheme(themeId)) return;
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
            scheduleSyncToCloud();
        };
        grid.appendChild(card);
    });
    document.getElementById('themeModal').classList.add('show');
}

// ============================================================
// Progress Persistence
// ============================================================

function loadProgress() {
    const saved = readJson('gangetabelProgress', {});
    applyProfile(sanitizeProfile({
        ...((saved && typeof saved === 'object') ? saved : {}),
        weaknesses: readJson('gangespil_weaknesses', {}),
        achievements: readJson('gangespil_achievements', [])
    }), false);

    const snd = readJson('gangespil_sound', true);
    soundEnabled = snd !== false;
    document.getElementById('soundBtn').textContent = soundEnabled ? '🔊' : '🔇';
}

function saveLocal() {
    const progress = {
        correctCount, wrongCount, stars, streak, bestStreak,
        bestTimeScore, modesPlayed, divisionCorrect, mixedCorrect,
        dailiesCompleted, duelsWon, lastDailyDate, resetAt
    };
    localStorage.setItem('gangetabelProgress', JSON.stringify(progress));
    localStorage.setItem('gangespil_weaknesses', JSON.stringify(weaknesses));
    localStorage.setItem('gangespil_achievements', JSON.stringify(unlockedAchievements));
}

function saveProgress() {
    saveLocal();
    scheduleSyncToCloud();
}

function resetProgress() {
    if (confirm('Er du sikker på, at du vil nulstille alle fremskridt?')) {
        // resetAt makes the reset win over older copies on other devices
        applyProfile({ ...emptyProfile(), resetAt: Date.now() }, false);
        if (playerName) syncToCloud();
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

// A "kind" is the operation of a problem, with 10'er-venner kept apart
// from ordinary addition because it asks for the missing number.
function currentKind() {
    return currentFriends ? 'friends10' : currentOp;
}

function kindOperator(kind) {
    return kind === 'friends10' ? '+' : (modeOperators[kind] || '?');
}

function getProblemKey(kind, a, b) {
    if (kind === 'multiplication' || kind === 'addition') {
        return `${kind}:${Math.min(a, b)}:${Math.max(a, b)}`;
    }
    return `${kind}:${a}:${b}`;
}

function recordProblem(kind, a, b, correct) {
    const key = getProblemKey(kind, a, b);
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

function getWeakProblems(kind) {
    const weak = [];
    for (const [key, data] of Object.entries(weaknesses)) {
        if (!key.startsWith(kind + ':')) continue;
        const total = data.correct + data.wrong;
        if (total >= 3 && data.wrong / total > 0.4) {
            const parts = key.split(':');
            weak.push({ a: parseInt(parts[1]), b: parseInt(parts[2]), errorRate: data.wrong / total });
        }
    }
    weak.sort((x, y) => y.errorRate - x.errorRate);
    return weak;
}

// Lock values currently in force (null = not locked). Locks only apply
// where their controls are visible: normal multiplication and division play.
function getLocks() {
    const locks = { lock1: null, lock2: null };
    if (specialMode || (gameMode !== 'multiplication' && gameMode !== 'division')) return locks;
    const read = (id, fallback) => {
        const v = parseInt(document.getElementById(id).value);
        return (v >= 1 && v <= 10) ? v : fallback;
    };
    if (gameMode === 'multiplication' && document.getElementById('lockNum1').checked) {
        locks.lock1 = read('lockValue1', 7);
    }
    if (document.getElementById('lockNum2').checked) {
        locks.lock2 = read('lockValue2', 7);
    }
    return locks;
}

// Does this problem belong in the game as it is set up right now?
function problemFitsSettings(kind, n1, n2) {
    if (!Number.isInteger(n1) || !Number.isInteger(n2) || n1 < 0 || n2 < 0) return false;
    const locks = getLocks();
    switch (kind) {
        case 'multiplication':
            return n1 >= 1 && n1 <= 10 && n2 >= 1 && n2 <= 10
                && (locks.lock1 === null || n1 === locks.lock1)
                && (locks.lock2 === null || n2 === locks.lock2);
        case 'division':
            return n2 >= 1 && n2 <= 10 && n1 % n2 === 0 && n1 / n2 >= 1 && n1 / n2 <= 10
                && (locks.lock2 === null || n2 === locks.lock2);
        case 'addition':
            if (n1 < 1 || n2 < 1) return false;
            if (difficultyLevel === 1) return n1 + n2 <= 10;
            if (difficultyLevel === 2) return n1 <= 10 && n2 <= 10;
            return n1 + n2 <= 20;
        case 'subtraction':
            if (n2 < 1 || n1 < n2) return false;
            if (difficultyLevel === 1) return n1 <= 10;
            if (difficultyLevel === 2) return n2 <= 10 && n1 <= 20 && n1 - n2 <= 9;
            return n1 <= 20;
        case 'friends10':
            return n1 >= 1 && n1 <= 9 && n1 + n2 === 10;
    }
    return false;
}

// 30% of the time, repeat a problem the player often gets wrong -
// but only one that fits the chosen table lock and difficulty.
function tryWeakQuestion(kind) {
    if (Math.random() > 0.3) return false;

    const commutative = kind === 'multiplication' || kind === 'addition';
    const candidates = [];
    for (const p of getWeakProblems(kind)) {
        const orientations = (commutative && p.a !== p.b) ? [[p.a, p.b], [p.b, p.a]] : [[p.a, p.b]];
        const fitting = orientations.filter(([n1, n2]) => problemFitsSettings(kind, n1, n2));
        if (fitting.length > 0) candidates.push(fitting);
        if (candidates.length === 5) break;
    }
    if (candidates.length === 0) return false;

    const fitting = candidates[Math.floor(Math.random() * candidates.length)];
    [num1, num2] = fitting[Math.floor(Math.random() * fitting.length)];

    switch (kind) {
        case 'multiplication': correctAnswer = num1 * num2; break;
        case 'addition': correctAnswer = num1 + num2; break;
        case 'subtraction': correctAnswer = num1 - num2; break;
        case 'division': correctAnswer = num1 / num2; break;
        case 'friends10': correctAnswer = num2; break;
    }
    return true;
}

// ============================================================
// Mode Switching
// ============================================================

function switchMode(mode) {
    gameMode = mode;

    // Update active button
    document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`.mode-btn[data-mode="${mode}"]`);
    if (activeBtn) activeBtn.classList.add('active');

    // Update title and operator (special modes keep their own title)
    if (!specialMode) {
        document.getElementById('gameTitle').textContent = modeTitles[mode];
    }
    document.getElementById('operator').textContent = modeOperators[mode];

    // Show/hide lock controls (only for multiplication and division, and
    // never in special modes where locks are not applied).
    // In division only the divisor can be locked: that is the table being practised.
    const showLock = !specialMode && (mode === 'multiplication' || mode === 'division');
    document.getElementById('lockControls').style.display = showLock ? 'flex' : 'none';
    document.getElementById('lockOption1').style.display = mode === 'division' ? 'none' : '';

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
    currentOp = (gameMode === 'mixed') ? pickRandomMode() : gameMode;
    currentFriends = gameMode === 'addition' && difficultyLevel === 4;

    // Try weakness-based question first (not in special modes for fairness)
    if (specialMode || !tryWeakQuestion(currentKind())) {
        switch (currentOp) {
            case 'multiplication': generateMultiplicationQuestion(); break;
            case 'addition': generateAdditionQuestion(); break;
            case 'subtraction': generateSubtractionQuestion(); break;
            case 'division': generateDivisionQuestion(); break;
        }
    }

    updateQuestionDisplay();
}

function updateQuestionDisplay() {
    document.getElementById('operator').textContent = modeOperators[currentOp];
    document.getElementById('num1').textContent = num1;
    document.getElementById('answer').value = '';

    if (currentFriends) {
        document.getElementById('num2').textContent = '?';
        document.getElementById('questionSuffix').textContent = '= 10';
    } else {
        document.getElementById('num2').textContent = num2;
        document.getElementById('questionSuffix').textContent = '= ?';
    }

    if (currentOp === 'multiplication') {
        displayTables();
    }
}

function pickRandomMode() {
    const modes = ['multiplication', 'addition', 'subtraction', 'division'];
    return modes[Math.floor(Math.random() * modes.length)];
}

function generateMultiplicationQuestion() {
    const locks = getLocks();
    num1 = locks.lock1 !== null ? locks.lock1 : Math.floor(Math.random() * 10) + 1;
    num2 = locks.lock2 !== null ? locks.lock2 : Math.floor(Math.random() * 10) + 1;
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
    // 10'er-venner asks for the missing number, which is num2
    correctAnswer = currentFriends ? num2 : num1 + num2;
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
    // Generate as multiplication then reverse: dividend ÷ divisor = quotient
    const locks = getLocks();
    const divisor = locks.lock2 !== null ? locks.lock2 : Math.floor(Math.random() * 9) + 2; // 2-10
    const quotient = Math.floor(Math.random() * 10) + 1; // 1-10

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
    // Nothing can be answered while a result or turn modal is showing
    if (document.querySelector('.modal.show')) return;

    const userAnswer = parseInt(document.getElementById('answer').value);
    if (isNaN(userAnswer)) return;

    const isCorrect = userAnswer === correctAnswer;

    // Record weakness data under the operation of the question itself,
    // which in mixed, daily and duel play differs from the selected game type
    recordProblem(currentKind(), num1, num2, isCorrect);

    // A game type counts as tried once a question has been answered in it
    if (!specialMode && !modesPlayed.includes(gameMode)) {
        modesPlayed.push(gameMode);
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
            if (gameMode === 'division') divisionCorrect++;
            if (gameMode === 'mixed') mixedCorrect++;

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
            // In time mode, move straight on to the next question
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

const TIME_CHALLENGE_SECONDS = 60;

function startTimeChallenge() {
    specialMode = 'time';
    timeScore = 0;
    streak = 0;
    updateStreakDisplay();

    // Hide normal UI elements. The game type, difficulty and locks are fixed
    // for the whole round so that scores on the leaderboard are comparable.
    document.getElementById('modeSelector').style.display = 'none';
    document.getElementById('difficultySelector').style.display = 'none';
    document.getElementById('lockControls').style.display = 'none';
    document.getElementById('specialModes').style.display = 'none';
    document.getElementById('scoreSection').style.display = 'none';
    document.getElementById('starsContainer').style.display = 'none';
    document.getElementById('resetSection').style.display = 'none';
    document.getElementById('exitSpecialBtn').style.display = 'block';

    // Show timer
    document.getElementById('timerBar').style.display = 'block';
    document.getElementById('timerFill').className = 'timer-fill';

    generateQuestion();
    document.getElementById('answer').focus();

    // Count down against the clock rather than counting ticks,
    // so a throttled background tab cannot stretch the round.
    timeDeadline = Date.now() + TIME_CHALLENGE_SECONDS * 1000;
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 200);
    updateTimer();
}

function updateTimer() {
    const remaining = Math.max(0, Math.ceil((timeDeadline - Date.now()) / 1000));
    document.getElementById('timerSeconds').textContent = remaining;
    document.getElementById('timerFill').style.width = ((remaining / TIME_CHALLENGE_SECONDS) * 100) + '%';

    if (remaining <= 10) {
        document.getElementById('timerFill').className = 'timer-fill danger';
    } else if (remaining <= 20) {
        document.getElementById('timerFill').className = 'timer-fill warning';
    }

    if (remaining <= 0) {
        endTimeChallenge();
    }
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
    if (playerName && timeScore > 0) {
        const entry = {
            playerName,
            score: timeScore,
            type: 'time_challenge',
            mode: gameMode,
            date: new Date().toISOString()
        };
        if (gameMode === 'addition' || gameMode === 'subtraction') entry.level = difficultyLevel;
        apiPost('gangespil_scores', entry);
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

// Today's date in the player's own time zone, as YYYY-MM-DD.
function localDateStr() {
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function seededRandom(seed) {
    let s = seed;
    return function () {
        s = (s * 1664525 + 1013904223) & 0xFFFFFFFF;
        return (s >>> 0) / 0x100000000; // always below 1
    };
}

function getDailySeed(dateStr) {
    let hash = 0;
    for (let i = 0; i < dateStr.length; i++) {
        hash = ((hash << 5) - hash) + dateStr.charCodeAt(i);
        hash = hash & hash;
    }
    return Math.abs(hash);
}

function generateDailyQuestions(dateStr) {
    const seed = getDailySeed(dateStr);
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
    dailyDate = localDateStr();
    dailyQuestions = generateDailyQuestions(dailyDate);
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
    document.getElementById('tablesContainer').classList.add('hidden');
    document.getElementById('timerBar').style.display = 'none';
    document.getElementById('exitSpecialBtn').style.display = 'block';

    showDailyQuestion();
    document.getElementById('answer').focus();
}

function showDailyQuestion() {
    const q = dailyQuestions[dailyIndex];
    num1 = q.num1;
    num2 = q.num2;
    correctAnswer = q.answer;
    currentOp = q.op;
    currentFriends = false;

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

    // Only the first run of the day counts; later runs are just practice
    const firstToday = lastDailyDate !== dailyDate;
    if (firstToday) {
        lastDailyDate = dailyDate;
        dailiesCompleted++;
    }
    saveProgress();

    const verdict = dailyCorrect >= 8 ? 'Fantastisk! 🌟' : dailyCorrect >= 5 ? 'Godt klaret! 👍' : 'Øv mere i morgen! 💪';
    const content = document.getElementById('dailyResultContent');
    content.innerHTML = `
        <div class="daily-score-big">${dailyCorrect}/10</div>
        <div class="daily-detail">Tid: ${elapsed} sekunder</div>
        <div class="daily-detail">${verdict}</div>
        ${firstToday ? '' : '<div class="daily-detail">Det er kun dit første forsøg i dag, der tæller på ranglisten.</div>'}
    `;
    document.getElementById('dailyResultModal').classList.add('show');

    // Submit to leaderboard
    if (playerName && firstToday) {
        apiPost('gangespil_scores', {
            playerName,
            score: dailyCorrect,
            time: elapsed,
            type: 'daily',
            date: dailyDate
        });
    }

    checkAchievements();
}

// ============================================================
// Duel Mode
// ============================================================

function startDuel() {
    document.getElementById('duelNameInput1').value = playerName.slice(0, 15);
    document.getElementById('duelNameInput2').value = '';
    document.getElementById('duelSetupModal').classList.add('show');
    document.getElementById(playerName ? 'duelNameInput2' : 'duelNameInput1').focus();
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
    document.getElementById('lockControls').style.display = 'none';
    document.getElementById('specialModes').style.display = 'none';
    document.getElementById('scoreSection').style.display = 'none';
    document.getElementById('starsContainer').style.display = 'none';
    document.getElementById('resetSection').style.display = 'none';
    document.getElementById('timerBar').style.display = 'none';
    document.getElementById('exitSpecialBtn').style.display = 'block';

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
    let winner = -1;
    if (duelScores[0] > duelScores[1]) winner = 0;
    else if (duelScores[1] > duelScores[0]) winner = 1;

    // The win only goes on the active profile if that player is the one who won
    if (winner >= 0 && playerName && duelPlayers[winner].toLowerCase() === playerName.toLowerCase()) {
        duelsWon++;
    }

    const scores = document.getElementById('duelFinalScores');
    scores.textContent = '';
    const winnerEl = document.createElement('div');
    winnerEl.className = 'duel-winner';
    winnerEl.textContent = winner >= 0 ? `🏆 ${duelPlayers[winner]} vinder!` : '🤝 Uafgjort!';
    scores.appendChild(winnerEl);
    duelPlayers.forEach((name, i) => {
        const row = document.createElement('div');
        row.className = 'duel-final-player';
        const nameEl = document.createElement('span');
        nameEl.textContent = name;
        const scoreEl = document.createElement('span');
        scoreEl.textContent = `${duelScores[i]}/${duelTotalRounds}`;
        row.appendChild(nameEl);
        row.appendChild(scoreEl);
        scores.appendChild(row);
    });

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
    document.getElementById('exitSpecialBtn').style.display = 'none';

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

    toastQueue.push(achievement);
    showNextToast();
}

// Achievements unlocked together are shown one after another
let toastQueue = [];
let toastActive = false;

function showNextToast() {
    if (toastActive || toastQueue.length === 0) return;
    toastActive = true;
    const achievement = toastQueue.shift();

    playAchievementSound();
    document.getElementById('achievementToastIcon').textContent = achievement.icon;
    document.getElementById('achievementToastTitle').textContent = achievement.name;
    document.getElementById('achievementToastDesc').textContent = achievement.desc;

    const toast = document.getElementById('achievementToast');
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toastActive = false;
            showNextToast();
        }, 500);
    }, 3000);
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

const modeNames = {
    multiplication: 'Gangespil',
    addition: 'Plusspil',
    subtraction: 'Minusspil',
    division: 'Divisionsspil',
    mixed: 'Blandet'
};

const levelNames = { 1: 'nem', 2: 'mellem', 3: 'svær', 4: "10'er-venner" };

let leaderboardRequest = 0;

async function showLeaderboard() {
    document.getElementById('leaderboardModal').classList.add('show');
    showLeaderboardTab('time');
}

async function showLeaderboardTab(tab) {
    // Update tab buttons
    document.querySelectorAll('.lb-tab').forEach(t => t.classList.remove('active'));
    document.querySelector(`.lb-tab[data-tab="${tab}"]`).classList.add('active');

    const list = document.getElementById('leaderboardList');
    const caption = document.getElementById('leaderboardCaption');
    const showMessage = (text) => {
        list.textContent = '';
        const el = document.createElement('div');
        el.className = 'leaderboard-loading';
        el.textContent = text;
        list.appendChild(el);
    };
    showMessage('Henter...');

    // Time challenge scores are only comparable within one game type and
    // difficulty; the daily challenge is the same ten questions for everyone today.
    let query;
    if (tab === 'time') {
        const filter = { type: 'time_challenge', mode: gameMode };
        let label = modeNames[gameMode];
        if (gameMode === 'addition' || gameMode === 'subtraction') {
            filter.level = difficultyLevel;
            label += ` (${levelNames[difficultyLevel]})`;
        }
        caption.textContent = label;
        query = { filter, sort: { score: -1 }, limit: 20 };
    } else {
        caption.textContent = 'I dag';
        query = { filter: { type: 'daily', date: localDateStr() }, sort: { score: -1, time: 1 }, limit: 20 };
    }

    const request = ++leaderboardRequest;
    const data = await apiList('gangespil_scores', query);
    if (request !== leaderboardRequest) return; // another tab was opened meanwhile

    if (data === null) {
        showMessage('Kunne ikke hente ranglisten.');
        return;
    }
    if (data.length === 0) {
        showMessage('Ingen resultater endnu. Spil en runde!');
        return;
    }

    list.textContent = '';
    data.forEach((entry, i) => {
        const el = document.createElement('div');
        el.className = 'leaderboard-entry';
        const rank = document.createElement('span');
        rank.className = 'leaderboard-rank';
        rank.textContent = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}.`;
        const name = document.createElement('span');
        name.className = 'leaderboard-name';
        name.textContent = (typeof entry.playerName === 'string' && entry.playerName.trim())
            ? entry.playerName.trim().slice(0, 20) : 'Anonym';
        const score = document.createElement('span');
        score.className = 'leaderboard-score';
        score.textContent = tab === 'daily'
            ? `${toCount(entry.score)}/10 · ${toCount(entry.time)} s`
            : String(toCount(entry.score));
        el.appendChild(rank);
        el.appendChild(name);
        el.appendChild(score);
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
            const a = parseInt(parts[1]), b = parseInt(parts[2]);
            const op = kindOperator(parts[0]);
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
            const op = kindOperator(parts[0]);
            html += `<li><span>${parseInt(parts[1])} ${op} ${parseInt(parts[2])}</span><span>${Math.round(p.successRate * 100)}% rigtig (${p.total} forsøg)</span></li>`;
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

// Store progress when the page is put away, without waiting for the debounce
document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden' && syncTimeout) syncToCloud();
});

// ============================================================
// Initialize
// ============================================================

loadPlayerName();
loadTheme();
loadProgress();
generateQuestion();
document.getElementById('answer').focus();

// Pick up progress made on other devices
if (playerName) syncToCloud();
