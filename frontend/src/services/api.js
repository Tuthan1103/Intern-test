// Cấu hình API base URL
const API_BASE_URL = 'http://localhost:5000/api';

// Các endpoints
export const API_ENDPOINTS = {
    register: '/auth/register',
    verifyEmail: '/auth/verify',
    login: '/auth/login'
};

// Function đăng nhập
export const loginUser = async (credentials) => {
    try {
        const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.login}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(credentials)
        });

        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Đăng nhập thất bại');
        }

        return data;
    } catch (error) {
        throw error;
    }
};

// Function gọi API đăng ký
export const registerUser = async (userData) => {
    try {
        const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.register}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        });

        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Đăng ký thất bại');
        }

        return data;
    } catch (error) {
        throw error;
    }
};

// Function xác thực email
export const verifyEmail = async (token) => {
    try {
        const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.verifyEmail}/${token}`, {
            method: 'GET'
        });

        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Xác thực thất bại');
        }

        return data;
    } catch (error) {
        throw error;
    }
};
