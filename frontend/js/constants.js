// Application Constants
const APP_CONFIG = {
    NAME: 'Quiz Bee',
    VERSION: '1.0.0',
    API_BASE_URL: 'http://localhost:8080/api',
    TOKEN_KEY: 'token',
    USER_KEY: 'user',
    DEFAULT_ADMIN: {
        email: 'admin@quizbee.com',
        password: 'admin123'
    },
    DEFAULT_USER: {
        email: 'user@quizbee.com',
        password: 'user123'
    },
    TEST_CONFIG: {
        MIN_TIME_LIMIT: 1,
        MAX_TIME_LIMIT: 180,
        DEFAULT_TIME_LIMIT: 30
    },
    PAGINATION: {
        DEFAULT_PAGE_SIZE: 10,
        PAGE_SIZES: [5, 10, 25, 50, 100]
    },
    TOAST_DURATION: 3000,
    DEBOUNCE_DELAY: 300
};

// HTTP Status Codes
const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    INTERNAL_ERROR: 500
};

// User Roles
const USER_ROLES = {
    ADMIN: 'ADMIN',
    USER: 'USER'
};

// Test Constants
const TEST_CONSTANTS = {
    MIN_QUESTIONS: 1,
    MAX_QUESTIONS: 100,
    OPTIONS_PER_QUESTION: 4
};

// Score Colors
const SCORE_COLORS = {
    EXCELLENT: '#28a745',
    GOOD: '#17a2b8',
    AVERAGE: '#ffc107',
    POOR: '#dc3545'
};

// Score Thresholds
const SCORE_THRESHOLDS = {
    EXCELLENT: 80,
    GOOD: 60,
    AVERAGE: 40
};