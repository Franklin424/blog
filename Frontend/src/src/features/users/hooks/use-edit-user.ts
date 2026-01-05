'use client'

import { toast } from "sonner";
import { useState } from "react";
import userService from "../services/user.services"; // Corrected import
import { UpdateUserDTO } from "../types/user.types"; // Corrected type

export function useEditUser() { // Renamed hook
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    const editUser = async (userDto: UpdateUserDTO) => { // Renamed function and parameter
        setIsSubmitting(true);
        setError(null);
        setSuccess(null);

        try {
            const result = await userService.updateUser(userDto); // Corrected service call

            if (result?.error) {
                setError(result.error);
                toast.error("Échec de la mise à jour de l'utilisateur."); // Updated message
            } else {
                setSuccess("Utilisateur modifié avec succès."); // Updated message
                toast.success("Mise à jour de l'utilisateur réussie !"); // Updated message
            }
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
                toast.error("Une erreur inattendue est survenue: " + err.message);
            } else {
                toast.error("Une erreur est survenue lors de la soumission. Veuillez vérifier les informations.");
                toast.error("Échec de la mise à jour de l'utilisateur."); // Updated message
            }
            setSuccess(null);
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        editUser, // Renamed function in return
        isSubmitting,
        error,
        success
    };
}