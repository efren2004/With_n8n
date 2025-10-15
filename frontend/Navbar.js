// Componente de Navbar
class NavbarComponent {
    static render(user) {
        return `
            <div class="navbar">
                <div class="flex items-center justify-between">
                    <div class="flex items-center">
                        <button id="sidebarToggle" class="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary">
                            <i class="fas fa-bars text-xl"></i>
                        </button>
                        
                        <div class="ml-4">
                            <h1 class="text-2xl font-semibold text-gray-900" id="pageTitle">Dashboard</h1>
                            <p class="text-sm text-gray-500" id="pageSubtitle">Resumen de productividad</p>
                        </div>
                    </div>
                    
                    <div class="flex items-center space-x-4">
                        <!-- Notificaciones -->
                        <div class="relative">
                            <button id="notificationsBtn" class="p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-primary">
                                <i class="fas fa-bell text-xl"></i>
                                <span class="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400 ring-2 ring-white"></span>
                            </button>
                            
                            <!-- Dropdown de notificaciones -->
                            <div id="notificationsDropdown" class="hidden absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-50">
                                <div class="py-1">
                                    <div class="px-4 py-2 border-b border-gray-200">
                                        <h3 class="text-sm font-medium text-gray-900">Notificaciones</h3>
                                    </div>
                                    <div class="max-h-64 overflow-y-auto">
                                        <div class="px-4 py-3 hover:bg-gray-50">
                                            <div class="flex items-start">
                                                <div class="flex-shrink-0">
                                                    <i class="fas fa-check-circle text-green-500"></i>
                                                </div>
                                                <div class="ml-3">
                                                    <p class="text-sm text-gray-900">Tarea completada</p>
                                                    <p class="text-xs text-gray-500">Juan completó "Implementar login"</p>
                                                    <p class="text-xs text-gray-400">Hace 5 minutos</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="px-4 py-3 hover:bg-gray-50">
                                            <div class="flex items-start">
                                                <div class="flex-shrink-0">
                                                    <i class="fas fa-exclamation-triangle text-yellow-500"></i>
                                                </div>
                                                <div class="ml-3">
                                                    <p class="text-sm text-gray-900">Proyecto atrasado</p>
                                                    <p class="text-xs text-gray-500">Sistema Soft365 está 2 días atrasado</p>
                                                    <p class="text-xs text-gray-400">Hace 1 hora</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="px-4 py-2 border-t border-gray-200">
                                        <a href="#" class="text-sm text-primary hover:text-blue-600">Ver todas las notificaciones</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Perfil de usuario -->
                        <div class="relative">
                            <button id="profileBtn" class="flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-primary">
                                <div class="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                                    <i class="fas fa-user text-white text-sm"></i>
                                </div>
                                <div class="ml-2 hidden md:block">
                                    <p class="text-sm font-medium text-gray-900">${user?.first_name || 'Usuario'} ${user?.last_name || ''}</p>
                                    <p class="text-xs text-gray-500">${user?.cargo || 'Empleado'}</p>
                                </div>
                                <i class="fas fa-chevron-down ml-2 text-gray-400"></i>
                            </button>
                            
                            <!-- Dropdown de perfil -->
                            <div id="profileDropdown" class="hidden absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-50">
                                <div class="py-1">
                                    <div class="px-4 py-2 border-b border-gray-200">
                                        <p class="text-sm font-medium text-gray-900">${user?.first_name || 'Usuario'} ${user?.last_name || ''}</p>
                                        <p class="text-xs text-gray-500">${user?.email || 'usuario@soft365.com'}</p>
                                    </div>
                                    <a href="#profile" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                                        <i class="fas fa-user mr-2"></i>Mi Perfil
                                    </a>
                                    <a href="#settings" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                                        <i class="fas fa-cog mr-2"></i>Configuración
                                    </a>
                                    <div class="border-t border-gray-200"></div>
                                    <button id="logoutBtnNav" class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                                        <i class="fas fa-sign-out-alt mr-2"></i>Cerrar Sesión
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    static attachEventListeners() {
        // Event listener para toggle sidebar en móvil
        const sidebarToggle = document.getElementById('sidebarToggle');
        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', () => {
                SidebarComponent.toggleSidebar();
            });
        }

        // Event listeners para dropdowns
        const notificationsBtn = document.getElementById('notificationsBtn');
        const notificationsDropdown = document.getElementById('notificationsDropdown');
        
        if (notificationsBtn && notificationsDropdown) {
            notificationsBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                notificationsDropdown.classList.toggle('hidden');
            });
        }

        const profileBtn = document.getElementById('profileBtn');
        const profileDropdown = document.getElementById('profileDropdown');
        
        if (profileBtn && profileDropdown) {
            profileBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                profileDropdown.classList.toggle('hidden');
            });
        }

        // Event listener para logout desde navbar
        const logoutBtnNav = document.getElementById('logoutBtnNav');
        if (logoutBtnNav) {
            logoutBtnNav.addEventListener('click', () => {
                document.dispatchEvent(new CustomEvent('logout'));
            });
        }

        // Cerrar dropdowns al hacer click fuera
        document.addEventListener('click', (e) => {
            if (notificationsDropdown && !notificationsBtn.contains(e.target) && !notificationsDropdown.contains(e.target)) {
                notificationsDropdown.classList.add('hidden');
            }
            
            if (profileDropdown && !profileBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
                profileDropdown.classList.add('hidden');
            }
        });

        // Event listener para cambio de página
        window.addEventListener('hashchange', () => {
            this.updatePageTitle();
        });
    }

    static updatePageTitle() {
        const hash = window.location.hash.substring(1);
        const pageTitle = document.getElementById('pageTitle');
        const pageSubtitle = document.getElementById('pageSubtitle');
        
        if (!pageTitle || !pageSubtitle) return;

        const titles = {
            'dashboard': {
                title: 'Dashboard',
                subtitle: 'Resumen de productividad'
            },
            'usuarios': {
                title: 'Usuarios',
                subtitle: 'Gestión de empleados'
            },
            'proyectos': {
                title: 'Proyectos',
                subtitle: 'Gestión de proyectos y tareas'
            },
            'reportes': {
                title: 'Reportes',
                subtitle: 'Análisis y métricas'
            },
            'asistencia': {
                title: 'Asistencia',
                subtitle: 'Control de asistencia'
            },
            'productividad': {
                title: 'Productividad',
                subtitle: 'Métricas de rendimiento'
            }
        };

        const pageInfo = titles[hash] || titles['dashboard'];
        pageTitle.textContent = pageInfo.title;
        pageSubtitle.textContent = pageInfo.subtitle;
    }
}

// Exportar para uso global
window.NavbarComponent = NavbarComponent;
