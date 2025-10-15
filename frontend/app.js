// Aplicación principal de Soft365
class Soft365App {
    constructor() {
        this.currentUser = null;
        this.currentPage = 'login';
        this.init();
    }

    async init() {
        // Verificar si hay un usuario autenticado
        const token = Storage.get('auth_token');
        if (token) {
            try {
                // Verificar si el token es válido
                const user = await AuthService.getCurrentUser();
                if (user) {
                    this.currentUser = user;
                    this.currentPage = 'dashboard';
                }
            } catch (error) {
                console.error('Error verificando autenticación:', error);
                Storage.remove('auth_token');
            }
        }

        // Renderizar la aplicación
        this.render();
        
        // Configurar event listeners
        this.setupEventListeners();
    }

    render() {
        const app = document.getElementById('app');
        
        if (this.currentPage === 'login') {
            app.innerHTML = LoginComponent.render();
            LoginComponent.attachEventListeners();
        } else {
            app.innerHTML = `
                <div class="flex h-screen bg-gray-50">
                    ${SidebarComponent.render()}
                    <div class="flex-1 flex flex-col overflow-hidden">
                        ${NavbarComponent.render(this.currentUser)}
                        <main class="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50">
                            <div id="main-content" class="container mx-auto px-6 py-8">
                                ${DashboardComponent.render()}
                            </div>
                        </main>
                    </div>
                </div>
            `;
            
            // Adjuntar event listeners
            SidebarComponent.attachEventListeners();
            NavbarComponent.attachEventListeners();
            DashboardComponent.attachEventListeners();
        }
    }

    setupEventListeners() {
        // Event listener para cambios de ruta
        window.addEventListener('hashchange', () => {
            this.handleRouteChange();
        });

        // Event listener para logout
        document.addEventListener('logout', () => {
            this.logout();
        });

        // Event listener para login exitoso
        document.addEventListener('loginSuccess', (event) => {
            this.currentUser = event.detail.user;
            this.currentPage = 'dashboard';
            this.render();
        });
    }

    handleRouteChange() {
        const hash = window.location.hash.substring(1);
        const mainContent = document.getElementById('main-content');
        
        if (!mainContent) return;

        switch (hash) {
            case 'dashboard':
                mainContent.innerHTML = DashboardComponent.render();
                DashboardComponent.attachEventListeners();
                break;
            case 'usuarios':
                mainContent.innerHTML = UsuariosComponent.render();
                UsuariosComponent.attachEventListeners();
                break;
            case 'proyectos':
                mainContent.innerHTML = ProyectosComponent.render();
                ProyectosComponent.attachEventListeners();
                break;
            case 'reportes':
                mainContent.innerHTML = ReportesComponent.render();
                ReportesComponent.attachEventListeners();
                break;
            default:
                mainContent.innerHTML = DashboardComponent.render();
                DashboardComponent.attachEventListeners();
        }
    }

    async logout() {
        try {
            await AuthService.logout();
            this.currentUser = null;
            this.currentPage = 'login';
            Storage.remove('auth_token');
            this.render();
        } catch (error) {
            console.error('Error durante logout:', error);
        }
    }

    // Método para mostrar notificaciones
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 p-4 rounded-md shadow-lg ${this.getNotificationClass(type)}`;
        notification.innerHTML = `
            <div class="flex items-center">
                <i class="fas ${this.getNotificationIcon(type)} mr-2"></i>
                <span>${message}</span>
                <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-white hover:text-gray-200">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Auto-remove después de 5 segundos
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }

    getNotificationClass(type) {
        switch (type) {
            case 'success': return 'bg-green-500 text-white';
            case 'error': return 'bg-red-500 text-white';
            case 'warning': return 'bg-yellow-500 text-white';
            default: return 'bg-blue-500 text-white';
        }
    }

    getNotificationIcon(type) {
        switch (type) {
            case 'success': return 'fa-check-circle';
            case 'error': return 'fa-exclamation-circle';
            case 'warning': return 'fa-exclamation-triangle';
            default: return 'fa-info-circle';
        }
    }

    // Método para mostrar loading
    showLoading(container) {
        const loadingHtml = `
            <div class="loading">
                <div class="spinner"></div>
                <span class="ml-2 text-gray-600">Cargando...</span>
            </div>
        `;
        
        if (typeof container === 'string') {
            document.getElementById(container).innerHTML = loadingHtml;
        } else {
            container.innerHTML = loadingHtml;
        }
    }

    // Método para ocultar loading
    hideLoading(container) {
        if (typeof container === 'string') {
            const element = document.getElementById(container);
            if (element) {
                element.innerHTML = '';
            }
        } else {
            container.innerHTML = '';
        }
    }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.app = new Soft365App();
});

// Exportar para uso global
window.Soft365App = Soft365App;
