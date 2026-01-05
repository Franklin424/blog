import { useState, useEffect } from 'react';
import userService from '../../users/services/user.services'; // Import the new userService

export const useDashboardStats = () => {
  const [stats, setStats] = useState({
    users: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [
          usersRes, // Renamed for clarity
        ] = await Promise.all([
          userService.countUsers(), // Call the correct service method
        ]);

        setStats({
          users: usersRes.data || 0,
        });

      } catch (err) {
        setError('Erreur lors de la récupération des statistiques.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return { stats, loading, error };
};