import * as SecureStore from 'expo-secure-store';

let authToken = null;

export const saveToken = async (token) => {
    try {
        authToken = token;
        await SecureStore.setItemAsync('authToken', token);
        console.log('STORAGE: Token saved persistently');
    } catch (error) {
        console.error('STORAGE: Error saving token to SecureStore:', error);
    }
};

export const getToken = async () => {
    try {
        if (authToken) {
            // console.log('STORAGE: Returning in-memory token');
            return authToken;
        }
        const token = await SecureStore.getItemAsync('authToken');
        console.log('STORAGE: Token fetched from SecureStore:', token ? 'Exists' : 'Empty');
        authToken = token;
        return token;
    } catch (error) {
        console.error('STORAGE: Error getting token from SecureStore:', error);
        return authToken;
    }
};

export const removeToken = async () => {
    try {
        console.log('STORAGE: Removing token');
        authToken = null;
        await SecureStore.deleteItemAsync('authToken');
    } catch (error) {
        console.error('STORAGE: Error removing token from SecureStore:', error);
    }
};
