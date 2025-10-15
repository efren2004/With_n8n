// Componente de Sidebar
class SidebarComponent {
    static render() {
        return `
            <div class="sidebar" id="sidebar">
                <div class="flex items-center justify-center h-16 bg-primary text-white">
                    <i class="fas fa-users text-2xl mr-2"></i>
                    <span class="text-xl font-bold">Soft365</span>
                </div>
                
                <nav class="mt-8">
                    <div class="px-4 space-y-2">
                        <a href="#dashboard" class="sidebar-item active" data-page="dashboard">
                            <i class="fas fa-tachometer-alt w-5 h-5 mr-3"></i>
                            <span>Dashboard</span>
                        </a>
                        
                        <a href="#usuarios" class="sidebar-item" data-page="usuarios">
                            <i class="fas fa-users w-5 h-5 mr-3"></i>
                            <span>Usuarios</span>
                        </a>
                        
                        <a href="#proyectos" class="sidebar-item" data-page="proyectos">
                            <i class="fas fa-project-diagram w-5 h-5 mr-3"></i>
                            <span>Proyectos</span>
                        </a>
                        
                        <a href="#reportes" class="sidebar-item" data-page="reportes">
                            <i class="fas fa-chart-bar w-5 h-5 mr-3"></i>
                            <span>Reportes</span>
                        </a>
                        
                        <a href="#asistencia" class="sidebar-item" data-page="asistencia">
                            <i class="fas fa-clock w-5 h-5 mr-3"></i>
                            <span>Asistencia</span>
                        </a>
                        
                        <a href="#productividad" class="sidebar-item" data-page="productividad">
                            <i class="fas fa-chart-line w-5 h-5 mr-3"></i>
                            <span>Productividad</span>
                        </a>
                    </div>
                    
                    <div class="absolute bottom-0 w-full p-4 border-t border-gray-200">
                        <div class="flex items-center mb-4">
                            <div class="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                                <i class="fas fa-cog text-white text-sm"></i>
                            </div>
                            <div class="ml-3">
                                <p class="text-sm font-medium text-gray-700">Configuración</p>
                                <p class="text-xs text-gray-500">Sistema</p>
                            </div>
                        </div>
                        
                        <button id="logoutBtn" class="w-full flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors">
                            <i class="fas fa-sign-out-alt w-4 h-4 mr-2"></i>
                            <span>Cerrar Sesión</span>
                        </button>
                    </div>
                </nav>
            </div>
        `;
    }

    static attachEventListeners() {
        // Event listeners para navegación
        const sidebarItems = document.querySelectorAll('.sidebar-item');
        sidebarItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Remover clase active de todos los items
                sidebarItems.forEach(i => i.classList.remove('active'));
                
                // Agregar clase active al item clickeado
                item.classList.add('active');
                
                // Cambiar la URL hash
                const page = item.dataset.page;
                window.location.hash = page;
            });
        });

        // Event listener para logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                document.dispatchEvent(new CustomEvent('logout'));
            });
        }

        // Event listener para toggle sidebar en móvil
        const toggleBtn = document.getElementById('sidebarToggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                this.toggleSidebar();
            });
        }

        // Cerrar sidebar al hacer click fuera en móvil
        document.addEventListener('click', (e) => {
            const sidebar = document.getElementById('sidebar');
            const toggleBtn = document.getElementById('sidebarToggle');
            
            if (window.innerWidth <= 768 && 
                !sidebar.contains(e.target) && 
                !toggleBtn?.contains(e.target)) {
                this.closeSidebar();
            }
        });
    }

    static toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.toggle('collapsed');
    }

    static closeSidebar() {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.add('collapsed');
    }

    static openSidebar() {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.remove('collapsed');
    }

    static setActivePage(page) {
        const sidebarItems = document.querySelectorAll('.sidebar-item');
        sidebarItems.forEach(item => {
            item.classList.remove('active');
            if (item.dataset.page === page) {
                item.classList.add('active');
            }
        });
    }
}

// Exportar para uso global
window.SidebarComponent = SidebarComponent;
