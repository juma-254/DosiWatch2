document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const editBtn = document.getElementById('editBtn');
    const saveBtn = document.getElementById('saveBtn');
    const cancelBtn = document.getElementById('cancelBtn');
    const profileForm = document.getElementById('profileForm');
    const formInputs = profileForm.querySelectorAll('input');
    const changePasswordBtn = document.getElementById('changePasswordBtn');
    const passwordModal = document.getElementById('passwordModal');
    const closeModal = document.querySelector('.close-modal');
    const cancelPasswordBtn = document.getElementById('cancelPasswordBtn');
    const passwordForm = document.getElementById('passwordForm');
    const avatarEditBtn = document.getElementById('avatarEditBtn');

    // Enable form editing
    editBtn.addEventListener('click', function() {
        formInputs.forEach(input => {
            input.disabled = false;
        });
        
        editBtn.style.display = 'none';
        saveBtn.style.display = 'block';
        cancelBtn.style.display = 'block';
    });

    // Cancel editing
    cancelBtn.addEventListener('click', function() {
        formInputs.forEach(input => {
            input.disabled = true;
            // In a real app, we would reset to original values here
        });
        
        editBtn.style.display = 'block';
        saveBtn.style.display = 'none';
        cancelBtn.style.display = 'none';
    });

    // Save profile changes
    profileForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // In a real app, we would send the updated data to the server
        console.log('Profile updated with:', {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            organization: document.getElementById('organization').value,
            department: document.getElementById('department').value
        });
        
        // Disable form after saving
        formInputs.forEach(input => {
            input.disabled = true;
        });
        
        editBtn.style.display = 'block';
        saveBtn.style.display = 'none';
        cancelBtn.style.display = 'none';
        
        // Show success message
        alert('Profile updated successfully!');
    });

    // Change password modal
    changePasswordBtn.addEventListener('click', function() {
        passwordModal.style.display = 'flex';
    });

    closeModal.addEventListener('click', function() {
        passwordModal.style.display = 'none';
    });

    cancelPasswordBtn.addEventListener('click', function() {
        passwordModal.style.display = 'none';
    });

    // Close modal if clicked outside
    window.addEventListener('click', function(e) {
        if (e.target === passwordModal) {
            passwordModal.style.display = 'none';
        }
    });

    // Password form submission
    passwordForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const currentPassword = document.getElementById('currentPassword').value;
        const newPassword = document.getElementById('newPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        // Basic validation
        if (newPassword !== confirmPassword) {
            alert('New passwords do not match!');
            return;
        }
        
        if (newPassword.length < 8) {
            alert('Password must be at least 8 characters long!');
            return;
        }
        
        // In a real app, we would send this to the server
        console.log('Password change requested', {
            currentPassword,
            newPassword
        });
        
        // Reset form and close modal
        passwordForm.reset();
        passwordModal.style.display = 'none';
        
        alert('Password updated successfully!');
    });

    // Avatar edit functionality
    avatarEditBtn.addEventListener('click', function() {
        // In a real app, this would open a file picker
        const confirmChange = confirm('Would you like to change your profile picture?');
        
        if (confirmChange) {
            // Simulate avatar change
            const colors = ['#2a9d8f', '#e76f51', '#f4a261', '#e9c46a', '#264653'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            
            document.querySelector('.profile-avatar').style.background = `linear-gradient(135deg, ${randomColor}, ${randomColor}60)`;
            
            alert('Profile picture updated!');
        }
    });
});