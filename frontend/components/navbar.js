// Navbar Component
class Navbar {
    static async load(role) {
        const navbarContainer = document.getElementById('navbar');
        if (!navbarContainer) return;
        
        const user = AuthHandler.getUser();
        const isAdmin = role === 'admin' || (user && user.role === 'ADMIN');
        
        let navItems = '';
        
        if (isAdmin) {
            navItems = `
                <li><a href="dashboard.html" class="nav-link"><i class="fas fa-tachometer-alt"></i> Dashboard</a></li>
                <li><a href="create-test.html" class="nav-link"><i class="fas fa-plus-circle"></i> Create Test</a></li>
                <li><a href="view-results.html" class="nav-link"><i class="fas fa-chart-line"></i> View Results</a></li>
                <li><a href="leaderboard.html" class="nav-link"><i class="fas fa-trophy"></i> Leaderboard</a></li>
                <li><a href="#" id="logoutBtn" class="nav-link logout-btn"><i class="fas fa-sign-out-alt"></i> Logout</a></li>
            `;
        } else {
            navItems = `
                <li><a href="dashboard.html" class="nav-link"><i class="fas fa-tachometer-alt"></i> Dashboard</a></li>
                <li><a href="view-results.html" class="nav-link"><i class="fas fa-chart-line"></i> My Results</a></li>
                <li><a href="leaderboard.html" class="nav-link"><i class="fas fa-trophy"></i> Leaderboard</a></li>
                <li><a href="#" id="logoutBtn" class="nav-link logout-btn"><i class="fas fa-sign-out-alt"></i> Logout</a></li>
            `;
        }
        
        navbarContainer.innerHTML = `
            <nav class="navbar">
                <div class="navbar-container">
                    <a href="dashboard.html" class="navbar-brand">
                        <i class="fas fa-brain"></i>
                        <span>Quiz Bee</span>
                    </a>
                    <ul class="nav-menu">
                        ${navItems}
                       
                    </ul>
                </div>
            </nav>
        `;
        
        // Attach logout event listener
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', function(e) {
                e.preventDefault();
                AuthHandler.logout();
            });
        }
        
        // Initialize dark mode toggle
        if (typeof DarkMode !== 'undefined' && DarkMode.init) {
            DarkMode.init();
        }
    }
}