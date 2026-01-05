import axios, { AxiosInstance } from 'axios';

const BLOG_API_BASE_URL = process.env.NEXT_PUBLIC_HTTPS_BLOG_API_BASE_URL;

if (!BLOG_API_BASE_URL) {
    console.error("Erreur: La variable d'environnement n'est pas définie.");
    throw new Error("NEXT_PUBLIC_HTTPS_BLOG_API_BASE_URL n'est pas définie.");
}

export const blogApiClient: AxiosInstance = axios.create({
    baseURL: BLOG_API_BASE_URL,
    withCredentials: true,
});