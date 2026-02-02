// Spelling Bee App Logic

let currentLevel = '';
let currentWord = null;
let score = 0;
let streak = 0;
let usedWords = [];

// DOM Elements
const difficultySelect = document.getElementById('difficultySelect');
const gameArea = document.getElementById('gameArea');
const scoreDisplay = document.getElementById('score');
const streakDisplay = document.getElementById('streak');
const speakBtn = document.getElementById('speakBtn');
const definition = document.getElementById('definition');
const spellingInput = document.getElementById('spellingInput');
const submitBtn = document.getElementById('submitBtn');
const feedback = document.getElementById('feedback');
const skipBtn = document.getElementById('skipBtn');
const newGameBtn = document.getElementById('newGameBtn');

// Event Listeners
document.querySelectorAll('.diff-btn').forEach(btn => {
    btn.addEventListener('click', () => startGame(btn.dataset.level));
});

speakBtn.addEventListener('click', speakWord);
submitBtn.addEventListener('click', checkSpelling);
skipBtn.addEventListener('click', skipWord);
newGameBtn.addEventListener('click', resetGame);

spellingInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkSpelling();
    }
});

// Game Functions
function startGame(level) {
    currentLevel = level;
    score = 0;
    streak = 0;
    usedWords = [];
    
    difficultySelect.classList.add('hidden');
    gameArea.classList.remove('hidden');
    
    updateStats();
    loadNewWord();
}

function loadNewWord() {
    const availableWords = wordLists[currentLevel].filter(
        w => !usedWords.includes(w.word)
    );
    
    if (availableWords.length === 0) {
        // All words used, show completion
        showFeedback('🎉 Amazing! You\'ve practiced all words in this level!', 'correct');
        setTimeout(resetGame, 3000);
        return;
    }
    
    currentWord = availableWords[Math.floor(Math.random() * availableWords.length)];
    definition.textContent = currentWord.definition;
    spellingInput.value = '';
    spellingInput.focus();
    feedback.classList.add('hidden');
}

function speakWord() {
    if (!currentWord) return;
    
    // Use browser's text-to-speech
    const utterance = new SpeechSynthesisUtterance(currentWord.word);
    utterance.rate = 0.8; // Slower for clarity
    speechSynthesis.speak(utterance);
    
    // Visual feedback
    speakBtn.textContent = '🔊 Speaking...';
    setTimeout(() => {
        speakBtn.textContent = '🔊 Hear Word';
    }, 1000);
}

function checkSpelling() {
    if (!currentWord) return;
    
    const userSpelling = spellingInput.value.trim().toLowerCase();
    const correctSpelling = currentWord.word.toLowerCase();
    
    if (userSpelling === '') {
        spellingInput.focus();
        return;
    }
    
    if (userSpelling === correctSpelling) {
        // Correct!
        score += 10;
        streak++;
        showFeedback(`✅ Correct! "${currentWord.word}" - ${currentWord.definition}`, 'correct');
        usedWords.push(currentWord.word);
        
        setTimeout(() => {
            loadNewWord();
        }, 2000);
    } else {
        // Incorrect
        streak = 0;
        showFeedback(`❌ Not quite. The correct spelling is "${currentWord.word}"`, 'incorrect');
        
        setTimeout(() => {
            spellingInput.value = '';
            spellingInput.focus();
            feedback.classList.add('hidden');
        }, 3000);
    }
    
    updateStats();
}

function skipWord() {
    if (!currentWord) return;
    
    usedWords.push(currentWord.word);
    showFeedback(`Skipped: "${currentWord.word}"`, 'incorrect');
    
    setTimeout(() => {
        loadNewWord();
    }, 1500);
}

function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.className = `feedback ${type}`;
    feedback.classList.remove('hidden');
}

function updateStats() {
    scoreDisplay.textContent = score;
    streakDisplay.textContent = streak;
}

function resetGame() {
    gameArea.classList.add('hidden');
    difficultySelect.classList.remove('hidden');
    currentWord = null;
    feedback.classList.add('hidden');
}

// Check if browser supports speech synthesis
if (!('speechSynthesis' in window)) {
    console.warn('Speech synthesis not supported');
    speakBtn.textContent = '🔊 Audio not available';
    speakBtn.disabled = true;
}
