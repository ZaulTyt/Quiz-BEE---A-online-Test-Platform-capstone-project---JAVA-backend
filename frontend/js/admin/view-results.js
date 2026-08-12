// Admin View Results - Complete with all functionality
// This connects with the existing API and provides full results management

let allResults = [];
let currentPage = 1;
const itemsPerPage = 10;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    if (!AuthHandler.protectRoute()) return;
    Navbar.load('admin');
    loadResults();
    setupEventListeners();
});

function setupEventListeners() {
    // Search inputs with debounce
    const searchUser = document.getElementById('searchUser');
    const searchTest = document.getElementById('searchTest');
    const sortBy = document.getElementById('sortBy');
    const exportBtn = document.getElementById('exportPDFBtn');
    
    if (searchUser) {
        searchUser.addEventListener('input', debounce(() => filterResults(), 300));
    }
    if (searchTest) {
        searchTest.addEventListener('input', debounce(() => filterResults(), 300));
    }
    if (sortBy) {
        sortBy.addEventListener('change', () => filterResults());
    }
    if (exportBtn) {
        exportBtn.addEventListener('click', () => exportResults());
    }
}

async function loadResults() {
    Spinner.show();
    try {
        allResults = await AdminAPI.getAllResults();
        displayResults(allResults);
    } catch (error) {
        console.error('Error loading results:', error);
        Toast.show('Failed to load results: ' + (error.message || 'Unknown error'), 'error');
        document.getElementById('resultsTableBody').innerHTML = 
            '<tr><td colspan="8" style="text-align: center; color: red;">Failed to load results. Please check your connection.</td></tr>';
    } finally {
        Spinner.hide();
    }
}

function filterResults() {
    let filtered = [...allResults];
    
    const searchUser = document.getElementById('searchUser')?.value.toLowerCase() || '';
    const searchTest = document.getElementById('searchTest')?.value.toLowerCase() || '';
    const sortBy = document.getElementById('sortBy')?.value || 'date_desc';
    
    // Apply filters
    if (searchUser) {
        filtered = filtered.filter(r => r.userName && r.userName.toLowerCase().includes(searchUser));
    }
    if (searchTest) {
        filtered = filtered.filter(r => r.testName && r.testName.toLowerCase().includes(searchTest));
    }
    
    // Apply sorting
    switch(sortBy) {
        case 'date_desc':
            filtered.sort((a, b) => new Date(b.dateTaken) - new Date(a.dateTaken));
            break;
        case 'date_asc':
            filtered.sort((a, b) => new Date(a.dateTaken) - new Date(b.dateTaken));
            break;
        case 'score_desc':
            filtered.sort((a, b) => b.score - a.score);
            break;
        case 'score_asc':
            filtered.sort((a, b) => a.score - b.score);
            break;
        default:
            filtered.sort((a, b) => new Date(b.dateTaken) - new Date(a.dateTaken));
    }
    
    displayResults(filtered);
}

function displayResults(results) {
    const tbody = document.getElementById('resultsTableBody');
    
    if (!results || results.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align: center;">No results found</td></tr>';
        return;
    }
    
    tbody.innerHTML = results.map(result => `
        <tr>
            <td><strong>${escapeHtml(result.userName)}</strong></td>
            <td>${escapeHtml(result.testName)}</td>
            <td>${result.totalQuestions || 0}</td>
            <td>${result.attemptedQuestions || 0}</td>
            <td>${result.correctAnswers || 0}</td>
            <td>
                <span class="badge ${getScoreBadgeClass(result.score)}">
                    ${result.score ? result.score.toFixed(1) : 0}%
                </span>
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

function formatTimeSpent(seconds) {
    if (!seconds) return '0m 0s';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
}

async function exportResults() {
    Spinner.show();
    try {
        await AdminAPI.exportResultsPDF();
        Toast.show('PDF export started!', 'success');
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