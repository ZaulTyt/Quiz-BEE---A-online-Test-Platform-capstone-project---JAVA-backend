// Authentication Handler
class AuthHandler {
    static isAuthenticated() {
        return localStorage.getItem('token') !== null;
    }
    
    static getUser() {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    }
    
    static getRole() {
        const user = this.getUser();
        return user ? user.role : null;
    }
    
    static setAuth(token, user) {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
    }
    
    static logout() {
        // Clear all localStorage data
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('test_timer');
        
        // Clear any test data
        const keys = Object.keys(localStorage);
        keys.forEach(key => {
            if (key.startsWith('quizbee_test_')) {
                localStorage.removeItem(key);
            }
        });
        
        // Redirect to login page
        window.location.href = '/pages/login.html';
    }
    
    static redirectBasedOnRole() {
        const user = this.getUser();
        if (!user) return;
        
        const currentPage = window.location.pathname;
        
        if (user.role === 'ADMIN') {
            if (currentPage.includes('/user/') || currentPage === '/pages/dashboard.html') {
                window.location.href = '/pages/admin/dashboard.html';
            }
        } else if (user.role === 'USER') {
            if (currentPage.includes('/admin/')) {
                window.location.href = '/pages/user/dashboard.html';
            }
        }
    }
    
    static protectRoute() {
        if (!this.isAuthenticated()) {
            if (!window.location.pathname.includes('login') && 
                !window.location.pathname.includes('register') &&
                !window.location.pathname.endsWith('index.html') &&
                window.location.pathname !== '/') {
                window.location.href = '/pages/login.html';
            }
            return false;
        }
        
        const user = this.getUser();
        const path = window.location.pathname;
        
        if (user.role === 'ADMIN' && path.includes('/user/')) {
            window.location.href = '/pages/admin/dashboard.html';
            return false;
        }
        
        if (user.role === 'USER' && path.includes('/admin/')) {
            window.location.href = '/pages/user/dashboard.html';
            return false;
        }
        
        return true;
    }
}