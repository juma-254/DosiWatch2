// password.js
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.password-form');
    const currentPassword = document.getElementById('current-password');
    const newPassword = document.getElementById('new-password');
    const confirmPassword = document.getElementById('confirm-password');
    const strengthFill = document.querySelector('.strength-fill');
    const strengthValue = document.getElementById('strength-value');
    const passwordMatch = document.getElementById('password-match');
    const toggleButtons = document.querySelectorAll('.toggle-password');
    
    // Toggle password visibility
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });
    
    // Check password strength
    newPassword.addEventListener('input', function() {
        const password = this.value;
        let strength = 0;
        let messages = [];
        
        if (password.length >= 8) {
            strength += 20;
        } else {
            messages.push('at least 8 characters');
        }
        
        if (password.match(/[a-z]+/)) {
            strength += 20;
        } else {
            messages.push('a lowercase letter');
        }
        
        if (password.match(/[A-Z]+/)) {
            strength += 20;
        } else {
            messages.push('an uppercase letter');
        }
        
        if (password.match(/[0-9]+/)) {
            strength += 20;
        } else {
            messages.push('a number');
        }
        
        if (password.match(/[!@#$%^&*(),.?":{}|<>]+/)) {
            strength += 20;
        } else {
            messages.push('a special character');
        }
        
        // Update strength meter
        strengthFill.style.width = strength + '%';
        
        // Update strength text and color
        if (strength < 40) {
            strengthFill.style.background = '#e53e3e'; // Red
            strengthValue.textContent = 'Weak';
            strengthValue.style.color = '#e53e3e';
        } else if (strength < 80) {
            strengthFill.style.background = '#d69e2e'; // Yellow
            strengthValue.textContent = 'Medium';
            strengthValue.style.color = '#d69e2e';
        } else {
            strengthFill.style.background = '#38a169'; // Green
            strengthValue.textContent = 'Strong';
            strengthValue.style.color = '#38a169';
        }
    });
    
    // Check password confirmation
    confirmPassword.addEventListener('input', function() {
        if (this.value !== newPassword.value) {
            passwordMatch.textContent = 'Passwords do not match';
            passwordMatch.style.color = '#e53e3e';
        } else {
            passwordMatch.textContent = 'Passwords match';
            passwordMatch.style.color = '#38a169';
        }
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Basic validation
        if (!currentPassword.value) {
            alert('Please enter your current password');
            return;
        }
        
        if (newPassword.value.length < 8) {
            alert('New password must be at least 8 characters long');
            return;
        }
        
        if (newPassword.value !== confirmPassword.value) {
            alert('New passwords do not match');
            return;
        }
        
        // In a real application, you would send this to your server
        alert('Password changed successfully!');
        window.location.href = 'settings.html';
    });
});