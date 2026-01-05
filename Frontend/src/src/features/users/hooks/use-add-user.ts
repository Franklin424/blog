'use client'

import { toast } from "sonner";
import { useState } from "react";
import userService from "../services/user.services"; // Corrected import
import { CreateUserDTO } from "../types/user.types"; // Corrected type

export function useAddUser() { // Renamed hook
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    const addUser = async (userDto: CreateUserDTO) => { // Renamed function and parameter
        setIsSubmitting(true);
        setError(null);
        setSuccess(null);

        try {
            const result = await userService.createUser(userDto); // Corrected service call

            if (result?.error) {
                setError(result.error);
                toast.error("Échec de l'ajout de l'utilisateur."); // Updated message
            } else {
                setSuccess("Utilisateur ajouté avec succès."); // Updated message
                toast.success("Utilisateur ajouté avec succès !"); // Updated message
            }
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
                toast.error("Une erreur inattendue est survenue: " + err.message);
            } else {
                toast.error("Une erreur est survenue lors de la soumission. Veuillez vérifier les informations.");
                toast.error("Échec de l'ajout de l'utilisateur."); // Updated message
            }
            setSuccess(null);
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        addUser, // Renamed function in return
        isSubmitting,
        error,
        success
    };
}