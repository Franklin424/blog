import axios from 'axios';
import { blogApiClient } from '@/src/lib/api';
import { ServiceResponse } from '@/src/features/shared/types/service-response.types';
import { User, CreateUserDTO, UpdateUserDTO } from '../types/user.types';

const userService = {
    /**
     * Récupère la liste de tous les utilisateurs.
     * @returns Un tableau d'objets User ou un message d'erreur.
     */
    getAllUsers: async (): Promise<ServiceResponse<User[]>> => {
        try {
            const response = await blogApiClient.get<User[]>(`/User/get-all-users`);
            // The backend returns a list of users or an empty list.
            return { success: true, data: response.data };
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.error("Erreur API lors de la récupération des utilisateurs:", error.response?.data || error.message);
                return { success: false, error: error.response?.data?.message || "Erreur lors de la récupération des utilisateurs." };
            }
            console.error("Erreur inattendue lors de la récupération des utilisateurs:", error);
            return { success: false, error: "Une erreur inconnue est survenue lors de la récupération des utilisateurs." };
        }
    },

    /**
     * Récupère un utilisateur spécifique par son ID.
     * @param id L'ID de l'utilisateur à récupérer.
     * @returns L'objet User ou un message d'erreur.
     */
    getUserById: async (id: string): Promise<ServiceResponse<User>> => {
        try {
            const response = await blogApiClient.get<User>(`/User/get-user-by-id/${id}`);
            return { success: true, data: response.data };
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.error(`Erreur API lors de la récupération de l'utilisateur ${id}:`, error.response?.data || error.message);
                return { success: false, error: error.response?.data?.message || `Erreur lors de la récupération de l'utilisateur ${id}.` };
            }
            console.error(`Erreur inattendue lors de la récupération de l'utilisateur ${id}:`, error);
            return { success: false, error: `Une erreur inconnue est survenue lors de la récupération de l'utilisateur ${id}.` };
        }
    },

    /**
     * Crée un nouvel utilisateur.
     * @param userDto L'objet CreateUserDTO à créer.
     * @returns L'ID du nouvel utilisateur ou un message d'erreur.
     */
    createUser: async (userDto: CreateUserDTO): Promise<ServiceResponse<string>> => {
        try {
            // The backend returns the ID of the created user directly.
            const response = await blogApiClient.post<string>(`/User/create-user`, userDto);
            return { success: true, data: response.data };
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.error("Erreur API lors de la création de l'utilisateur:", error.response?.data || error.message);
                // Backend likely returns a ResponseDTO in case of error
                return { success: false, error: error.response?.data?.message || "Erreur lors de la création de l'utilisateur." };
            }
            console.error("Erreur inattendue lors de la création de l'utilisateur:", error);
            return { success: false, error: "Une erreur inconnue est survenue lors de la création de l'utilisateur." };
        }
    },

    /**
     * Met à jour un utilisateur existant.
     * @param userDto L'objet UpdateUserDTO à mettre à jour.
     * @returns Un message de succès ou d'erreur.
     */
    updateUser: async (userDto: UpdateUserDTO): Promise<ServiceResponse> => {
        try {
            // Backend returns a ResponseDTO in the body.
            const response = await blogApiClient.put<ServiceResponse>(`/User/update-user`, userDto);
            return { success: response.data.success };
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.error("Erreur API lors de la mise à jour de l'utilisateur:", error.response?.data || error.message);
                return { success: false, error: error.response?.data?.message || "Erreur lors de la mise à jour de l'utilisateur." };
            }
            console.error("Erreur inattendue lors de la mise à jour de l'utilisateur:", error);
            return { success: false, error: "Une erreur inconnue est survenue lors de la mise à jour de l'utilisateur." };
        }
    },

    /**
     * Supprime un utilisateur par son ID.
     * @param id L'ID de l'utilisateur à supprimer.
     * @returns Un message de succès ou d'erreur.
     */
    deleteUser: async (id: string): Promise<ServiceResponse> => {
        try {
            // Backend returns a ResponseDTO in the body.
            const response = await blogApiClient.delete<ServiceResponse>(`/User/delete-user/${id}`);
            return { success: response.data.success };
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.error(`Erreur API lors de la suppression de l'utilisateur ${id}:`, error.response?.data || error.message);
                return { success: false, error: error.response?.data?.message || `Erreur lors de la suppression de l'utilisateur ${id}.` };
            }
            console.error(`Erreur inattendue lors de la suppression de l'utilisateur ${id}:`, error);
            return { success: false, error: `Une erreur inconnue est survenue lors de la suppression de l'utilisateur ${id}.` };
        }
    },

    /**
     * Récupère le nombre total d'utilisateurs.
     * @returns Le nombre d'utilisateurs ou un message d'erreur.
     */
    countUsers: async (): Promise<ServiceResponse<number>> => {
        try {
            const response = await blogApiClient.get<number>(`/User/count-user`);
            return { success: true, data: response.data };
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.error(
                    "Erreur API lors du comptage des utilisateurs:",
                    error.response?.data || error.message
                );
                return {
                    success: false,
                    error:
                        error.response?.data?.message ||
                        "Erreur lors du comptage des utilisateurs.",
                };
            }
            console.error("Erreur inattendue lors du comptage des utilisateurs:", error);
            return {
                success: false,
                error:
                    "Une erreur inconnue est survenue lors du comptage des utilisateurs.",
            };
        }
    },
};

export default userService;
