// Componente de Login
class LoginComponent {
    static render() {
        return `
            <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
                <div class="max-w-md w-full space-y-8">
                    <div>
                        <div class="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-primary">
                            <i class="fas fa-users text-white text-xl"></i>
                        </div>
                        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
                            Soft365
                        </h2>
                        <p class="mt-2 text-center text-sm text-gray-600">
                            Sistema de Gestión y Control de Personal
                        </p>
                    </div>
                    
                    <form id="loginForm" class="mt-8 space-y-6">
                        <div class="rounded-md shadow-sm -space-y-px">
                            <div>
                                <label for="username" class="sr-only">Usuario</label>
                                <input id="username" name="username" type="text" required 
                                       class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm" 
                                       placeholder="Usuario">
                            </div>
                            <div>
                                <label for="password" class="sr-only">Contraseña</label>
                                <input id="password" name="password" type="password" required 
                                       class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm" 
                                       placeholder="Contraseña">
                            </div>
                        </div>

                        <div class="flex items-center justify-between">
                            <div class="flex items-center">
                                <input id="remember-me" name="remember-me" type="checkbox" 
                                       class="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded">
                                <label for="remember-me" class="ml-2 block text-sm text-gray-900">
                                    Recordarme
                                </label>
                            </div>

                            <div class="text-sm">
                                <a href="#" class="font-medium text-primary hover:text-blue-500">
                                    ¿Olvidaste tu contraseña?
                                </a>
                            </div>
                        </div>

                        <div>
                            <button type="submit" id="loginBtn" 
                                    class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed">
                                <span class="absolute left-0 inset-y-0 flex items-center pl-3">
                                    <i class="fas fa-sign-in-alt text-primary group-hover:text-blue-400" aria-hidden="true"></i>
                                </span>
                                <span id="loginBtnText">Iniciar Sesión</span>
                            </button>
                        </div>

                        <div id="loginError" class="hidden">
                            <div class="alert alert-error">
                                <i class="fas fa-exclamation-circle mr-2"></i>
                                <span id="loginErrorMessage"></span>
                            </div>
                        </div>
                    </form>

                    <div class="mt-6">
                        <div class="relative">
                            <div class="absolute inset-0 flex items-center">
                                <div class="w-full border-t border-gray-300" />
                            </div>
                            <div class="relative flex justify-center text-sm">
                                <span class="px-2 bg-gray-50 text-gray-500">Demo</span>
                            </div>
                        </div>
                        
                        <div class="mt-4 text-center">
                            <p class="text-sm text-gray-600">
                                Usuario demo: <strong>admin</strong><br>
                                Contraseña: <strong>admin123</strong>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    static attachEventListeners() {
        const form = document.getElementById('loginForm');
        const loginBtn = document.getElementById('loginBtn');
        const loginBtnText = document.getElementById('loginBtnText');
        const errorDiv = document.getElementById('loginError');
        const errorMessage = document.getElementById('loginErrorMessage');

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const rememberMe = document.getElementById('remember-me').checked;

            // Validación básica
            if (!username || !password) {
                this.showError('Por favor, completa todos los campos');
                return;
            }

            // Mostrar loading
            this.setLoading(true);

            try {
                const response = await AuthService.login(username, password);
                
                if (response.success) {
                    // Guardar token
                    Storage.set('auth_token', response.token);
                    
                    if (rememberMe) {
                        Storage.set('remember_me', 'true');
                    }

                    // Disparar evento de login exitoso
                    document.dispatchEvent(new CustomEvent('loginSuccess', {
                        detail: { user: response.user }
                    }));

                    // Mostrar notificación de éxito
                    window.app.showNotification('¡Bienvenido!', 'success');
                } else {
                    this.showError(response.message || 'Error al iniciar sesión');
                }
            } catch (error) {
                console.error('Error en login:', error);
                this.showError('Error de conexión. Intenta nuevamente.');
            } finally {
                this.setLoading(false);
            }
        });

        // Limpiar errores al escribir
        const inputs = form.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.hideError();
            });
        });
    }

    static setLoading(loading) {
        const loginBtn = document.getElementById('loginBtn');
        const loginBtnText = document.getElementById('loginBtnText');
        
        if (loading) {
            loginBtn.disabled = true;
            loginBtnText.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Iniciando sesión...';
        } else {
            loginBtn.disabled = false;
            loginBtnText.innerHTML = 'Iniciar Sesión';
        }
    }

    static showError(message) {
        const errorDiv = document.getElementById('loginError');
        const errorMessage = document.getElementById('loginErrorMessage');
        
        errorMessage.textContent = message;
        errorDiv.classList.remove('hidden');
        
        // Scroll al error
        errorDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    static hideError() {
        const errorDiv = document.getElementById('loginError');
        errorDiv.classList.add('hidden');
    }
}

// Exportar para uso global
window.LoginComponent = LoginComponent;
