// ==========================================
// AUTENTICACIÓN - Simple
// ==========================================

// Inicializar autenticación
function initAuth() {
    var loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.onsubmit = function (e) {
            e.preventDefault();
            handleLogin();
        };
    }

    var logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.onclick = function () {
            handleLogout();
        };
    }
}

// Manejar login
function handleLogin() {
    var username = document.getElementById('username').value;
    var password = document.getElementById('password').value;

    if (login(username, password)) {
        // Ocultar login y mostrar admin
        var loginPage = document.getElementById('loginPage');
        var adminContent = document.getElementById('adminContent');

        if (loginPage) loginPage.style.display = 'none';
        if (adminContent) adminContent.style.display = 'block';

        // Inicializar el panel de admin
        initAdmin();
    } else {
        showLoginError('Usuario o contraseña incorrectos');
    }
}

// Manejar logout
function handleLogout() {
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
        logout();
        window.location.href = 'admin.html';
    }
}

// Mostrar error de login
function showLoginError(message) {
    var errorEl = document.getElementById('loginError');
    if (errorEl) {
        errorEl.textContent = message;
        errorEl.style.display = 'block';

        setTimeout(function () {
            errorEl.style.display = 'none';
        }, 3000);
    }
}

// Verificar autenticación y mostrar página correcta
function checkAuth() {
    var loginPage = document.getElementById('loginPage');
    var adminContent = document.getElementById('adminContent');

    if (isLoggedIn()) {
        if (loginPage) loginPage.style.display = 'none';
        if (adminContent) adminContent.style.display = 'block';
        return true;
    } else {
        if (loginPage) loginPage.style.display = 'flex';
        if (adminContent) adminContent.style.display = 'none';
        return false;
    }
}
