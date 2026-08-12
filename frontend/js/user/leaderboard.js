// User Leaderboard - Complete with all functionality

let leaderboardData = [];
let userRank = null;

document.addEventListener('DOMContentLoaded', () => {
    if (!AuthHandler.protectRoute()) return;
    Navbar.load('user');
    loadUserRank();
    loadTopUsers();
});

async function loadUserRank() {
    try {
        userRank = await UserAPI.getMyRank();
        const rankCard = document.getElementById('userRank');
        const rankText = document.getElementById('userRankText');
        
        if (userRank && userRank !== -1 && userRank !== undefined) {
            if (rankCard) rankCard.innerHTML = `#${userRank}`;
            if (rankText) {
                if (userRank === 1) {
                    rankText.innerHTML = '🏆 Congratulations! You are the champion! 🏆';
                } else if (userRank <= 3) {
                    rankText.innerHTML = '🎉 Amazing! You are in the top 3! 🎉';
                } else if (userRank <= 10) {
                    rankText.innerHTML = `🌟 Great job! You're ranked #${userRank} overall! 🌟`;
                } else {
                    rankText.innerHTML = `📈 Keep going! Complete more tests to improve your rank (Current: #${userRank})`;
                }
            }
        } else {
            if (rankCard) rankCard.innerHTML = 'Not Ranked';
            if (rankText) rankText.innerHTML = 'Take more tests to appear on the leaderboard! The more you practice, the higher you climb!';
        }
    } catch (error) {
        console.error('Failed to load user rank:', error);
        const rankCard = document.getElementById('userRank');
        if (rankCard) rankCard.innerHTML = 'Error';
    }
}

async function loadTopUsers() {
    Spinner.show();
    try {
        leaderboardData = await UserAPI.getTopUsers(10);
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
        <tr class="${userRank === entry.rank ? 'current-user-row' : ''}" style="${getRankRowStyle(entry.rank)}">
            <td>
                <strong>#${entry.rank}</strong>
                ${getRankEmoji(entry.rank)}
            </td>
            <td>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <div class="avatar" style="background: ${getAvatarColor(entry.rank)}">
                        ${getInitials(entry.userName)}
                    </div>
                    <div>
                        <strong>${escapeHtml(entry.userName)}</strong>
                        ${userRank === entry.rank ? '<span class="badge badge-primary" style="margin-left: 8px;">You</span>' : ''}
                    </div>
                </div>
            </td>
            <td>${entry.testsAttempted || 0}</td>
            <td>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <strong style="min-width: 45px;">${entry.averageScore ? entry.averageScore.toFixed(1) : 0}%</strong>
                    <div style="flex: 1; height: 6px; background: #e0e0e0; border-radius: 3px; overflow: hidden;">
                        <div style="width: ${entry.averageScore || 0}%; height: 100%; background: ${getScoreColor(entry.averageScore)}; border-radius: 3px;"></div>
                    </div>
                </div>
            </td>
            <td>${entry.totalScore || 0}</td>
            <td>${getAchievementBadge(entry.rank, entry.averageScore)}</td>
        </tr>
    `).join('');
}

function getRankRowStyle(rank) {
    if (rank === 1) return 'background: linear-gradient(135deg, #FFD70015, #FFA50015);';
    if (rank === 2) return 'background: linear-gradient(135deg, #C0C0C015, #A9A9A915);';
    if (rank === 3) return 'background: linear-gradient(135deg, #CD7F3215, #B8733315);';
    return '';
}

function getRankEmoji(rank) {
    if (rank === 1) return ' 👑';
    if (rank === 2) return ' 🥈';
    if (rank === 3) return ' 🥉';
    return '';
}

function getAvatarColor(rank) {
    if (rank === 1) return '#FFD700';
    if (rank === 2) return '#C0C0C0';
    if (rank === 3) return '#CD7F32';
    return 'var(--primary)';
}

function getScoreColor(score) {
    if (score >= 70) return '#28a745';
    if (score >= 40) return '#ffc107';
    return '#dc3545';
}

function getAchievementBadge(rank, avgScore) {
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