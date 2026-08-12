let testData = null;
let currentQuestionIndex = 0;
let userAnswers = {};
let markedForReview = new Set();
let timer = null;
let timeRemaining = 0;
let testStarted = false;

const testId = getQueryParam('id');

if (!testId) {
    Toast.show('No test selected', 'error');
    setTimeout(() => window.location.href = 'dashboard.html', 1500);
}

// Load test on page load
document.addEventListener('DOMContentLoaded', () => {
    if (!AuthHandler.protectRoute()) return;
    loadTest();
});

async function loadTest() {
    Spinner.show();
    
    try {
        testData = await UserAPI.getTest(testId);
        initializeTest();
    } catch (error) {
        Toast.show(error.message || 'Failed to load test', 'error');
        setTimeout(() => window.location.href = 'dashboard.html', 1500);
    } finally {
        Spinner.hide();
    }
}

function initializeTest() {
    document.getElementById('testName').textContent = testData.name;
    
    // Check for saved timer state
    const savedState = localStorage.getItem(`test_${testId}`);
    if (savedState) {
        const state = JSON.parse(savedState);
        userAnswers = state.answers || {};
        markedForReview = new Set(state.markedForReview || []);
        timeRemaining = state.timeRemaining;
        testStarted = true;
        Toast.show('Resuming your previous session', 'info');
    } else {
        timeRemaining = testData.timeLimit * 60;
        testStarted = true;
    }
    
    startTimer();
    displayQuestion();
    updatePalette();
    saveTestState();
}

function startTimer() {
    updateTimerDisplay();
    
    timer = setInterval(() => {
        if (timeRemaining <= 0) {
            clearInterval(timer);
            Toast.show('Time is up! Submitting your test...', 'warning');
            submitTest();
        } else {
            timeRemaining--;
            updateTimerDisplay();
            saveTestState();
            
            // Warning when 1 minute left
            if (timeRemaining === 60) {
                Toast.show('1 minute remaining!', 'warning');
                document.getElementById('timer').classList.add('warning');
            }
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    document.getElementById('timer').textContent = 
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function displayQuestion() {
    const question = testData.questions[currentQuestionIndex];
    const currentAnswer = userAnswers[question.id];
    
    const container = document.getElementById('questionContainer');
    container.innerHTML = `
        <div class="question-text">
            <strong>Question ${currentQuestionIndex + 1} of ${testData.questions.length}</strong>
            <p style="margin-top: 1rem;">${escapeHtml(question.questionText)}</p>
        </div>
        <div class="options">
            ${question.options.map((option, idx) => `
                <div class="option ${currentAnswer === idx ? 'selected' : ''}" onclick="selectAnswer(${idx})">
                    <strong>${String.fromCharCode(65 + idx)}.</strong> ${escapeHtml(option)}
                </div>
            `).join('')}
        </div>
    `;
    
    // Update progress bar
    const progress = ((currentQuestionIndex + 1) / testData.questions.length) * 100;
    document.getElementById('progressBar').style.width = `${progress}%`;
    
    // Update navigation buttons
    document.getElementById('prevBtn').disabled = currentQuestionIndex === 0;
    document.getElementById('nextBtn').textContent = 
        currentQuestionIndex === testData.questions.length - 1 ? 'Finish' : 'Next';
    
    // Update review button
    const reviewBtn = document.getElementById('reviewBtn');
    if (markedForReview.has(question.id)) {
        reviewBtn.innerHTML = '<i class="fas fa-flag-checkered"></i> Remove Review';
        reviewBtn.style.background = '#17a2b8';
    } else {
        reviewBtn.innerHTML = '<i class="fas fa-flag"></i> Mark for Review';
        reviewBtn.style.background = '#ffc107';
    }
    
    updatePalette();
}

function selectAnswer(optionIndex) {
    const currentQuestion = testData.questions[currentQuestionIndex];
    userAnswers[currentQuestion.id] = optionIndex;
    displayQuestion(); // Refresh to show selected state
    updatePalette();
    saveTestState();
}

function nextQuestion() {
    if (currentQuestionIndex < testData.questions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    } else {
        // Last question, ask for confirmation
        if (confirm('You are about to finish the test. Are you sure you want to submit?')) {
            submitTest();
        }
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
    }
}

function toggleMarkForReview() {
    const currentQuestion = testData.questions[currentQuestionIndex];
    if (markedForReview.has(currentQuestion.id)) {
        markedForReview.delete(currentQuestion.id);
        Toast.show('Removed from review', 'info');
    } else {
        markedForReview.add(currentQuestion.id);
        Toast.show('Marked for review', 'info');
    }
    updatePalette();
    saveTestState();
}

function updatePalette() {
    const paletteGrid = document.getElementById('paletteGrid');
    paletteGrid.innerHTML = testData.questions.map((q, idx) => {
        let statusClass = 'not-answered';
        if (userAnswers[q.id] !== undefined) {
            statusClass = 'answered';
        }
        if (markedForReview.has(q.id)) {
            statusClass = 'review';
        }
        if (idx === currentQuestionIndex) {
            statusClass = 'current';
        }
        
        return `<button class="palette-btn ${statusClass}" onclick="jumpToQuestion(${idx})">
            ${idx + 1}
        </button>`;
    }).join('');
}

function jumpToQuestion(index) {
    currentQuestionIndex = index;
    displayQuestion();
}

async function submitTest() {
    if (!confirm('Are you sure you want to submit your test?')) {
        return;
    }
    
    clearInterval(timer);
    Spinner.show();
    
    try {
        const timeSpent = (testData.timeLimit * 60) - timeRemaining;
        const result = await UserAPI.submitTest(testId, userAnswers, timeSpent);
        
        // Clear saved state
        localStorage.removeItem(`test_${testId}`);
        
        Toast.show(`Test submitted! Your score: ${result.score.toFixed(1)}%`, 'success');
        
        // Show result summary
        showResultSummary(result);
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 3000);
    } catch (error) {
        Toast.show(error.message || 'Failed to submit test', 'error');
        // Restart timer on failure
        startTimer();
    } finally {
        Spinner.hide();
    }
}

function showResultSummary(result) {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 500px;">
            <div class="modal-header" style="background: linear-gradient(135deg, #28a745, #20c997);">
                <h3><i class="fas fa-chart-bar"></i> Test Results</h3>
                <button onclick="this.closest('.modal').remove()" style="background: none; border: none; color: white; font-size: 1.5rem;">&times;</button>
            </div>
            <div class="modal-body" style="text-align: center;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">
                    ${result.score >= 70 ? '🎉' : result.score >= 40 ? '👍' : '📚'}
                </div>
                <h2>${result.score.toFixed(1)}%</h2>
                <p>Correct Answers: ${result.correctAnswers} / ${result.totalQuestions}</p>
                <p>Attempted: ${result.attemptedQuestions} questions</p>
                <p>Time Spent: ${Math.floor(result.timeSpent / 60)} minutes ${result.timeSpent % 60} seconds</p>
                <div style="margin-top: 1rem; padding: 1rem; background: #f8f9fa; border-radius: 8px;">
                    ${result.score >= 70 ? 'Excellent! Keep up the great work! 🌟' : 
                      result.score >= 40 ? 'Good effort! Review and try again! 💪' : 
                      'Keep practicing! You\'ll do better next time! 📖'}
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    
    setTimeout(() => {
        if (modal.parentNode) modal.remove();
    }, 5000);
}

function saveTestState() {
    const state = {
        answers: userAnswers,
        markedForReview: Array.from(markedForReview),
        timeRemaining: timeRemaining
    };
    localStorage.setItem(`test_${testId}`, JSON.stringify(state));
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Warn before refresh
window.addEventListener('beforeunload', (e) => {
    if (testStarted && timeRemaining > 0) {
        e.preventDefault();
        e.returnValue = 'You have an ongoing test. Are you sure you want to leave?';
    }
});