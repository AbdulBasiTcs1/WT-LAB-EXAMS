/* 
   Name: Abdul Basit 
   Reg Number: SP24-BCS-033 
   Description: External JavaScript for Question 2 Form Validation
*/

document.addEventListener('DOMContentLoaded', () => {
    const validationForm = document.getElementById('validationForm');
    
    if (validationForm) {
        validationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;

            // Error elements
            const nameError = document.getElementById('nameError');
            const emailError = document.getElementById('emailError');
            const passwordError = document.getElementById('passwordError');
            const successBanner = document.getElementById('successBanner');

            // Regex Patterns
            // Email: basic char@domain.tld
            const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            
            // Password: Min 8 chars AND at least one number
            const passwordRegex = /^(?=.*[0-9]).{8,}$/;

            let isValid = true;

            // Reset styles
            [nameError, emailError, passwordError].forEach(el => el.style.display = 'none');
            successBanner.style.display = 'none';

            // Validate Name
            if (name === "") {
                nameError.style.display = 'block';
                isValid = false;
            }

            // Validate Email
            if (!emailRegex.test(email)) {
                emailError.style.display = 'block';
                isValid = false;
            }

            // Validate Password
            if (!passwordRegex.test(password)) {
                passwordError.style.display = 'block';
                isValid = false;
            }

            // Success handling
            if (isValid) {
                successBanner.style.display = 'block';
                successBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
                console.log("Validation Successful:", { name, email });
            }
        });
    }
});
