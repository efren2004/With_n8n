// Servicio de API general
class ApiService {
    static baseURL = 'http://127.0.0.1:8000/api';

    static async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
                ...AuthService.getAuthHeaders()
            }
        };

        const config = {
            ...defaultOptions,
            ...options,
            headers: {
                ...defaultOptions.headers,
                ...options.headers
            }
        };

        try {
            const response = await fetch(url, config);
            
            if (!response.ok) {
                if (response.status === 401) {
                    // Token expirado, intentar refresh
                    try {
                        await AuthService.refreshToken();
                        // Reintentar la petición
                        config.headers = {
                            ...config.headers,
                            ...AuthService.getAuthHeaders()
                        };
                        const retryResponse = await fetch(url, config);
                        return await retryResponse.json();
                    } catch (refreshError) {
                        // Refresh falló, redirigir al login
                        document.dispatchEvent(new CustomEvent('logout'));
                        throw new Error('Sesión expirada');
                    }
                }
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error en petición API:', error);
            throw error;
        }
    }

    static async get(endpoint) {
        return this.request(endpoint, { method: 'GET' });
    }

    static async post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }

    static async put(endpoint, data) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    static async delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }

    static async patch(endpoint, data) {
        return this.request(endpoint, {
            method: 'PATCH',
            body: JSON.stringify(data)
        });
    }
}

// Exportar para uso global
window.ApiService = ApiService;
