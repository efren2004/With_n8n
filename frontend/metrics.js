// Servicio de Métricas
class MetricsService {
    static async getDashboardData() {
        try {
            // Por ahora retornar datos mock
            return {
                totalTasks: 45,
                totalCommits: 23,
                totalHours: 156.5,
                activeUsers: 12,
                topEmployees: [
                    {
                        id: 1,
                        name: 'Juan Pérez',
                        role: 'Desarrollador',
                        tasks: 8,
                        commits: 5,
                        productivity: 95
                    },
                    {
                        id: 2,
                        name: 'María López',
                        role: 'Diseñadora',
                        tasks: 6,
                        commits: 3,
                        productivity: 87
                    },
                    {
                        id: 3,
                        name: 'Carlos Ruiz',
                        role: 'Analista',
                        tasks: 5,
                        commits: 2,
                        productivity: 78
                    }
                ],
                activeProjects: [
                    {
                        id: 1,
                        name: 'Sistema Soft365',
                        progress: 75,
                        pendingTasks: 12,
                        dueDate: '2024-12-15',
                        status: 'En Progreso'
                    },
                    {
                        id: 2,
                        name: 'App Móvil',
                        progress: 60,
                        pendingTasks: 8,
                        dueDate: '2024-12-20',
                        status: 'En Desarrollo'
                    },
                    {
                        id: 3,
                        name: 'API Backend',
                        progress: 90,
                        pendingTasks: 3,
                        dueDate: '2024-12-10',
                        status: 'Casi Listo'
                    }
                ],
                recentActivity: [
                    {
                        id: 1,
                        user: 'Juan Pérez',
                        action: 'completó la tarea',
                        target: 'Implementar login',
                        timestamp: '2024-01-15T10:30:00Z',
                        type: 'task_completed'
                    },
                    {
                        id: 2,
                        user: 'María López',
                        action: 'hizo commit en',
                        target: 'Sistema Soft365',
                        timestamp: '2024-01-15T10:15:00Z',
                        type: 'commit'
                    },
                    {
                        id: 3,
                        user: 'Carlos Ruiz',
                        action: 'registró 8 horas en',
                        target: 'App Móvil',
                        timestamp: '2024-01-15T09:30:00Z',
                        type: 'hours_logged'
                    }
                ]
            };
        } catch (error) {
            console.error('Error obteniendo datos del dashboard:', error);
            throw error;
        }
    }

    static async getUserMetrics(userId) {
        try {
            // Datos mock para métricas de usuario
            return {
                userId: userId,
                totalTasks: 25,
                completedTasks: 20,
                totalCommits: 15,
                totalHours: 120.5,
                productivity: 85,
                weeklyProgress: [
                    { day: 'Lun', tasks: 3, commits: 2, hours: 8 },
                    { day: 'Mar', tasks: 4, commits: 3, hours: 8.5 },
                    { day: 'Mié', tasks: 2, commits: 1, hours: 7 },
                    { day: 'Jue', tasks: 5, commits: 4, hours: 9 },
                    { day: 'Vie', tasks: 3, commits: 2, hours: 8 },
                    { day: 'Sáb', tasks: 1, commits: 1, hours: 4 },
                    { day: 'Dom', tasks: 0, commits: 0, hours: 0 }
                ]
            };
        } catch (error) {
            console.error('Error obteniendo métricas de usuario:', error);
            throw error;
        }
    }

    static async getProjectMetrics(projectId) {
        try {
            // Datos mock para métricas de proyecto
            return {
                projectId: projectId,
                name: 'Sistema Soft365',
                totalTasks: 50,
                completedTasks: 38,
                progress: 76,
                estimatedHours: 200,
                actualHours: 180,
                teamMembers: 5,
                dueDate: '2024-12-15',
                status: 'En Progreso'
            };
        } catch (error) {
            console.error('Error obteniendo métricas de proyecto:', error);
            throw error;
        }
    }

    static async getTeamMetrics() {
        try {
            // Datos mock para métricas del equipo
            return {
                totalMembers: 12,
                activeMembers: 10,
                averageProductivity: 82,
                totalTasks: 150,
                completedTasks: 120,
                totalCommits: 89,
                totalHours: 480.5,
                topPerformers: [
                    { name: 'Juan Pérez', productivity: 95, tasks: 15 },
                    { name: 'María López', productivity: 87, tasks: 12 },
                    { name: 'Carlos Ruiz', productivity: 78, tasks: 10 }
                ]
            };
        } catch (error) {
            console.error('Error obteniendo métricas del equipo:', error);
            throw error;
        }
    }

    static formatHours(hours) {
        const wholeHours = Math.floor(hours);
        const minutes = Math.round((hours - wholeHours) * 60);
        return `${wholeHours}h ${minutes}m`;
    }

    static formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    static formatDateTime(dateString) {
        const date = new Date(dateString);
        return date.toLocaleString('es-ES', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    static getRelativeTime(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffInMinutes = Math.floor((now - date) / (1000 * 60));

        if (diffInMinutes < 1) return 'Hace un momento';
        if (diffInMinutes < 60) return `Hace ${diffInMinutes} minutos`;
        
        const diffInHours = Math.floor(diffInMinutes / 60);
        if (diffInHours < 24) return `Hace ${diffInHours} horas`;
        
        const diffInDays = Math.floor(diffInHours / 24);
        if (diffInDays < 7) return `Hace ${diffInDays} días`;
        
        return this.formatDate(dateString);
    }
}

// Exportar para uso global
window.MetricsService = MetricsService;
