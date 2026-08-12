/**
 * Quiz Bee - Create/Edit Test JavaScript
 * Handles test creation, editing, and question management
 * Complete with validation, API integration, and UI updates
 */

// Global variables
let editMode = false;
let editTestId = null;
let currentTestData = null;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('Create Test page loaded');
    
    // Check authentication
    if (!AuthHandler.protectRoute()) return;
    
    // Load navbar
    Navbar.load('admin');
    
    // Check if editing existing test
    const urlParams = new URLSearchParams(window.location.search);
    const testId = urlParams.get('id');
    
    if (testId) {
        editMode = true;
        editTestId = testId;
        updateUIForEditMode();
        loadTestForEdit(testId);
    } else {
        updateUIForCreateMode();
    }
    
    // Setup form validation
    setupFormValidation();
    
    // Setup keyboard shortcuts
    setupKeyboardShortcuts();
});

/**
 * Update UI for edit mode
 */
function updateUIForEditMode() {
    const formTitle = document.getElementById('formTitle');
    const submitBtn = document.getElementById('submitBtn');
    const pageTitle = document.querySelector('title');
    
    if (formTitle) {
        formTitle.innerHTML = '<i class="fas fa-edit"></i> Edit Test';
    }
    if (submitBtn) {
        submitBtn.innerHTML = '<i class="fas fa-save"></i> Update Test';
    }
    if (pageTitle) {
        pageTitle.textContent = 'Edit Test - Quiz Bee';
    }
}

/**
 * Update UI for create mode
 */
function updateUIForCreateMode() {
    const formTitle = document.getElementById('formTitle');
    const submitBtn = document.getElementById('submitBtn');
    const pageTitle = document.querySelector('title');
    
    if (formTitle) {
        formTitle.innerHTML = '<i class="fas fa-plus-circle"></i> Create New Test';
    }
    if (submitBtn) {
        submitBtn.innerHTML = '<i class="fas fa-save"></i> Create Test';
    }
    if (pageTitle) {
        pageTitle.textContent = 'Create Test - Quiz Bee';
    }
}

/**
 * Setup form validation
 */
function setupFormValidation() {
    const testNameInput = document.getElementById('testName');
    const timeLimitInput = document.getElementById('timeLimit');
    const descriptionInput = document.getElementById('description');
    
    // Test name validation
    if (testNameInput) {
        testNameInput.addEventListener('input', function() {
            validateTestName(this.value);
        });
        
        testNameInput.addEventListener('blur', function() {
            if (this.value.trim() === '') {
                showFieldError('testName', 'Test name is required');
            } else if (this.value.trim().length < 3) {
                showFieldError('testName', 'Test name must be at least 3 characters');
            } else {
                clearFieldError('testName');
            }
        });
    }
    
    // Time limit validation
    if (timeLimitInput) {
        timeLimitInput.addEventListener('input', function() {
            let value = parseInt(this.value);
            if (isNaN(value)) {
                this.value = 30;
            } else if (value < 1) {
                this.value = 1;
                showFieldError('timeLimit', 'Minimum time limit is 1 minute');
            } else if (value > 180) {
                this.value = 180;
                showFieldError('timeLimit', 'Maximum time limit is 180 minutes');
            } else {
                clearFieldError('timeLimit');
            }
        });
    }
    
    // Description character counter
    if (descriptionInput) {
        descriptionInput.addEventListener('input', function() {
            const maxLength = 500;
            const remaining = maxLength - this.value.length;
            updateCharacterCounter(remaining);
        });
    }
}

/**
 * Validate test name
 */
function validateTestName(name) {
    if (!name || name.trim() === '') {
        return false;
    }
    if (name.trim().length < 3) {
        return false;
    }
    return true;
}

/**
 * Show field error message
 */
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (!field) return;
    
    // Remove existing error
    clearFieldError(fieldId);
    
    // Add error class
    field.classList.add('error');
    
    // Add error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.id = `${fieldId}-error`;
    errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
    errorDiv.style.color = '#dc3545';
    errorDiv.style.fontSize = '0.75rem';
    errorDiv.style.marginTop = '0.25rem';
    
    field.parentNode.appendChild(errorDiv);
}

/**
 * Clear field error message
 */
function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    if (field) {
        field.classList.remove('error');
    }
    
    const errorDiv = document.getElementById(`${fieldId}-error`);
    if (errorDiv) {
        errorDiv.remove();
    }
}

/**
 * Update character counter for description
 */
function updateCharacterCounter(remaining) {
    const counter = document.getElementById('charCounter');
    if (counter) {
        counter.textContent = `${remaining} characters remaining`;
        if (remaining < 0) {
            counter.style.color = '#dc3545';
        } else if (remaining < 50) {
            counter.style.color = '#ffc107';
        } else {
            counter.style.color = '#6c757d';
        }
    }
}

/**
 * Setup keyboard shortcuts
 */
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl+S or Cmd+S to save
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
            e.preventDefault();
            saveTest();
        }
        // Escape to cancel
        if (e.key === 'Escape') {
            cancelEdit();
        }
    });
}

/**
 * Load test data for editing
 */
async function loadTestForEdit(testId) {
    Spinner.show('Loading test data...');
    
    try {
        const tests = await AdminAPI.getAllTests();
        const test = tests.find(t => t.id === testId);
        
        if (test) {
            currentTestData = test;
            
            // Populate form fields
            document.getElementById('testName').value = test.name;
            document.getElementById('description').value = test.description || '';
            document.getElementById('timeLimit').value = test.timeLimit;
            
            // Show question section
            showQuestionSection();
            
            // Display existing questions
            if (test.questions && test.questions.length > 0) {
                displayExistingQuestions(test.questions);
            } else {
                displayNoQuestionsMessage();
            }
            
            Toast.show('Test loaded successfully', 'success');
        } else {
            Toast.show('Test not found', 'error');
            setTimeout(() => window.location.href = 'dashboard.html', 1500);
        }
    } catch (error) {
        console.error('Error loading test:', error);
        Toast.show('Failed to load test data: ' + (error.message || 'Unknown error'), 'error');
    } finally {
        Spinner.hide();
    }
}

/**
 * Show question section
 */
function showQuestionSection() {
    const questionSection = document.getElementById('questionSection');
    if (questionSection) {
        questionSection.style.display = 'block';
        questionSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

/**
 * Display existing questions
 */
function displayExistingQuestions(questions) {
    const questionsContainer = document.getElementById('existingQuestions');
    if (!questionsContainer) return;
    
    const questionsCount = questions.length;
    
    let html = `
        <div class="questions-header">
            <h4><i class="fas fa-list"></i> Questions (${questionsCount})</h4>
            <div class="questions-stats">
                <span class="badge badge-info">Total: ${questionsCount}</span>
            </div>
        </div>
        <div class="questions-list">
    `;
    
    questions.forEach((question, index) => {
        const isLast = index === questions.length - 1;
        html += `
            <div class="question-item" data-question-id="${question.id}">
                <div class="question-header">
                    <div class="question-number">
                        <span class="question-num">Q${index + 1}</span>
                        <span class="question-type">MCQ</span>
                    </div>
                    <div class="question-actions">
                        <button class="btn btn-icon btn-edit" onclick="editQuestion('${question.id}')" title="Edit Question">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-icon btn-delete" onclick="deleteQuestion('${question.id}')" title="Delete Question">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="question-text">
                    ${escapeHtml(question.questionText)}
                </div>
                <div class="question-options">
                    ${question.options.map((opt, optIdx) => `
                        <div class="option-item ${question.correctAnswer === optIdx ? 'correct' : ''}">
                            <span class="option-letter">${String.fromCharCode(65 + optIdx)}.</span>
                            <span class="option-text">${escapeHtml(opt)}</span>
                            ${question.correctAnswer === optIdx ? '<span class="correct-badge"><i class="fas fa-check"></i> Correct</span>' : ''}
                        </div>
                    `).join('')}
                </div>
                ${!isLast ? '<div class="question-divider"></div>' : ''}
            </div>
        `;
    });
    
    html += `
        </div>
        <div class="add-question-btn-container">
            <button class="btn btn-primary" onclick="openAddQuestionModal()">
                <i class="fas fa-plus"></i> Add New Question
            </button>
        </div>
    `;
    
    questionsContainer.innerHTML = html;
}

/**
 * Display no questions message
 */
function displayNoQuestionsMessage() {
    const questionsContainer = document.getElementById('existingQuestions');
    if (!questionsContainer) return;
    
    questionsContainer.innerHTML = `
        <div class="empty-questions">
            <i class="fas fa-question-circle"></i>
            <h4>No Questions Yet</h4>
            <p>Start adding questions to your test. Click the button below to add your first question.</p>
            <button class="btn btn-primary" onclick="openAddQuestionModal()">
                <i class="fas fa-plus"></i> Add First Question
            </button>
        </div>
    `;
}

/**
 * Open add question modal
 */
function openAddQuestionModal() {
    if (!editTestId) {
        Toast.show('Please save the test first before adding questions', 'warning');
        return;
    }
    
    // Reset modal form
    const modal = document.getElementById('questionModal');
    const modalTitle = document.getElementById('modalTitle');
    const questionForm = document.getElementById('questionForm');
    const currentQuestionId = document.getElementById('currentQuestionId');
    
    if (modalTitle) modalTitle.textContent = 'Add New Question';
    if (questionForm) questionForm.reset();
    if (currentQuestionId) currentQuestionId.value = '';
    
    // Reset correct answer dropdown
    const correctAnswer = document.getElementById('correctAnswer');
    if (correctAnswer) correctAnswer.value = '0';
    
    // Show modal
    if (modal) modal.classList.add('active');
    
    // Focus on question text
    setTimeout(() => {
        const questionText = document.getElementById('questionText');
        if (questionText) questionText.focus();
    }, 100);
}

/**
 * Edit existing question
 */
async function editQuestion(questionId) {
    if (!editTestId) {
        Toast.show('Test not found', 'error');
        return;
    }
    
    Spinner.show('Loading question...');
    
    try {
        const tests = await AdminAPI.getAllTests();
        const test = tests.find(t => t.id === editTestId);
        
        if (!test) {
            Toast.show('Test not found', 'error');
            return;
        }
        
        const question = test.questions.find(q => q.id === questionId);
        
        if (question) {
            // Populate modal with question data
            document.getElementById('modalTitle').textContent = 'Edit Question';
            document.getElementById('questionText').value = question.questionText;
            document.getElementById('opt1').value = question.options[0] || '';
            document.getElementById('opt2').value = question.options[1] || '';
            document.getElementById('opt3').value = question.options[2] || '';
            document.getElementById('opt4').value = question.options[3] || '';
            document.getElementById('correctAnswer').value = question.correctAnswer;
            document.getElementById('currentQuestionId').value = questionId;
            
            // Show modal
            document.getElementById('questionModal').classList.add('active');
        } else {
            Toast.show('Question not found', 'error');
        }
    } catch (error) {
        Toast.show('Failed to load question: ' + (error.message || 'Unknown error'), 'error');
    } finally {
        Spinner.hide();
    }
}

/**
 * Delete question
 */
async function deleteQuestion(questionId) {
    // Show confirmation dialog
    const confirmed = await showConfirmDialog(
        'Delete Question',
        'Are you sure you want to delete this question? This action cannot be undone.',
        'warning'
    );
    
    if (!confirmed) return;
    
    Spinner.show('Deleting question...');
    
    try {
        await AdminAPI.deleteQuestion(editTestId, questionId);
        Toast.show('Question deleted successfully!', 'success');
        
        // Reload test data
        await loadTestForEdit(editTestId);
    } catch (error) {
        Toast.show('Failed to delete question: ' + (error.message || 'Unknown error'), 'error');
    } finally {
        Spinner.hide();
    }
}

/**
 * Save question (add or update)
 */
async function saveQuestion() {
    const testId = editTestId;
    const questionId = document.getElementById('currentQuestionId').value;
    const questionText = document.getElementById('questionText').value.trim();
    const opt1 = document.getElementById('opt1').value.trim();
    const opt2 = document.getElementById('opt2').value.trim();
    const opt3 = document.getElementById('opt3').value.trim();
    const opt4 = document.getElementById('opt4').value.trim();
    const correctAnswer = parseInt(document.getElementById('correctAnswer').value);
    
    // Validation
    if (!questionText) {
        Toast.show('Question text is required', 'error');
        document.getElementById('questionText').focus();
        return;
    }
    
    if (questionText.length < 5) {
        Toast.show('Question must be at least 5 characters', 'error');
        return;
    }
    
    if (questionText.length > 500) {
        Toast.show('Question cannot exceed 500 characters', 'error');
        return;
    }
    
    if (!opt1 || !opt2 || !opt3 || !opt4) {
        Toast.show('All four options are required', 'error');
        return;
    }
    
    // Check for duplicate options
    const options = [opt1, opt2, opt3, opt4];
    const uniqueOptions = new Set(options);
    if (uniqueOptions.size < 4) {
        Toast.show('All options must be unique', 'warning');
        return;
    }
    
    const questionData = {
        questionText: questionText,
        options: [opt1, opt2, opt3, opt4],
        correctAnswer: correctAnswer
    };
    
    Spinner.show(questionId ? 'Updating question...' : 'Adding question...');
    
    try {
        if (questionId) {
            // Update existing question
            await AdminAPI.updateQuestion(testId, questionId, questionData);
            Toast.show('Question updated successfully!', 'success');
        } else {
            // Add new question
            await AdminAPI.addQuestion(testId, questionData);
            Toast.show('Question added successfully!', 'success');
        }
        
        // Close modal
        closeModal();
        
        // Reload test to show updated questions
        await loadTestForEdit(testId);
    } catch (error) {
        Toast.show(error.message || 'Failed to save question', 'error');
    } finally {
        Spinner.hide();
    }
}

/**
 * Close modal
 */
function closeModal() {
    const modal = document.getElementById('questionModal');
    if (modal) {
        modal.classList.remove('active');
    }
    
    // Reset form
    const form = document.getElementById('questionForm');
    if (form) form.reset();
    
    // Clear current question ID
    const currentQuestionId = document.getElementById('currentQuestionId');
    if (currentQuestionId) currentQuestionId.value = '';
}

/**
 * Save test (create or update)
 */
async function saveTest() {
    const testName = document.getElementById('testName').value.trim();
    const description = document.getElementById('description').value.trim();
    const timeLimit = parseInt(document.getElementById('timeLimit').value);
    
    // Validation
    if (!testName) {
        Toast.show('Test name is required', 'error');
        document.getElementById('testName').focus();
        return;
    }
    
    if (testName.length < 3) {
        Toast.show('Test name must be at least 3 characters', 'error');
        return;
    }
    
    if (testName.length > 100) {
        Toast.show('Test name cannot exceed 100 characters', 'error');
        return;
    }
    
    if (isNaN(timeLimit) || timeLimit < 1 || timeLimit > 180) {
        Toast.show('Time limit must be between 1 and 180 minutes', 'error');
        return;
    }
    
    const testData = {
        name: testName,
        description: description,
        timeLimit: timeLimit
    };
    
    Spinner.show(editMode ? 'Updating test...' : 'Creating test...');
    
    try {
        let result;
        if (editMode) {
            result = await AdminAPI.updateTest(editTestId, testData);
            Toast.show('Test updated successfully!', 'success');
        } else {
            result = await AdminAPI.createTest(testData);
            editTestId = result.id;
            editMode = true;
            updateUIForEditMode();
            Toast.show('Test created successfully! You can now add questions.', 'success');
        }
        
        // Show question section
        showQuestionSection();
        
        // Reload to show existing questions
        await loadTestForEdit(editTestId);
        
        // Scroll to question section
        const questionSection = document.getElementById('questionSection');
        if (questionSection) {
            questionSection.scrollIntoView({ behavior: 'smooth' });
        }
    } catch (error) {
        console.error('Error saving test:', error);
        Toast.show(error.message || 'Failed to save test', 'error');
    } finally {
        Spinner.hide();
    }
}

/**
 * Cancel edit and go back
 */
function cancelEdit() {
    const hasChanges = checkForUnsavedChanges();
    
    if (hasChanges) {
        showConfirmDialog(
            'Unsaved Changes',
            'You have unsaved changes. Are you sure you want to leave?',
            'warning'
        ).then(confirmed => {
            if (confirmed) {
                window.location.href = 'dashboard.html';
            }
        });
    } else {
        window.location.href = 'dashboard.html';
    }
}

/**
 * Check for unsaved changes
 */
function checkForUnsavedChanges() {
    const testName = document.getElementById('testName')?.value.trim() || '';
    const description = document.getElementById('description')?.value.trim() || '';
    const timeLimit = document.getElementById('timeLimit')?.value || '30';
    
    if (editMode && currentTestData) {
        return testName !== currentTestData.name ||
               description !== (currentTestData.description || '') ||
               parseInt(timeLimit) !== currentTestData.timeLimit;
    } else {
        return testName !== '' || description !== '';
    }
}

/**
 * Show confirmation dialog
 */
function showConfirmDialog(title, message, type = 'info') {
    return new Promise((resolve) => {
        const modal = ModalComponent.create({
            title: title,
            icon: type === 'warning' ? 'fa-exclamation-triangle' : 'fa-question-circle',
            headerColor: type === 'warning' ? '#ffc107' : 'var(--primary)',
            content: `<p>${escapeHtml(message)}</p>`,
            buttons: [
                { text: 'Cancel', type: 'secondary', action: 'close' },
                { text: 'Yes, Continue', type: type === 'warning' ? 'warning' : 'primary', action: 'confirm' }
            ],
            onConfirm: () => resolve(true),
            onClose: () => resolve(false)
        });
        
        // Handle modal close without confirmation
        const closeHandler = () => {
            resolve(false);
            modal.removeEventListener('modalClosed', closeHandler);
        };
        modal.addEventListener('modalClosed', closeHandler);
    });
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Export functions for global access
window.saveTest = saveTest;
window.cancelEdit = cancelEdit;
window.openAddQuestionModal = openAddQuestionModal;
window.saveQuestion = saveQuestion;
window.closeModal = closeModal;
window.editQuestion = editQuestion;
window.deleteQuestion = deleteQuestion;