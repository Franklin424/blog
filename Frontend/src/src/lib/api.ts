import axios, { AxiosError, AxiosInstance } from 'axios';
import authService from '@/features/auth/services/auth.services';
import { useUserStore } from '@/features/shared/hooks/userStore';

const SECEL_AUTH_API_BASE_URL = process.env.NEXT_PUBLIC_HTTPS_SECEL_AUTH_API_BASE_URL;
const SOPEC_API_BASE_URL = process.env.NEXT_PUBLIC_HTTPS_SOPEC_API_BASE_URL;

if (!SECEL_AUTH_API_BASE_URL || !SOPEC_API_BASE_URL) {
    console.error("Erreur: La variable d'environnement n'est pas définie.");
    throw new Error("NEXT_PUBLIC_HTTPS_SECEL_AUTH_API_BASE_URL ou NEXT_PUBLIC_HTTPS_SOPEC_API_BASE_URL n'est pas définie.");
}

export const secelAuthApiClient: AxiosInstance = axios.create({
    baseURL: SECEL_AUTH_API_BASE_URL,
    withCredentials: true,
});

export const sopecApiClient: AxiosInstance = axios.create({
    baseURL: SOPEC_API_BASE_URL,
    withCredentials: true,
});

let isRefreshing = false;
let failedQueue: Array<{ resolve: (_value?: unknown) => void; reject: (_reason?: unknown) => void; }> = [];

const processQueue = (error: AxiosError | null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(undefined);
        }
    });
    failedQueue = [];
};

const excluded401Endpoints = [
    '/auth/sign-in',
    '/auth/two-factor-authenticate',
    '/auth/authenticate-with-recovery-code',
    '/auth/admin-register-new-user',
    '/auth/permanently-lockout-user',
    '/auth/unlock-user',
    '/auth/change-email',
    '/auth/change-password',
    '/auth/current-user',
    '/auth/generate-recovery-codes',
    '/auth/delete-account',
    '/auth/generate-shared-key-2fa',
    '/auth/generate-qrcode-uri-2fa',
    '/auth/enabled-2fa',
    '/auth/disabled-2fa',
];

secelAuthApiClient.interceptors.response.use(
    response => response,
    async (error: AxiosError) => {
        const originalRequest = error.config;

        if (originalRequest && originalRequest.url === '/auth/sign-out') {
            console.warn("Interceptor: Skipping refresh for /sign-out failure to prevent loop.");
            return Promise.reject(error);
        }

        if (error.response?.status === 401 && originalRequest && originalRequest.url && excluded401Endpoints.includes(originalRequest.url)) {
            console.warn(`Interceptor: 401 from excluded endpoint (${originalRequest.url}). Propagating error directly.`);
            return Promise.reject(error);
        }

        if (error.response?.status === 401 && originalRequest && originalRequest.url !== '/auth/refresh-token' && !originalRequest._retry) {
            originalRequest._retry = true;

            if (!isRefreshing) {
                isRefreshing = true;
                try {
                    await secelAuthApiClient.post('/auth/refresh-token', {});

                    isRefreshing = false;
                    processQueue(null);

                    return secelAuthApiClient(originalRequest);
                } catch (refreshError: unknown) {
                    isRefreshing = false;
                    processQueue(refreshError as AxiosError);

                    console.error("Échec du rafraîchissement du jeton. Déconnexion forcée.");

                    await authService.logout();
                    useUserStore.getState().clearUser();

                    return Promise.reject(refreshError);
                }
            }
            return new Promise((resolve, reject) => {
                failedQueue.push({ resolve, reject });
            }).then(() => {
                return secelAuthApiClient(originalRequest);
            }).catch(err => {
                return Promise.reject(err);
            });
        }
        return Promise.reject(error);
    }
);