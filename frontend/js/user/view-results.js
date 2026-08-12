// User View Results - Complete with all functionality

let userResults = [];

document.addEventListener('DOMContentLoaded', () => {
    if (!AuthHandler.protectRoute()) return;
    Navbar.load('user');
    loadResults();
    setupEventListeners();
});

function setupEventListeners() {
    const exportBtn = document.getElementById('exportPDFBtn');
    if (exportBtn) {
        exportBtn.addEventListener('click', () => exportResults());
    }
}

async function loadResults() {
    Spinner.show();
    try {
        userResults = await UserAPI.getMyResults();
        displayResults(userResults);
        updateStatsSummary(userResults);
    } catch (error) {
        console.error('Error loading results:', error);
        Toast.show('Failed to load results: ' + (error.message || 'Unknown error'), 'error');
        document.getElementById('resultsBody').innerHTML = 
            '<tr><td colspan="7" style="text-align: center; color: red;">Failed to load your results</td></tr>';
    } finally {
        Spinner.hide();
    }
}

function updateStatsSummary(results) {
    if (!results || results.length === 0) return;
    
    const totalTests = results.length;
    const averageScore = results.reduce((sum, r) => sum + r.score, 0) / totalTests;
    const bestScore = Math.max(...results.map(r => r.score));
    const totalCorrect = results.reduce((sum, r) => sum + r.correctAnswers, 0);
    const totalQuestions = results.reduce((sum, r) => sum + r.totalQuestions, 0);
    
    // Update stats cards if they exist
    const statsContainer = document.getElementById('statsContainer');
    if (statsContainer) {
        statsContainer.innerHTML = `
            <div class="stats-grid">
                <div class="stat-card">
                    <i class="fas fa-tasks"></i>
                    <h3>${totalTests}</h3>
                    <p>Tests Completed</p>
                </div>
                <div class="stat-card">
                    <i class="fas fa-chart-line"></i>
                    <h3>${averageScore.toFixed(1)}%</h3>
                    <p>Average Score</p>
                </div>
                <div class="stat-card">
                    <i class="fas fa-trophy"></i>
                    <h3>${bestScore.toFixed(1)}%</h3>
                    <p>Best Score</p>
                </div>
                <div class="stat-card">
                    <i class="fas fa-check-circle"></i>
                    <h3>${totalCorrect}/${totalQuestions}</h3>
                    <p>Total Correct</p>
                </div>
            </div>
        `;
    }
}

function displayResults(results) {
    const tbody = document.getElementById('resultsBody');
    
    if (!results || results.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 3rem;">
                    <i class="fas fa-folder-open" style="font-size: 3rem; color: #ccc; display: block; margin-bottom: 1rem;"></i>
                    <h3>No attempts yet!</h3>
                    <p>Take a test from the dashboard to see your results here.</p>
                    <a href="dashboard.html" class="btn btn-primary" style="margin-top: 1rem;">
                        <i class="fas fa-play"></i> Browse Tests
                    </a>
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = results.map(result => `
        <tr>
            <td><strong>${escapeHtml(result.testName)}</strong></td>
            <td>${result.totalQuestions || 0}</td>
            <td>${result.attemptedQuestions || 0}</td>
            <td>${result.correctAnswers || 0}</td>
            <td>
                <div class="score-cell">
                    <span class="badge ${getScoreBadgeClass(result.score)}" style="font-size: 1rem; padding: 0.5rem 1rem;">
                        ${result.score ? result.score.toFixed(1) : 0}%
                    </span>
                    <div class="progress-bar-mini" style="margin-top: 8px;">
                        <div style="width: ${result.score || 0}%; height: 4px; background: ${getScoreColor(result.score)}; border-radius: 2px;"></div>
                    </div>
                </div>
            </td>
            <td>${formatTimeSpent(result.timeSpent)}</td>
            <td>${formatDate(result.dateTaken)}</td>
        </tr>
    `).join('');
}

function getScoreBadgeClass(score) {
    if (score >= 70) return 'badge-success';
    if (score >= 40) return 'badge-warning';
    return 'badge-danger';
}

function getScoreColor(score) {
    if (score >= 70) return '#28a745';
    if (score >= 40) return '#ffc107';
    return '#dc3545';
}

function formatTimeSpent(seconds) {
    if (!seconds) return '0m 0s';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
}

async function exportResults() {
    Spinner.show();
    try {
        await UserAPI.exportMyResultsPDF();
        Toast.show('PDF export started! Check your downloads folder.', 'success');
    } catch (error) {
        Toast.show('Failed to export PDF: ' + (error.message || 'Unknown error'), 'error');
    } finally {
        Spinner.hide();
    }
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}