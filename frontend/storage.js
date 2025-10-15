// Utilidades de Almacenamiento
class Storage {
    static set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error('Error guardando en localStorage:', error);
        }
    }

    static get(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error('Error obteniendo de localStorage:', error);
            return null;
        }
    }

    static remove(key) {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error('Error removiendo de localStorage:', error);
        }
    }

    static clear() {
        try {
            localStorage.clear();
        } catch (error) {
            console.error('Error limpiando localStorage:', error);
        }
    }

    static exists(key) {
        return localStorage.getItem(key) !== null;
    }

    static getString(key) {
        try {
            return localStorage.getItem(key);
        } catch (error) {
            console.error('Error obteniendo string de localStorage:', error);
            return null;
        }
    }

    static setString(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch (error) {
            console.error('Error guardando string en localStorage:', error);
        }
    }
}

// Exportar para uso global
window.Storage = Storage;
