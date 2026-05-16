import React, { useState, useEffect } from 'react';
import { fetchUserProfile } from '../services/apiClient';

/**
 * UserProfile component — displays basic user info.
 * Used as a demo target for prompt engineering exercises.
 */
export const UserProfile = ({ userId }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserProfile(userId)
      .then((data) => setUser(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [userId]);

  if (loading) return <div>Loading...</div>;
  if (!user) {
    return (
      <div
        className="p-3 rounded-md border border-amber-400 bg-amber-50 text-amber-900 font-semibold"
        role="status"
      >
        User not found
      </div>
    );
  }

  return (
    <div className="p-4 border rounded-lg shadow-sm">
      <img src={user.avatarUrl} alt={user.name} className="w-16 h-16 rounded-full" />
      <h2 className="text-xl font-semibold mt-2">{user.name}</h2>
      <p className="text-gray-600">{user.email}</p>
      <p className="text-sm text-gray-400">Joined: {user.joinDate}</p>
    </div>
  );
};
