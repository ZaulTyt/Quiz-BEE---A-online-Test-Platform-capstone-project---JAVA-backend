// API Configuration
const API_BASE_URL = 'http://localhost:8080/api';

// Get Auth Token
function getAuthToken() {
    return localStorage.getItem('token');
}

// API Request Function
async function apiRequest(endpoint, method = 'GET', data = null, requiresAuth = true) {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers = {
        'Content-Type': 'application/json',
    };
    
    if (requiresAuth) {
        const token = getAuthToken();
        if (!token) {
            if (!window.location.pathname.includes('login') && 
                !window.location.pathname.includes('register')) {
                window.location.href = '/pages/login.html';
            }
            throw new Error('No auth token');
        }
        headers['Authorization'] = `Bearer ${token}`;
    }
    
    const config = {
        method,
        headers,
    };
    
    if (data) {
        config.body = JSON.stringify(data);
    }
    
    try {
        const response = await fetch(url, config);
        
        if (response.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/pages/login.html';
            throw new Error('Unauthorized');
        }
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'API request failed');
        }
        
        if (method === 'DELETE') {
            return { success: true };
        }
        
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Auth APIs
const AuthAPI = {
    register: (userData) => apiRequest('/auth/register', 'POST', userData, false),
    login: (credentials) => apiRequest('/auth/login', 'POST', credentials, false),
};

// Admin APIs
const AdminAPI = {
    getAllTests: () => apiRequest('/admin/tests'),
    createTest: (testData) => apiRequest('/admin/tests', 'POST', testData),
    updateTest: (testId, testData) => apiRequest(`/admin/tests/${testId}`, 'PUT', testData),
    deleteTest: (testId) => apiRequest(`/admin/tests/${testId}`, 'DELETE'),
    addQuestion: (testId, questionData) => apiRequest(`/admin/tests/${testId}/questions`, 'POST', questionData),
    updateQuestion: (testId, questionId, questionData) => 
        apiRequest(`/admin/questions/${questionId}?testId=${testId}`, 'PUT', questionData),
    deleteQuestion: (testId, questionId) => 
        apiRequest(`/admin/questions/${questionId}?testId=${testId}`, 'DELETE'),
    getAllResults: () => apiRequest('/admin/results'),
    getLeaderboard: () => apiRequest('/admin/leaderboard'),
    exportResultsPDF: () => {
        window.open(`${API_BASE_URL}/admin/results/export/pdf?token=${getAuthToken()}`, '_blank');
    },
};

// User APIs
const UserAPI = {
    getAvailableTests: () => apiRequest('/user/tests'),
    getTest: (testId) => apiRequest(`/user/tests/${testId}`),
    submitTest: (testId, answers, timeSpent) => 
        apiRequest(`/user/tests/${testId}/submit`, 'POST', { answers, timeSpent }),
    getMyResults: () => apiRequest('/user/results'),
    getMyRank: () => apiRequest('/user/leaderboard/position'),
    getTopUsers: (limit) => apiRequest(`/user/leaderboard/top/${limit}`),
    exportMyResultsPDF: () => {
        window.open(`${API_BASE_URL}/user/results/export/pdf?token=${getAuthToken()}`, '_blank');
    },
};