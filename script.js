// DOM Elements - all the elements we need from HTML
const passwordInput = document.getElementById("password");
const lengthSlider = document.getElementById("length");
const lengthDisplay = document.getElementById("length-value");
const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");
const generateButton = document.getElementById("generate-btn");
const copyButton = document.getElementById("copy-btn");
const strengthBar = document.querySelector(".strength-bar");
const strengthText = document.querySelector(".strength-container p");

// Character sets
const uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
const numberCharacters = "0123456789";
const symbolCharacters = "!@#$%^&*()-_=+[]{}|;:,.<>?/";

lengthSlider.addEventListener('input', () => {
    lengthDisplay.textContent = lengthSlider.value;
});

generateButton.addEventListener('click', makePassword);

function makePassword() {
    const length = parseInt(lengthSlider.value);
    const includeUppercase = uppercaseCheckbox.checked;
    const includeLowercase = lowercaseCheckbox.checked;
    const includeNumbers = numbersCheckbox.checked;
    const includeSymbols = symbolsCheckbox.checked;

    if (!includeUppercase && !includeLowercase && !includeNumbers && !includeSymbols) {
        alert('Please select at least one character type');
        return;
    }
    
    const newPassword = createRandomPassword(length, includeLowercase, includeNumbers, includeUppercase, includeSymbols);
    passwordInput.value = newPassword;
    updatePasswordStrength(newPassword);
}

// Copy password to clipboard
copyButton.addEventListener('click', () => {
    if (passwordInput.value) {
        // Try modern clipboard API first
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(passwordInput.value).then(() => {
                showCopySuccess();
            }).catch(() => {
                fallbackCopy();
            });
        } else {
            // Fallback for older browsers
            fallbackCopy();
        }
    }
});

function showCopySuccess() {
    // Change icon to checkmark circle (more prominent success indicator)
    copyButton.classList.remove('fa-clipboard');
    copyButton.classList.add('fa-check-circle');
    
    // Reset back to clipboard icon after 1 second
    setTimeout(() => {
        copyButton.classList.remove('fa-check-circle');
        copyButton.classList.add('fa-clipboard');
    }, 1000);
}

function fallbackCopy() {
    passwordInput.select();
    document.execCommand('copy');
    showCopySuccess();
}

// Calculate and update password strength
function updatePasswordStrength(password) {
    if (!password) {
        strengthBar.style.width = '0%';
        if (strengthText) {
            strengthText.innerHTML = 'Password Strength: <span id="strength-label">-</span>';
        }
        return;
    }

    let strength = 0;
    let strengthLabel = '';
    let strengthColor = '';

    // Check password length
    if (password.length >= 8) strength += 1;
    if (password.length >= 12) strength += 1;
    if (password.length >= 16) strength += 1;

    // Check character variety
    if (/[a-z]/.test(password)) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^a-zA-Z0-9]/.test(password)) strength += 1;

    // Determine strength level
    if (strength <= 3) {
        strengthLabel = 'Weak';
        strengthColor = 'var(--weak-color)';
        strengthBar.style.width = '33%';
    } else if (strength <= 5) {
        strengthLabel = 'Medium';
        strengthColor = 'var(--medium-color)';
        strengthBar.style.width = '66%';
    } else {
        strengthLabel = 'Strong';
        strengthColor = 'var(--strong-color)';
        strengthBar.style.width = '100%';
    }

    // Update strength bar color and label
    if (strengthBar) {
        strengthBar.style.backgroundColor = strengthColor;
    }
    
    if (strengthText) {
        strengthText.innerHTML = `Password Strength: <span id="strength-label">${strengthLabel}</span>`;
    }
}
function createRandomPassword(length, includeLowercase, includeNumbers, includeUppercase, includeSymbols) {
    let allCharacters = '';
    
    if (includeUppercase) {
        allCharacters += uppercaseLetters;
    }
    if (includeLowercase) {
        allCharacters += lowercaseLetters;
    }
    if (includeNumbers) {
        allCharacters += numberCharacters;
    }
    if (includeSymbols) {
        allCharacters += symbolCharacters;
    }
    
    let password = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allCharacters.length);
        password += allCharacters[randomIndex];
    }
    
    return password;
}

