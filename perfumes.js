 // Show product details form when "Shop Now" is clicked
document.querySelectorAll('.shop-now').forEach(button => {
    button.addEventListener('click', function() {
        document.getElementById('product-details-form').style.display = 'block';
    });
});

// Close the product details form when the close button is clicked
document.getElementById('close-btn').addEventListener('click', function() {
    document.getElementById('product-details-form').style.display = 'none';
});

// Close form when clicked outside
window.addEventListener('click', function(e) {
    if (e.target === document.getElementById('product-details-form')) {
        document.getElementById('product-details-form').style.display = 'none';
    }
});

// Show payment options when "Online Payment" is selected
document.querySelectorAll('input[name="payment"]').forEach(paymentOption => {
    paymentOption.addEventListener('change', function() {
        if (document.querySelector('input[name="payment"]:checked').value === 'online') {
            document.getElementById('bank-options').style.display = 'block';
        } else {
            document.getElementById('bank-options').style.display = 'none';
        }
    });
});

// Update Cart item count in Navbar
let cartCount = 0;

document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function() {
        cartCount++;
        document.getElementById('cart-btn').innerText = `Cart (${cartCount})`;
    });
});

// Validation for shipping form
document.getElementById('product-details-form').querySelector('form').addEventListener('submit', function(event) {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;

    if (name === '' || email === '' || phone === '' || address === '') {
        event.preventDefault();
        alert("All fields are required!");
    } else {
        alert("Order submitted successfully!");
    }
});

// Initialize Cart Count
document.getElementById('cart-btn').innerText = `Cart (${cartCount})`;

// Enable / Disable payment options based on selection
document.querySelectorAll('input[name="payment"]').forEach(paymentOption => {
    paymentOption.addEventListener('change', function() {
        const selectedPayment = document.querySelector('input[name="payment"]:checked').value;
        if (selectedPayment === 'online') {
            document.getElementById('bank-options').style.display = 'block';
            document.getElementById('payment-method').style.display = 'block';
        } else {
            document.getElementById('bank-options').style.display = 'none';
            document.getElementById('payment-method').style.display = 'none';
        }
    });
});






 