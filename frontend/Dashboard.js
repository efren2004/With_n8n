// Componente de Dashboard
class DashboardComponent {
    static render() {
        return `
            <div class="fade-in">
                <!-- Header del Dashboard -->
                <div class="mb-8">
                    <h1 class="text-3xl font-bold text-gray-900">Dashboard</h1>
                    <p class="mt-2 text-gray-600">Resumen de productividad y métricas del equipo</p>
                </div>

                <!-- Métricas principales -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div class="metric-card primary">
                        <div class="flex items-center">
                            <div class="flex-shrink-0">
                                <i class="fas fa-tasks text-primary text-2xl"></i>
                            </div>
                            <div class="ml-4">
                                <div class="metric-value" id="totalTasks">45</div>
                                <div class="metric-label">Tareas Completadas</div>
                                <div class="metric-change positive">
                                    <i class="fas fa-arrow-up mr-1"></i>12% vs semana anterior
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="metric-card secondary">
                        <div class="flex items-center">
                            <div class="flex-shrink-0">
                                <i class="fas fa-code-branch text-secondary text-2xl"></i>
                            </div>
                            <div class="ml-4">
                                <div class="metric-value" id="totalCommits">23</div>
                                <div class="metric-label">Commits Realizados</div>
                                <div class="metric-change positive">
                                    <i class="fas fa-arrow-up mr-1"></i>8% vs semana anterior
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="metric-card warning">
                        <div class="flex items-center">
                            <div class="flex-shrink-0">
                                <i class="fas fa-clock text-warning text-2xl"></i>
                            </div>
                            <div class="ml-4">
                                <div class="metric-value" id="totalHours">156.5</div>
                                <div class="metric-label">Horas Trabajadas</div>
                                <div class="metric-change positive">
                                    <i class="fas fa-arrow-up mr-1"></i>5% vs semana anterior
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="metric-card danger">
                        <div class="flex items-center">
                            <div class="flex-shrink-0">
                                <i class="fas fa-users text-danger text-2xl"></i>
                            </div>
                            <div class="ml-4">
                                <div class="metric-value" id="activeUsers">12</div>
                                <div class="metric-label">Empleados Activos</div>
                                <div class="metric-change">
                                    <i class="fas fa-minus mr-1"></i>Sin cambios
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Gráficos y tablas -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    <!-- Gráfico de productividad -->
                    <div class="chart-container">
                        <h3 class="chart-title">Productividad del Equipo</h3>
                        <canvas id="productivityChart" width="400" height="200"></canvas>
                    </div>

                    <!-- Gráfico de proyectos -->
                    <div class="chart-container">
                        <h3 class="chart-title">Estado de Proyectos</h3>
                        <canvas id="projectsChart" width="400" height="200"></canvas>
                    </div>
                </div>

                <!-- Tablas de información -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <!-- Top empleados -->
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">Top Empleados</h3>
                            <p class="card-subtitle">Mayor productividad esta semana</p>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="table">
                                <thead>
                                    <tr>
                                        <th>Empleado</th>
                                        <th>Tareas</th>
                                        <th>Commits</th>
                                        <th>Productividad</th>
                                    </tr>
                                </thead>
                                <tbody id="topEmployeesTable">
                                    <tr>
                                        <td>
                                            <div class="flex items-center">
                                                <div class="w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-3">
                                                    <i class="fas fa-user text-white text-sm"></i>
                                                </div>
                                                <div>
                                                    <div class="text-sm font-medium text-gray-900">Juan Pérez</div>
                                                    <div class="text-sm text-gray-500">Desarrollador</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>8</td>
                                        <td>5</td>
                                        <td>
                                            <div class="flex items-center">
                                                <div class="w-16 bg-gray-200 rounded-full h-2 mr-2">
                                                    <div class="bg-primary h-2 rounded-full" style="width: 95%"></div>
                                                </div>
                                                <span class="text-sm text-gray-600">95%</span>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div class="flex items-center">
                                                <div class="w-8 h-8 bg-secondary rounded-full flex items-center justify-center mr-3">
                                                    <i class="fas fa-user text-white text-sm"></i>
                                                </div>
                                                <div>
                                                    <div class="text-sm font-medium text-gray-900">María López</div>
                                                    <div class="text-sm text-gray-500">Diseñadora</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>6</td>
                                        <td>3</td>
                                        <td>
                                            <div class="flex items-center">
                                                <div class="w-16 bg-gray-200 rounded-full h-2 mr-2">
                                                    <div class="bg-secondary h-2 rounded-full" style="width: 87%"></div>
                                                </div>
                                                <span class="text-sm text-gray-600">87%</span>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div class="flex items-center">
                                                <div class="w-8 h-8 bg-warning rounded-full flex items-center justify-center mr-3">
                                                    <i class="fas fa-user text-white text-sm"></i>
                                                </div>
                                                <div>
                                                    <div class="text-sm font-medium text-gray-900">Carlos Ruiz</div>
                                                    <div class="text-sm text-gray-500">Analista</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>5</td>
                                        <td>2</td>
                                        <td>
                                            <div class="flex items-center">
                                                <div class="w-16 bg-gray-200 rounded-full h-2 mr-2">
                                                    <div class="bg-warning h-2 rounded-full" style="width: 78%"></div>
                                                </div>
                                                <span class="text-sm text-gray-600">78%</span>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Proyectos activos -->
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">Proyectos Activos</h3>
                            <p class="card-subtitle">Estado actual de los proyectos</p>
                        </div>
                        <div class="space-y-4" id="activeProjectsList">
                            <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                <div class="flex-1">
                                    <h4 class="text-sm font-medium text-gray-900">Sistema Soft365</h4>
                                    <p class="text-sm text-gray-500">12 tareas pendientes</p>
                                    <div class="mt-2">
                                        <div class="flex items-center">
                                            <div class="w-24 bg-gray-200 rounded-full h-2 mr-2">
                                                <div class="bg-primary h-2 rounded-full" style="width: 75%"></div>
                                            </div>
                                            <span class="text-sm text-gray-600">75%</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="text-right">
                                    <div class="badge badge-info">En Progreso</div>
                                    <p class="text-xs text-gray-500 mt-1">Entrega: 15 Dic</p>
                                </div>
                            </div>

                            <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                <div class="flex-1">
                                    <h4 class="text-sm font-medium text-gray-900">App Móvil</h4>
                                    <p class="text-sm text-gray-500">8 tareas pendientes</p>
                                    <div class="mt-2">
                                        <div class="flex items-center">
                                            <div class="w-24 bg-gray-200 rounded-full h-2 mr-2">
                                                <div class="bg-secondary h-2 rounded-full" style="width: 60%"></div>
                                            </div>
                                            <span class="text-sm text-gray-600">60%</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="text-right">
                                    <div class="badge badge-warning">En Desarrollo</div>
                                    <p class="text-xs text-gray-500 mt-1">Entrega: 20 Dic</p>
                                </div>
                            </div>

                            <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                <div class="flex-1">
                                    <h4 class="text-sm font-medium text-gray-900">API Backend</h4>
                                    <p class="text-sm text-gray-500">3 tareas pendientes</p>
                                    <div class="mt-2">
                                        <div class="flex items-center">
                                            <div class="w-24 bg-gray-200 rounded-full h-2 mr-2">
                                                <div class="bg-secondary h-2 rounded-full" style="width: 90%"></div>
                                            </div>
                                            <span class="text-sm text-gray-600">90%</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="text-right">
                                    <div class="badge badge-success">Casi Listo</div>
                                    <p class="text-xs text-gray-500 mt-1">Entrega: 10 Dic</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Actividad reciente -->
                <div class="mt-8">
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">Actividad Reciente</h3>
                            <p class="card-subtitle">Últimas acciones del equipo</p>
                        </div>
                        <div class="space-y-4" id="recentActivityList">
                            <div class="flex items-start space-x-3">
                                <div class="flex-shrink-0">
                                    <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                        <i class="fas fa-check text-green-600 text-sm"></i>
                                    </div>
                                </div>
                                <div class="flex-1">
                                    <p class="text-sm text-gray-900">
                                        <span class="font-medium">Juan Pérez</span> completó la tarea 
                                        <span class="font-medium">"Implementar login"</span>
                                    </p>
                                    <p class="text-xs text-gray-500">Hace 5 minutos</p>
                                </div>
                            </div>

                            <div class="flex items-start space-x-3">
                                <div class="flex-shrink-0">
                                    <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                        <i class="fas fa-code-branch text-blue-600 text-sm"></i>
                                    </div>
                                </div>
                                <div class="flex-1">
                                    <p class="text-sm text-gray-900">
                                        <span class="font-medium">María López</span> hizo commit en 
                                        <span class="font-medium">"Sistema Soft365"</span>
                                    </p>
                                    <p class="text-xs text-gray-500">Hace 15 minutos</p>
                                </div>
                            </div>

                            <div class="flex items-start space-x-3">
                                <div class="flex-shrink-0">
                                    <div class="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                                        <i class="fas fa-clock text-yellow-600 text-sm"></i>
                                    </div>
                                </div>
                                <div class="flex-1">
                                    <p class="text-sm text-gray-900">
                                        <span class="font-medium">Carlos Ruiz</span> registró 8 horas en 
                                        <span class="font-medium">"App Móvil"</span>
                                    </p>
                                    <p class="text-xs text-gray-500">Hace 1 hora</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    static attachEventListeners() {
        // Inicializar gráficos
        this.initializeCharts();
        
        // Cargar datos del dashboard
        this.loadDashboardData();
        
        // Configurar actualización automática
        this.setupAutoRefresh();
    }

    static initializeCharts() {
        // Gráfico de productividad
        const productivityCtx = document.getElementById('productivityChart');
        if (productivityCtx) {
            new Chart(productivityCtx, {
                type: 'line',
                data: {
                    labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
                    datasets: [{
                        label: 'Tareas Completadas',
                        data: [12, 19, 8, 15, 22, 18, 25],
                        borderColor: '#2196F3',
                        backgroundColor: 'rgba(33, 150, 243, 0.1)',
                        tension: 0.4
                    }, {
                        label: 'Commits',
                        data: [8, 12, 6, 10, 15, 12, 18],
                        borderColor: '#4CAF50',
                        backgroundColor: 'rgba(76, 175, 80, 0.1)',
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'top',
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }

        // Gráfico de proyectos
        const projectsCtx = document.getElementById('projectsChart');
        if (projectsCtx) {
            new Chart(projectsCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Completados', 'En Progreso', 'Pendientes'],
                    datasets: [{
                        data: [3, 5, 2],
                        backgroundColor: [
                            '#4CAF50',
                            '#2196F3',
                            '#FF9800'
                        ],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                        }
                    }
                }
            });
        }
    }

    static async loadDashboardData() {
        try {
            // Simular carga de datos
            const mockData = {
                totalTasks: 45,
                totalCommits: 23,
                totalHours: 156.5,
                activeUsers: 12
            };

            // Actualizar métricas
            document.getElementById('totalTasks').textContent = mockData.totalTasks;
            document.getElementById('totalCommits').textContent = mockData.totalCommits;
            document.getElementById('totalHours').textContent = mockData.totalHours;
            document.getElementById('activeUsers').textContent = mockData.activeUsers;

        } catch (error) {
            console.error('Error cargando datos del dashboard:', error);
            window.app.showNotification('Error cargando datos del dashboard', 'error');
        }
    }

    static setupAutoRefresh() {
        // Actualizar datos cada 30 segundos
        setInterval(() => {
            this.loadDashboardData();
        }, 30000);
    }
}

// Exportar para uso global
window.DashboardComponent = DashboardComponent;
