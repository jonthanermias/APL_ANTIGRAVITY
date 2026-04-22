// Game Variables
let targetNumber;
let attempts;
let isGameOver;

// DOM Elements
const guessInput = document.getElementById('guessInput');
const submitBtn = document.getElementById('submitBtn');
const messageEl = document.getElementById('message');
const attemptsEl = document.getElementById('attempts');
const restartContainer = document.getElementById('restartContainer');
const restartBtn = document.getElementById('restartBtn');

// Initialize Game
function initGame() {
    targetNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    isGameOver = false;

    // Reset UI
    guessInput.value = '';
    guessInput.disabled = false;
    submitBtn.disabled = false;
    attemptsEl.textContent = attempts;
    
    // Hide messages and restart button
    messageEl.className = 'message hidden';
    messageEl.textContent = '';
    restartContainer.classList.add('hidden');
    
    // Focus input
    guessInput.focus();
    
    console.log("Secret number:", targetNumber); // For debugging
}

// Handle Guess
function handleGuess() {
    if (isGameOver) return;

    const guess = parseInt(guessInput.value);

    // Validate input
    if (isNaN(guess) || guess < 1 || guess > 100) {
        showMessage('Please enter a valid number between 1 and 100.', 'warning');
        shakeInput();
        return;
    }

    // Increment attempts
    attempts++;
    attemptsEl.textContent = attempts;

    // Check guess
    if (guess === targetNumber) {
        handleWin();
    } else if (guess < targetNumber) {
        showMessage('Too low! Try a higher number.', 'error');
        guessInput.value = '';
        guessInput.focus();
    } else {
        showMessage('Too high! Try a lower number.', 'error');
        guessInput.value = '';
        guessInput.focus();
    }
}

// Show Message
function showMessage(text, type) {
    messageEl.textContent = text;
    messageEl.className = `message msg-${type}`;
}

// Handle Win
function handleWin() {
    isGameOver = true;
    showMessage(`Correct! You found it in ${attempts} attempts!`, 'success');
    
    // Disable inputs
    guessInput.disabled = true;
    submitBtn.disabled = true;
    
    // Show restart button
    restartContainer.classList.remove('hidden');
    
    // Trigger confetti
    triggerConfetti();
}

// Input Shake Animation for Invalid Inputs
function shakeInput() {
    guessInput.classList.add('shake');
    setTimeout(() => {
        guessInput.classList.remove('shake');
    }, 400);
}

// Confetti Effect
function triggerConfetti() {
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#6366f1', '#10b981', '#f59e0b']
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#c026d3', '#10b981', '#f59e0b']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}

// Event Listeners
submitBtn.addEventListener('click', handleGuess);

guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleGuess();
    }
});

restartBtn.addEventListener('click', initGame);

// Start game on load
initGame();
