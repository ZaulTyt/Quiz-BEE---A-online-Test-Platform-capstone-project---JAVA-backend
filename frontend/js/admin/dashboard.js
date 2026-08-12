// Load navbar
Navbar.load('admin');

// Load tests on page load
document.addEventListener('DOMContentLoaded', () => {
    if (!AuthHandler.protectRoute()) return;
    loadTests();
});

async function loadTests() {
    Spinner.show();
    
    try {
        const tests = await AdminAPI.getAllTests();
        displayTests(tests);
    } catch (error) {
        Toast.show('Failed to load tests', 'error');
    } finally {
        Spinner.hide();
    }
}

function displayTests(tests) {
    const grid = document.getElementById('testsGrid');
    
    if (!tests || tests.length === 0) {
        grid.innerHTML = '<div style="text-align: center; padding: 3rem;"><i class="fas fa-folder-open" style="font-size: 3rem; color: #ccc;"></i><p>No tests available. Create your first test!</p></div>';
        return;
    }
    
    grid.innerHTML = tests.map(test => `
        <div class="card">
            <div class="card-header">
                <h3>${escapeHtml(test.name)}</h3>
            </div>
            <div class="card-body">
                <p><i class="fas fa-align-left"></i> ${escapeHtml(test.description || 'No description')}</p>
                <p><i class="fas fa-clock"></i> Time Limit: ${test.timeLimit} minutes</p>
                <p><i class="fas fa-question-circle"></i> Questions: ${test.questions?.length || 0}</p>
                <p><i class="fas fa-users"></i> Total Attempts: ${test.totalAttempts || 0}</p>
            </div>
            <div class="card-footer">
                <button class="btn btn-primary" onclick="openAddQuestionModal('${test.id}')">
                    <i class="fas fa-plus"></i> Add Question
                </button>
                <button class="btn btn-warning" onclick="editTest('${test.id}')">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-danger" onclick="deleteTest('${test.id}')">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        </div>
    `).join('');
}

function openAddQuestionModal(testId) {
    document.getElementById('currentTestId').value = testId;
    document.getElementById('questionForm').reset();
    document.getElementById('questionModal').classList.add('active');
}

function closeModal() {
    document.getElementById('questionModal').classList.remove('active');
}

async function saveQuestion() {
    const testId = document.getElementById('currentTestId').value;
    const questionText = document.getElementById('questionText').value;
    const opt1 = document.getElementById('opt1').value;
    const opt2 = document.getElementById('opt2').value;
    const opt3 = document.getElementById('opt3').value;
    const opt4 = document.getElementById('opt4').value;
    const correctAnswer = parseInt(document.getElementById('correctAnswer').value);
    
    if (!questionText || !opt1 || !opt2 || !opt3 || !opt4) {
        Toast.show('Please fill all fields', 'error');
        return;
    }
    
    Spinner.show();
    
    try {
        await AdminAPI.addQuestion(testId, {
            questionText,
            options: [opt1, opt2, opt3, opt4],
            correctAnswer
        });
        
        Toast.show('Question added successfully!', 'success');
        closeModal();
        loadTests();
    } catch (error) {
        Toast.show(error.message || 'Failed to add question', 'error');
    } finally {
        Spinner.hide();
    }
}

async function deleteTest(testId) {
    if (!confirm('Are you sure you want to delete this test? This action cannot be undone.')) {
        return;
    }
    
    Spinner.show();
    
    try {
        await AdminAPI.deleteTest(testId);
        Toast.show('Test deleted successfully!', 'success');
        loadTests();
    } catch (error) {
        Toast.show(error.message || 'Failed to delete test', 'error');
    } finally {
        Spinner.hide();
    }
}

function editTest(testId) {
    window.location.href = `create-test.html?id=${testId}`;
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}