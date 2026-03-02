// Form validation for registration form
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form inputs
            const nameInput = form.querySelector('input[type="text"]');
            const emailInput = form.querySelector('input[type="email"]');
            const passwordInput = form.querySelector('input[type="password"]');
            const phoneInput = form.querySelector('input[type="tel"]');
            const selectInputs = form.querySelectorAll('select');
            
            // Validate name
            if (!nameInput || nameInput.value.trim() === '') {
                showMessage('Please enter your full name', 'error');
                return;
            }
            
            if (nameInput.value.trim().length < 3) {
                showMessage('Name should be at least 3 characters long', 'error');
                return;
            }
            
            // Validate email
            if (!emailInput || emailInput.value.trim() === '') {
                showMessage('Please enter your email', 'error');
                return;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value)) {
                showMessage('Please enter a valid email address', 'error');
                return;
            }
            
            // Validate password
            if (!passwordInput || passwordInput.value === '') {
                showMessage('Please enter a password', 'error');
                return;
            }
            
            if (passwordInput.value.length < 6) {
                showMessage('Password should be at least 6 characters long', 'error');
                return;
            }
            
            // Validate phone
            if (!phoneInput || phoneInput.value.trim() === '') {
                showMessage('Please enter your phone number', 'error');
                return;
            }
            
            const phoneRegex = /^[6-9]{1}[0-9]{9}$/;
            if (!phoneRegex.test(phoneInput.value)) {
                showMessage('Please enter a valid Indian mobile number', 'error');
                return;
            }
            
            // Validate dropdowns if they exist
            let allSelectsFilled = true;
            selectInputs.forEach(select => {
                if (select.value === '' || select.value === '0') {
                    allSelectsFilled = false;
                }
            });
            
            if (!allSelectsFilled && selectInputs.length > 0) {
                showMessage('Please fill in all required fields', 'error');
                return;
            }
            
            // All validations passed
            showMessage('Registration successful! Thank you for applying.', 'success');
            
            // Clear form after successful submission
            setTimeout(() => {
                form.reset();
            }, 1000);
            
            // Here you can add code to send data to a server
            console.log('Form data:', {
                name: nameInput.value,
                email: emailInput.value,
                phone: phoneInput.value
            });
        });
        
        // Real-time validation feedback
        const inputs = form.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    }
});

// Validate individual field
function validateField(field) {
    let isValid = true;
    let errorMessage = '';
    
    if (field.type === 'text') {
        if (field.value.trim() === '') {
            isValid = false;
            errorMessage = 'This field is required';
        } else if (field.value.trim().length < 3) {
            isValid = false;
            errorMessage = 'At least 3 characters required';
        }
    }
    
    if (field.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (field.value === '') {
            isValid = false;
            errorMessage = 'Email is required';
        } else if (!emailRegex.test(field.value)) {
            isValid = false;
            errorMessage = 'Invalid email format';
        }
    }
    
    if (field.type === 'password') {
        if (field.value === '') {
            isValid = false;
            errorMessage = 'Password is required';
        } else if (field.value.length < 6) {
            isValid = false;
            errorMessage = 'Password must be at least 6 characters';
        }
    }
    
    if (field.type === 'tel') {
        const phoneRegex = /^[6-9]{1}[0-9]{9}$/;
        if (field.value === '') {
            isValid = false;
            errorMessage = 'Phone number is required';
        } else if (!phoneRegex.test(field.value)) {
            isValid = false;
            errorMessage = 'Invalid phone number format';
        }
    }
    
    // Add visual feedback
    if (isValid) {
        field.style.borderColor = '#4CAF50';
        // Remove error message if exists
        const error = field.parentElement.querySelector('.error-message');
        if (error) error.remove();
    } else {
        field.style.borderColor = '#f44336';
        // Remove existing error message
        const existingError = field.parentElement.querySelector('.error-message');
        if (existingError) existingError.remove();
        
        // Add error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = errorMessage;
        errorDiv.style.cssText = `
            color: #f44336;
            font-size: 12px;
            margin-top: 5px;
        `;
        field.parentElement.appendChild(errorDiv);
    }
    
    return isValid;
}

// Style form inputs for better appearance
const formStyle = document.createElement('style');
formStyle.textContent = `
    form input,
    form select,
    form textarea {
        border: 2px solid #ddd;
        border-radius: 4px;
        transition: border-color 0.3s ease;
    }
    
    form input:focus,
    form select:focus,
    form textarea:focus {
        outline: none;
        border-color: #2196F3;
    }
    
    .error-message {
        display: block;
        margin-top: 5px;
    }
`;
document.head.appendChild(formStyle);
