// script.js

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    form.addEventListener('submit', function(e) {
        e.preventDefault();  // Prevent form submission for validation

        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        // Basic validation
        if (name === '' || email === '' || message === '') {
            formMessage.textContent = 'Please fill in all fields.';
            formMessage.className = 'form-message error';
        } else {
            // Clear previous message
            formMessage.textContent = '';

            // Simulate form submission success
            formMessage.textContent = 'Thank you for contacting us! We will get back to you shortly.';
            formMessage.className = 'form-message success';

            // Optionally reset the form
            form.reset();
        }
    });
});
