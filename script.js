// Greeting and Date
const greetingEl = document.getElementById('greeting');
const dateEl = document.getElementById('date');

const now = new Date();
const hour = now.getHours();
let greeting = "Hello";

if (hour < 12) greeting = "Good morning";
else if (hour < 18) greeting = "Good afternoon";
else greeting = "Good evening";

if (greetingEl) greetingEl.textContent = greeting;
if (dateEl) dateEl.textContent = now.toDateString();

// Theme Toggle
const themeBtn = document.querySelectorAll('#theme-toggle');
themeBtn.forEach(btn => {
    btn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
    });
});

// Shopping Cart
let cartCount = 0;
const cartDisplay = document.getElementById('cart-count');
const addToCartBtns = document.querySelectorAll('.add-to-cart');

addToCartBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        cartCount++;
        if (cartDisplay) cartDisplay.textContent = cartCount;
    });
});

// Contact Form Validation
const form = document.getElementById('contact-form');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        if (!email.includes('@')) {
            alert("Please enter a valid email.");
        } else {
            alert("Form submitted successfully!");
            form.reset();
        }
    });
}
