'use client'

import { toast } from "sonner";
import { useState } from "react";
import userService from "../services/user.services"; // Corrected import

export function useDeleteUser() { // Renamed hook
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    const deleteUser = async (id: string) => { // Renamed function
        setIsSubmitting(true);
        setError(null);
        setSuccess(null);

        try {
            const result = await userService.deleteUser(id); // Corrected service call

            if (result?.error) {
                setError(result.error);
                toast.error("Échec de la suppression de l'utilisateur."); // Updated message
            } else {
                setSuccess("Utilisateur supprimé avec succès."); // Updated message
                toast.success("Suppression de l'utilisateur réussie !"); // Updated message
            }
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
                toast.error("Une erreur inattendue est survenue: " + err.message);
            } else {
                toast.error("Une erreur est survenue lors de la soumission. Veuillez vérifier les informations.");
                toast.error("Échec de la suppression de l'utilisateur."); // Updated message
            }
            setSuccess(null);
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        deleteUser, // Renamed function in return
        isSubmitting,
        error,
        success
    };
}