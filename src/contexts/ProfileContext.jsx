import React, { createContext, useContext, useState, useCallback } from 'react';

const ProfileContext = createContext();

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within ProfileProvider');
  }
  return context;
};

export const ProfileProvider = ({ children }) => {
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1234567890',
    address: '123 Main St, City, State 12345',
    profileImage: null,
    profileImageUrl: null,
  });

  const updateProfile = useCallback((updatedData) => {
    setProfile((prev) => ({ ...prev, ...updatedData }));
  }, []);

  const updateProfileImage = useCallback((file) => {
    const imageUrl = URL.createObjectURL(file);
    setProfile((prev) => ({
      ...prev,
      profileImage: file,
      profileImageUrl: imageUrl,
    }));
  }, []);

  const value = {
    profile,
    updateProfile,
    updateProfileImage,
  };

  return (
    <ProfileContext.Provider value={value}>
      {children}
    </ProfileContext.Provider>
  );
};

