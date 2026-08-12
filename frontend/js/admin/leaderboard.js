// Admin Leaderboard - Complete with all functionality

let leaderboardData = [];

document.addEventListener('DOMContentLoaded', () => {
    if (!AuthHandler.protectRoute()) return;
    Navbar.load('admin');
    loadLeaderboard();
});

async function loadLeaderboard() {
    Spinner.show();
    try {
        leaderboardData = await AdminAPI.getLeaderboard();
        displayLeaderboard(leaderboardData);
    } catch (error) {
        console.error('Error loading leaderboard:', error);
        Toast.show('Failed to load leaderboard: ' + (error.message || 'Unknown error'), 'error');
        document.getElementById('leaderboardBody').innerHTML = 
            '<tr><td colspan="6" style="text-align: center; color: red;">Failed to load leaderboard</td></tr>';
    } finally {
        Spinner.hide();
    }
}

function displayLeaderboard(leaderboard) {
    const tbody = document.getElementById('leaderboardBody');
    
    if (!leaderboard || leaderboard.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No data available</td></tr>';
        return;
    }
    
    tbody.innerHTML = leaderboard.map(entry => `
        <tr style="${getRankRowStyle(entry.rank)}">
            <td>
                <strong>#${entry.rank}</strong>
                ${getRankIcon(entry.rank)}
            </td>
            <td>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <div class="avatar">${getInitials(entry.userName)}</div>
                    <strong>${escapeHtml(entry.userName)}</strong>
                </div>
            </td>
            <td>${entry.testsAttempted || 0}</td>
            <td>
                <strong>${entry.averageScore ? entry.averageScore.toFixed(1) : 0}%</strong>
                <div class="progress-bar-mini">
                    <div style="width: ${entry.averageScore || 0}%; height: 4px; background: var(--primary); border-radius: 2px;"></div>
                </div>
            </td>
            <td>${entry.totalScore || 0}</td>
            <td>${getPerformanceBadge(entry.rank, entry.averageScore)}</td>
        </tr>
    `).join('');
}

function getRankRowStyle(rank) {
    if (rank === 1) return 'background: linear-gradient(135deg, #FFD70020, #FFA50020);';
    if (rank === 2) return 'background: linear-gradient(135deg, #C0C0C020, #A9A9A920);';
    if (rank === 3) return 'background: linear-gradient(135deg, #CD7F3220, #B8733320);';
    return '';
}

function getRankIcon(rank) {
    if (rank === 1) return ' <span style="font-size: 1.2rem;">👑</span>';
    if (rank === 2) return ' <span style="font-size: 1.2rem;">🥈</span>';
    if (rank === 3) return ' <span style="font-size: 1.2rem;">🥉</span>';
    return '';
}

function getPerformanceBadge(rank, avgScore) {
    if (rank === 1) return '<span class="badge badge-success">🏆 Champion</span>';
    if (rank === 2) return '<span class="badge badge-info">⭐ Star Performer</span>';
    if (rank === 3) return '<span class="badge badge-primary">🌟 Rising Star</span>';
    if (avgScore >= 70) return '<span class="badge badge-success">📈 Top Performer</span>';
    if (avgScore >= 40) return '<span class="badge badge-warning">📚 Active Learner</span>';
    return '<span class="badge badge-secondary">🎯 Participant</span>';
}

function getInitials(name) {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}