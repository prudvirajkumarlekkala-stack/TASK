// Form state management
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const loginFormElement = document.getElementById('loginFormElement');
const signupFormElement = document.getElementById('signupFormElement');

// Store users in localStorage (for demonstration)
const USERS_KEY = 'task_users';

// Initialize
function initializeApp() {
    loadUsers();
    attachEventListeners();
}

// Event Listeners
function attachEventListeners() {
    loginFormElement.addEventListener('submit', handleLogin);
    signupFormElement.addEventListener('submit', handleSignup);
    
    // Password strength indicator
    const signupPassword = document.getElementById('signupPassword');
    if (signupPassword) {
        signupPassword.addEventListener('input', checkPasswordStrength);
    }
}

// Switch between login and signup
function switchToSignup() {
    loginForm.classList.add('hidden');
    signupForm.classList.remove('hidden');
    clearErrors();
}

function switchToLogin() {
    signupForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
    clearErrors();
}

// Toggle password visibility
function togglePasswordVisibility(fieldId) {
    const field = document.getElementById(fieldId);
    if (field.type === 'password') {
        field.type = 'text';
    } else {
        field.type = 'password';
    }
}

// Clear all error messages
function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(msg => msg.textContent = '');
}

// Validation functions
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

function validatePasswordStrength(password) {
    let strength = 0;
    // At least 8 characters
    if (password.length >= 8) strength++;
    // Contains uppercase and lowercase
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    // Contains numbers
    if (/\d/.test(password)) strength++;
    // Contains special characters
    if (/[!@#$%^&*]/.test(password)) strength++;
    
    return strength;
}

function checkPasswordStrength() {
    const password = document.getElementById('signupPassword').value;
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    
    if (!password) {
        strengthBar.className = 'strength-bar';
        strengthText.textContent = '';
        return;
    }
    
    const strength = validatePasswordStrength(password);
    
    strengthBar.className = 'strength-bar';
    
    if (strength <= 1) {
        strengthBar.classList.add('weak');
        strengthText.textContent = 'Weak password';
        strengthText.className = 'strength-text weak';
    } else if (strength === 2) {
        strengthBar.classList.add('fair');
        strengthText.textContent = 'Fair password';
        strengthText.className = 'strength-text fair';
    } else {
        strengthBar.classList.add('strong');
        strengthText.textContent = 'Strong password';
        strengthText.className = 'strength-text strong';
    }
}

// Form Validation and Submission
function handleLogin(e) {
    e.preventDefault();
    clearErrors();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    let isValid = true;
    
    // Validate email
    if (!email) {
        showError('loginEmailError', 'Email is required');
        isValid = false;
    } else if (!validateEmail(email)) {
        showError('loginEmailError', 'Please enter a valid email');
        isValid = false;
    }
    
    // Validate password
    if (!password) {
        showError('loginPasswordError', 'Password is required');
        isValid = false;
    } else if (!validatePassword(password)) {
        showError('loginPasswordError', 'Password must be at least 6 characters');
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Check if user exists
    const users = getUsers();
    const user = users.find(u => u.email === email);
    
    if (!user) {
        showError('loginEmailError', 'Email not found. Please sign up first.');
        return;
    }
    
    if (user.password !== password) {
        showError('loginPasswordError', 'Incorrect password');
        return;
    }
    
    // Successful login
    if (rememberMe) {
        localStorage.setItem('task_remembered_email', email);
    } else {
        localStorage.removeItem('task_remembered_email');
    }
    
    localStorage.setItem('task_current_user', JSON.stringify(user));
    showSuccessToast(`Welcome back, ${user.name}!`);
    
    // Simulate successful login (redirect after delay)
    setTimeout(() => {
        alert('Login successful! Redirecting to dashboard...');
        // window.location.href = '/dashboard';
    }, 2000);
    
    loginFormElement.reset();
}

function handleSignup(e) {
    e.preventDefault();
    clearErrors();
    
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    const termsAccepted = document.getElementById('terms').checked;
    
    let isValid = true;
    
    // Validate name
    if (!name) {
        showError('signupNameError', 'Full name is required');
        isValid = false;
    } else if (name.length < 2) {
        showError('signupNameError', 'Name must be at least 2 characters');
        isValid = false;
    }
    
    // Validate email
    if (!email) {
        showError('signupEmailError', 'Email is required');
        isValid = false;
    } else if (!validateEmail(email)) {
        showError('signupEmailError', 'Please enter a valid email');
        isValid = false;
    }
    
    // Validate password
    if (!password) {
        showError('signupPasswordError', 'Password is required');
        isValid = false;
    } else if (!validatePassword(password)) {
        showError('signupPasswordError', 'Password must be at least 6 characters');
        isValid = false;
    }
    
    // Validate password match
    if (password !== confirmPassword) {
        showError('signupConfirmPasswordError', 'Passwords do not match');
        isValid = false;
    }
    
    // Validate terms
    if (!termsAccepted) {
        showError('signupTermsError', 'You must accept the terms and conditions');
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Check if email already exists
    const users = getUsers();
    if (users.some(u => u.email === email)) {
        showError('signupEmailError', 'Email already registered. Please sign in instead.');
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    saveUsers(users);
    
    // Show success modal
    showSuccessModal('Account Created Successfully!', `Welcome ${name}! Your account has been created.`);
    
    // Clear form
    signupFormElement.reset();
    document.querySelector('.strength-bar').className = 'strength-bar';
    document.querySelector('.strength-text').textContent = '';
}

// Error handling
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

// Success notifications
function showSuccessModal(title, message) {
    const modal = document.getElementById('successModal');
    document.getElementById('successTitle').textContent = title;
    document.getElementById('successMessage').textContent = message;
    modal.classList.remove('hidden');
}

function closeSuccessModal() {
    const modal = document.getElementById('successModal');
    modal.classList.add('hidden');
    switchToLogin();
}

function showSuccessToast(message) {
    const toast = document.getElementById('successToast');
    const toastMessage = document.getElementById('toastMessage');
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

function closeToast() {
    const toast = document.getElementById('successToast');
    toast.classList.remove('show');
}

// Social login (placeholder)
function socialLogin(provider) {
    alert(`Signing in with ${provider.charAt(0).toUpperCase() + provider.slice(1)}...\n\nThis is a demo. In production, integrate with OAuth providers.`);
}

// LocalStorage management for users
function getUsers() {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function loadUsers() {
    // Add demo users if none exist
    const users = getUsers();
    if (users.length === 0) {
        const demoUsers = [
            {
                id: 1,
                name: 'John Doe',
                email: 'john@example.com',
                password: 'password123',
                createdAt: new Date().toISOString()
            },
            {
                id: 2,
                name: 'Jane Smith',
                email: 'jane@example.com',
                password: 'secure456',
                createdAt: new Date().toISOString()
            }
        ];
        saveUsers(demoUsers);
    }
    
    // Load remembered email if exists
    const rememberedEmail = localStorage.getItem('task_remembered_email');
    if (rememberedEmail) {
        document.getElementById('loginEmail').value = rememberedEmail;
        document.getElementById('rememberMe').checked = true;
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', initializeApp);

// Demo credentials hint
console.log('Demo Credentials:');
console.log('Email: john@example.com');
console.log('Password: password123');