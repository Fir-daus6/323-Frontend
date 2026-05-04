const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiFetch = async (endpoint, options = {}) => {
    // Merge default options with user options
    const config = {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(options.headers || {}),
        },
        credentials: 'include',
    };

    try {
        const response = await fetch(`${API_URL}${endpoint}`, config);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Something went wrong');
        }

        return data;
    } catch (error) {
        throw error;
    }
};

export const authAPI = {
    register: (userData) => apiFetch('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
    login: (credentials) => apiFetch('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
    getProfile: () => apiFetch('/auth/profile', { method: 'GET' }),
};

export const cryptoAPI = {
    getAll: () => apiFetch('/crypto', { method: 'GET' }),
    getGainers: () => apiFetch('/crypto/gainers', { method: 'GET' }),
    getNew: () => apiFetch('/crypto/new', { method: 'GET' }),
    addCrypto: (cryptoData) => apiFetch('/crypto', { method: 'POST', body: JSON.stringify(cryptoData) }),
};
