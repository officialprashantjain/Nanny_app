import api from './api';
import { saveToken } from '../utils/storage'; // ✅ relative path to storage.js

const AuthService = {
    sendOtpPhoneNumber: async (body) => {
        return api.post('/auth/customer/sendotp', body);
    },

    verifyOtpPhoneNumber: async (body) => {
        const response = await api.post('/auth/customer/verifyotp', body);

        // ✅ Save token immediately using the imported saveToken
        if (response?.token) {
            await saveToken(response.token);
            console.log('AuthService: Token saved successfully');
        }

        return response;
    },

    getCustomerProfile: async () => {
        return api.get('/auth/customer/profile');
    },

    updateCustomerProfile: async (body) => {
        return api.put('/auth/customer/profile', body);
    }
};

export default AuthService;