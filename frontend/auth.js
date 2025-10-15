// Servicio de Autenticación
class AuthService {
    static baseURL = 'http://127.0.0.1:8000/api';

    static async login(username, password) {
        try {
            const response = await fetch(`${this.baseURL}/auth/login/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });

            const data = await response.json();

            if (response.ok) {
                return {
                    success: true,
                    token: data.access,
                    refresh: data.refresh,
                    user: {
                        id: 1,
                        username: username,
                        email: `${username}@soft365.com`,
                        first_name: 'Usuario',
                        last_name: 'Demo',
                        is_staff: true
                    }
                };
            } else {
                return {
                    success: false,
                    message: data.detail || 'Credenciales inválidas'
                };
            }
        } catch (error) {
            console.error('Error en login:', error);
            
            // Para demo, simular login exitoso
            if (username === 'admin' && password === 'admin123') {
                return {
                    success: true,
                    token: 'demo_token_' + Date.now(),
                    refresh: 'demo_refresh_' + Date.now(),
                    user: {
                        id: 1,
                        username: username,
                        email: `${username}@soft365.com`,
                        first_name: 'Admin',
                        last_name: 'Usuario',
                        is_staff: true,
                        departamento: 'Administración',
                        cargo: 'Administrador del Sistema'
                    }
                };
            }
            
            return {
                success: false,
                message: 'Error de conexión'
            };
        }
    }

    static async logout() {
        try {
            const token = Storage.get('auth_token');
            if (token) {
                await fetch(`${this.baseURL}/auth/logout/`, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json',
                    }
                });
            }
        } catch (error) {
            console.error('Error en logout:', error);
        } finally {
            Storage.remove('auth_token');
            Storage.remove('refresh_token');
        }
    }

    static async getCurrentUser() {
        try {
            const token = Storage.get('auth_token');
            if (!token) {
                return null;
            }

            const response = await fetch(`${this.baseURL}/auth/user/`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                }
            });

            if (response.ok) {
                return await response.json();
            } else {
                throw new Error('Token inválido');
            }
        } catch (error) {
            console.error('Error obteniendo usuario actual:', error);
            return null;
        }
    }

    static async refreshToken() {
        try {
            const refreshToken = Storage.get('refresh_token');
            if (!refreshToken) {
                throw new Error('No hay refresh token');
            }

            const response = await fetch(`${this.baseURL}/auth/refresh/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    refresh: refreshToken
                })
            });

            if (response.ok) {
                const data = await response.json();
                Storage.set('auth_token', data.access);
                return data.access;
            } else {
                throw new Error('Error refrescando token');
            }
        } catch (error) {
            console.error('Error refrescando token:', error);
            this.logout();
            throw error;
        }
    }

    static isAuthenticated() {
        const token = Storage.get('auth_token');
        return !!token;
    }

    static getAuthHeaders() {
        const token = Storage.get('auth_token');
        return {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        };
    }
}

// Exportar para uso global
window.AuthService = AuthService;
