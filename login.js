document.addEventListener('DOMContentLoaded', function() {
    // Toggle password visibility
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Toggle eye icon
        const eyeIcon = this.querySelector('i');
        eyeIcon.classList.toggle('fa-eye');
        eyeIcon.classList.toggle('fa-eye-slash');
    });
    
    // Form validation
    const loginForm = document.getElementById('loginForm');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;
        const remember = document.getElementById('remember').checked;
        
        // Simple validation
        if (!username) {
            showError('Username is required');
            return;
        }
        
        if (!password) {
            showError('Password is required');
            return;
        }
        
        // If validation passes, simulate login
        simulateLogin(username, password, remember);
    });
    
    function showError(message) {
        // Remove any existing error messages
        const existingError = document.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Create error message element
        const errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        
        // Insert error message before the form
        loginForm.parentNode.insertBefore(errorElement, loginForm);
        
        // Remove error after 3 seconds
        setTimeout(() => {
            errorElement.remove();
        }, 3000);
    }
    
    function simulateLogin(username, password, remember) {
        // Show loading state
        const loginBtn = document.querySelector('.login-btn');
        const originalText = loginBtn.textContent;
        
        loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authenticating...';
        loginBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // For demo purposes, always succeed
            showSuccess('Login successful! Redirecting...');
            
            // Reset button
            loginBtn.textContent = originalText;
            loginBtn.disabled = false;
            
            // In a real application, you would redirect here
            // window.location.href = '/dashboard';
        }, 2000);
    }
    
    function showSuccess(message) {
        // Remove any existing messages
        const existingMessage = document.querySelector('.success-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create success message element
        const successElement = document.createElement('div');
        successElement.className = 'success-message';
        successElement.textContent = message;
        
        // Insert success message before the form
        loginForm.parentNode.insertBefore(successElement, loginForm);
        
        // Remove success message after 3 seconds
        setTimeout(() => {
            successElement.remove();
        }, 3000);
    }
    
    // Add animation to radiation symbol
    const radiationSymbol = document.querySelector('.radiation-symbol');
    
    function animateRadiation() {
        radiationSymbol.style.transform = 'rotate(0deg)';
        setTimeout(() => {
            radiationSymbol.style.transition = 'transform 20s linear';
            radiationSymbol.style.transform = 'rotate(360deg)';
        }, 100);
    }
    
    // Start animation
    animateRadiation();
    
    // Restart animation when it completes
    radiationSymbol.addEventListener('transitionend', () => {
        radiationSymbol.style.transition = 'none';
        animateRadiation();
    });
});