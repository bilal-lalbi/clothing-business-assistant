// Form handling for login and registration ONLY
document.addEventListener('DOMContentLoaded', function() {
    console.log('Main JS loaded'); // Debug line
    
    // Login form handling
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            // Simple validation
            if (email && password) {
                // In a real application, you would validate credentials with a server
                alert('Login successful! Redirecting to home page...');
                window.location.href = 'index.html';
            } else {
                alert('Please fill in all fields');
            }
        });
    }
    
    // Registration form handling
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            
            // Simple validation
            if (name && email && password) {
                // In a real application, you would register the user with a server
                alert('Registration successful! Please login.');
                window.location.href = 'login.html';
            } else {
                alert('Please fill in all fields');
            }
        });
    }
});