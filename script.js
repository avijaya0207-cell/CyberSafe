function checkPassword() {
const password = document.getElementById("passwordInput").value;
const result = document.getElementById("passwordResult");

if (password.length === 0) {
    result.textContent = "Please enter a sample password.";
    result.style.color = "orange";
    return;
}

let score = 0;

if (password.length >= 8) score++;
if (/[A-Z]/.test(password)) score++;
if (/[a-z]/.test(password)) score++;
if (/[0-9]/.test(password)) score++;
if (/[^A-Za-z0-9]/.test(password)) score++;

if (score <= 2) {
    result.textContent = "Weak Password ⚠️";
    result.style.color = "#ff5252";
} else if (score <= 4) {
    result.textContent = "Medium Password ⚡";
    result.style.color = "orange";
} else {
    result.textContent = "Strong Password ✅";
    result.style.color = "#00ff99";
}

}

function answer(isCorrect) {
const result = document.getElementById("quizResult");

if (isCorrect) {
    result.textContent = "Correct! Never share your OTP. ✅";
    result.style.color = "#00ff99";
} else {
    result.textContent = "Incorrect! Never share your OTP. ❌";
    result.style.color = "#ff5252";
}

}
