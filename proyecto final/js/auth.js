console.log("✅ auth.js cargado correctamente");

// 1. Función para cambiar entre pestañas
function showTab(tab) {
    console.log("Cambiando a pestaña:", tab);
    const tabs = document.querySelectorAll('.auth-tab');
    const forms = document.querySelectorAll('.auth-form');
    const errors = document.querySelectorAll('.auth-error');

    tabs.forEach(t => t.classList.remove('active'));
    forms.forEach(f => f.classList.remove('active'));
    errors.forEach(e => e.textContent = '');

    if (tab === 'login') {
        tabs[0].classList.add('active');
        document.getElementById('login-form').classList.add('active');
    } else {
        tabs[1].classList.add('active');
        document.getElementById('register-form').classList.add('active');
    }
}

// 2. Lógica de REGISTRO
const registerForm = document.getElementById('register-form');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Bloquea recarga de página
        console.log("🔄 Intentando registrar usuario...");
        
        const name = document.getElementById('register-name').value.trim();
        const email = document.getElementById('register-email').value.trim().toLowerCase();
        const phone = document.getElementById('register-phone').value.trim();
        const password = document.getElementById('register-password').value;
        const confirm = document.getElementById('register-confirm').value;
        const errorDiv = document.getElementById('register-error');

        errorDiv.textContent = ''; // Limpiar errores previos

        // Validaciones
        if (password !== confirm) {
            errorDiv.textContent = '❌ Las contraseñas no coinciden';
            console.log("❌ Error: Contraseñas no coinciden");
            return;
        }

        if (password.length < 6) {
            errorDiv.textContent = '❌ La contraseña debe tener al menos 6 caracteres';
            console.log("❌ Error: Contraseña muy corta");
            return;
        }

        let users = JSON.parse(localStorage.getItem('motoUsers')) || [];
        
        if (users.find(u => u.email === email)) {
            errorDiv.textContent = '❌ Este correo ya está registrado';
            console.log("❌ Error: Correo ya existe");
            return;
        }

        // Crear y guardar usuario (usamos btoa para codificar la contraseña de forma simple)
        const newUser = {
            id: Date.now(),
            name: name,
            email: email,
            phone: phone,
            password: btoa(password), 
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem('motoUsers', JSON.stringify(users));
        
        // Guardar sesión actual
        const currentUser = {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            phone: newUser.phone
        };
        localStorage.setItem('motoCurrentUser', JSON.stringify(currentUser));

        console.log("✅ Registro exitoso. Redirigiendo...");
        alert('¡Registro exitoso! Bienvenido, ' + name);
        window.location.href = '../index.html';
    });
}

// 3. Lógica de LOGIN
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log("🔄 Intentando iniciar sesión...");

        const email = document.getElementById('login-email').value.trim().toLowerCase();
        const password = document.getElementById('login-password').value;
        const errorDiv = document.getElementById('login-error');

        errorDiv.textContent = '';

        let users = JSON.parse(localStorage.getItem('motoUsers')) || [];
        const user = users.find(u => u.email === email);

        if (!user) {
            errorDiv.textContent = '❌ Usuario no encontrado. ¿Ya te registraste?';
            console.log("❌ Error: Usuario no encontrado");
            return;
        }

        if (user.password !== btoa(password)) {
            errorDiv.textContent = '❌ Contraseña incorrecta';
            console.log("❌ Error: Contraseña incorrecta");
            return;
        }

        const currentUser = {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone
        };
        localStorage.setItem('motoCurrentUser', JSON.stringify(currentUser));

        console.log("✅ Login exitoso. Redirigiendo...");
        alert('¡Bienvenido de nuevo, ' + user.name + '!');
        window.location.href = '../index.html';
    });
}

// 4. Función de Logout (se llama desde index.html)
function logoutUser() {
    console.log("🚪 Cerrando sesión...");
    localStorage.removeItem('motoCurrentUser');
    window.location.reload();
}