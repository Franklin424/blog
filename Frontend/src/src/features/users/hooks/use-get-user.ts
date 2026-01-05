'use client';

import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { User } from '../types/user.types'; // Corrected type
import userService from '../services/user.services'; // Corrected import

export function useGetUserById(id: string) { // Renamed hook
  const [user, setUser] = useState<User>(); // Renamed state variable
  const [errorGet, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async (userId: string) => { // Renamed function and parameter

      setError(null);
      try {
        const result = await userService.getUserById(userId); // Corrected service call

        if (result.success && result.data) {
          setUser(result.data); // Renamed state setter
        } else {
          setError(result.error || "Échec du chargement de l'utilisateur."); // Updated message
        }
      } catch (err) {
        console.error("Erreur inattendue lors de la récupération de l'utilisateur:", err); // Updated message
        setError("Une erreur inattendue est survenue lors du chargement de l'utilisateur."); // Updated message
        toast.error("Une erreur inattendue est survenue lors du chargement de l'utilisateur."); // Updated message
      }
    };

    if (id) {
      fetchUser(id); // Using the new function name
    }
  }, [id]);

  return {
    user,
    errorGet
  };
}