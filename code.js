// Show login form
document.getElementById('login-btn').addEventListener('click', function() {
    document.getElementById('login-form').style.display = 'block';
});

// Show signup form
document.getElementById('signup-btn').addEventListener('click', function() {
    document.getElementById('signup-form').style.display = 'block';
});

// Close login form
document.getElementById('close-login').addEventListener('click', function() {
    document.getElementById('login-form').style.display = 'none';
});

// Close signup form
document.getElementById('close-signup').addEventListener('click', function() {
    document.getElementById('signup-form').style.display = 'none';
});

// Close forms when clicked outside
window.addEventListener('click', function(e) {
    if (e.target === document.getElementById('login-form')) {
        document.getElementById('login-form').style.display = 'none';
    } else if (e.target === document.getElementById('signup-form')) {
        document.getElementById('signup-form').style.display = 'none';
    }
});
