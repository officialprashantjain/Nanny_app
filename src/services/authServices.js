import api from './api';

const AuthService = {
    sendOtpPhoneNumber: async (body) => {
        return api.post('/auth/customer/sendotp', body);
    },

    verifyOtpPhoneNumber: async (body) => {
        return api.post('/auth/customer/verifyotp', body);
    },
};

export default AuthService;
