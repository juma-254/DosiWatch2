document.addEventListener('DOMContentLoaded', function() {
    // Theme selection functionality
    const themeOptions = document.querySelectorAll('.theme-option');
    
    themeOptions.forEach(option => {
        option.addEventListener('click', function() {
            themeOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            
            const theme = this.getAttribute('data-theme');
            console.log('Theme changed to:', theme);
        });
    });
    
    // Form submission handling
    const saveButton = document.querySelector('.btn-primary');
    const cancelButton = document.querySelector('.btn-secondary');
    
    if (saveButton) {
        saveButton.addEventListener('click', function() {
            // Gather all settings values
            const unitPreference = document.querySelector('.form-select').value;
            const language = document.querySelectorAll('.form-select')[1].value;
            const theme = document.querySelector('.theme-option.active').getAttribute('data-theme');
            console.log('Settings saved:', {
                unitPreference,
                language,
                theme
            });
            
            // Show success feedback
            alert('Settings saved successfully!');
        });
    }
    
    if (cancelButton) {
        cancelButton.addEventListener('click', function() {
            alert('Changes discarded');
        });
    }
    
    // Toggle switches functionality
    const toggleInputs = document.querySelectorAll('.toggle-label input');
    
    toggleInputs.forEach(input => {
        input.addEventListener('change', function() {
            console.log('Toggle changed:', this.checked);
        });
    });
    
document.addEventListener('DOMContentLoaded', function() {
    
    // Connect Edit Profile button to profile page
    const editProfileBtn = document.querySelector('.setting-control .btn-outline');
    if (editProfileBtn && editProfileBtn.textContent.includes('Edit Profile')) {
        editProfileBtn.addEventListener('click', function() {
            window.location.href = 'profile.html';
        });
    }
});
});