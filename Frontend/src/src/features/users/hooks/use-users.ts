'use client';

import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { User } from '../types/user.types'; // Corrected type
import userService from '../services/user.services'; // Corrected import

export function useUsers() { // Renamed hook
  const [userList, setUserList] = useState<User[]>([]); // Renamed state variable and setter
  
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => { // Renamed function
        
      setError(null);
      try {
        const result = await userService.getAllUsers(); // Corrected service call

        if (result.success && result.data) {
          setUserList(result.data); // Renamed state setter
          toast.success(result.message || "Utilisateurs chargés avec succès."); // Updated message
        } else {
          setError(result.error || "Échec du chargement des utilisateurs."); // Updated message
          toast.error(result.error || "Échec du chargement des utilisateurs."); // Updated message
        }
      } catch (err) {
        console.error("Erreur inattendue lors de la récupération des utilisateurs:", err); // Updated message
        setError("Une erreur inattendue est survenue lors du chargement des utilisateurs."); // Updated message
        toast.error("Une erreur inattendue est survenue lors du chargement des utilisateurs."); // Updated message
      }
    };

    fetchUsers(); // Using the new function name
  }, []);

  return {
    userList, // Renamed state variable in return
    error,
  };
}
