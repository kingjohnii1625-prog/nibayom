// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', function() {

    // ============================================
    // FEATURE 1: FORM VALIDATION (Contact Page)
    // ============================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent actual form submission

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            const feedbackDiv = document.getElementById('formFeedback');

            // Simple validation
            if (name === '' || email === '' || message === '') {
                feedbackDiv.textContent = 'Please fill in all required fields.';
                feedbackDiv.className = 'form-feedback error';
            } else if (!email.includes('@') || !email.includes('.')) {
                feedbackDiv.textContent = 'Please enter a valid email address.';
                feedbackDiv.className = 'form-feedback error';
            } else {
                feedbackDiv.textContent = 'Thank you for your message! We will get back to you soon.';
                feedbackDiv.className = 'form-feedback success';
                // Optionally clear the form
                // contactForm.reset();
            }
        });
    }

    // ============================================
    // FEATURE 2: ADD TO CART ALERT (Products Page)
    // ============================================
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            const product = this.getAttribute('data-product') || 'item';
            alert(`🛒 ${product} added to your cart! (Demo functionality)`);
        });
    });

    // ============================================
    // FEATURE 3: DARK/LIGHT MODE SWITCHER (with toggle)
    // ============================================
    // Create the toggle button and add it to the page
    const header = document.querySelector('header');
    const modeToggle = document.createElement('button');
    modeToggle.textContent = '🌙 Dark Mode';
    modeToggle.id = 'themeToggle';
    modeToggle.style.marginLeft = '1rem';
    modeToggle.style.padding = '0.5rem 1rem';
    modeToggle.style.backgroundColor = 'var(--primary)';
    modeToggle.style.color = 'var(--dark)';
    modeToggle.style.border = 'none';
    modeToggle.style.borderRadius = '5px';
    modeToggle.style.cursor = 'pointer';
    modeToggle.style.fontWeight = 'bold';
    
    // Insert toggle into nav area (if nav exists)
    const nav = document.querySelector('nav');
    if (nav) {
        nav.appendChild(modeToggle);
    } else {
        // Fallback: append to header
        header.appendChild(modeToggle);
    }

    // Check for saved theme preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'light') {
        document.body.classList.add('light-mode');
        modeToggle.textContent = '☀️ Light Mode';
    }

    modeToggle.addEventListener('click', function() {
        document.body.classList.toggle('light-mode');
        
        // Update button text and save preference
        if (document.body.classList.contains('light-mode')) {
            modeToggle.textContent = '☀️ Light Mode';
            localStorage.setItem('theme', 'light');
        } else {
            modeToggle.textContent = '🌙 Dark Mode';
            localStorage.setItem('theme', 'dark');
        }
    });

    // ============================================
    // ADD CSS FOR LIGHT MODE DYNAMICALLY
    // ============================================
    const style = document.createElement('style');
    style.textContent = `
        .light-mode {
            --dark: #f0f4fa;
            --darker: #ffffff;
            --light: #0a0f1e;
            --gray: #2d3748;
            --card-bg: #e2e8f0;
            --primary: #0099cc;
            --secondary: #5a4fcf;
        }
        .light-mode .hero {
            background: linear-gradient(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.9)), url('https://via.placeholder.com/1920x600?text=Gaming+Setup') center/cover no-repeat;
        }
        .light-mode .hero h2 {
            color: var(--dark);
        }
        .light-mode .hero p {
            color: var(--dark);
        }
        .light-mode input, .light-mode select, .light-mode textarea {
            background-color: white;
            color: var(--dark);
            border: 1px solid var(--gray);
        }
    `;
    document.head.appendChild(style);

    // ============================================
    // BONUS: SCROLL ANIMATION (Simple reveal)
    // ============================================
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Target cards and sections for animation
    const animatedElements = document.querySelectorAll('.feature-card, .product-card, .team-member, .mission, .story');
    animatedElements.forEach(el => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

}); // End DOMContentLoaded