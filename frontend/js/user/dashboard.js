let attemptedTests = new Set();

Navbar.load('user');

document.addEventListener('DOMContentLoaded', () => {
    if (!AuthHandler.protectRoute()) return;
    loadAvailableTests();
    loadUserResults();
});

async function loadAvailableTests() {
    Spinner.show();
    
    try {
        const tests = await UserAPI.getAvailableTests();
        displayTests(tests);
    } catch (error) {
        Toast.show('Failed to load tests', 'error');
    } finally {
        Spinner.hide();
    }
}

async function loadUserResults() {
    try {
        const results = await UserAPI.getMyResults();
        results.forEach(result => {
            attemptedTests.add(result.testId);
        });
    } catch (error) {
        console.error('Failed to load user results:', error);
    }
}

function displayTests(tests) {
    const grid = document.getElementById('testsGrid');
    
    if (!tests || tests.length === 0) {
        grid.innerHTML = '<div style="text-align: center; padding: 3rem;"><i class="fas fa-folder-open" style="font-size: 3rem; color: #ccc;"></i><p>No tests available at the moment.</p></div>';
        return;
    }
    
    grid.innerHTML = tests.map(test => {
        const attempted = attemptedTests.has(test.id);
        return `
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
                    ${!attempted ? 
                        `<button class="btn btn-primary" onclick="startTest('${test.id}')">
                            <i class="fas fa-play"></i> Take Test
                        </button>` :
                        `<button class="btn btn-secondary" disabled>
                            <i class="fas fa-check-circle"></i> Already Attempted
                        </button>`
                    }
                </div>
            </div>
        `;
    }).join('');
}

function startTest(testId) {
    window.location.href = `take-test.html?id=${testId}`;
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}