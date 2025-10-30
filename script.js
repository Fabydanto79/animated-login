const character = document.querySelector('.character');
const passwordInput = document.getElementById('password');
const usernameInput = document.getElementById('username');
const loginBtn = document.getElementById('loginBtn');
const message = document.getElementById('message');

// Password corretta per il test
const CORRECT_PASSWORD = 'demo123';

// Copre gli occhi quando si clicca sulla password
passwordInput.addEventListener('focus', () => {
    character.classList.remove('success', 'error');
    character.classList.add('covering');
});

// Rimuove le mani quando si esce dal campo password
passwordInput.addEventListener('blur', () => {
    character.classList.remove('covering');
});

// Rimuove le animazioni quando si clicca su username
usernameInput.addEventListener('focus', () => {
    character.classList.remove('covering', 'success', 'error');
});

// Gestisce il login
loginBtn.addEventListener('click', (e) => {
    e.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    // Reset classi
    character.classList.remove('covering', 'success', 'error');
    message.classList.remove('show', 'success', 'error');

    if (!username || !password) {
        showMessage('Compila tutti i campi!', 'error');
        character.classList.add('error');
        return;
    }

    // Simula verifica password
    setTimeout(() => {
        if (password === CORRECT_PASSWORD) {
            character.classList.add('success');
            showMessage('Login effettuato con successo! ✓', 'success');

            // Simula redirect dopo 2 secondi
            setTimeout(() => {
                console.log('Redirect alla dashboard...');
                // window.location.href = '/dashboard';
            }, 2000);
        } else {
            character.classList.add('error');
            showMessage('Password errata! Riprova.', 'error');
            passwordInput.value = '';
        }
    }, 300);
});

// Gestisce il tasto Enter
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        loginBtn.click();
    }
});

function showMessage(text, type) {
    message.textContent = text;
    message.classList.add('show', type);

    setTimeout(() => {
        message.classList.remove('show');
    }, 3000);
}