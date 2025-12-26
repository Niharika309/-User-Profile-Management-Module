import React, { createContext, useContext, useState, useCallback } from 'react';

const GalleryContext = createContext();

export const useGallery = () => {
  const context = useContext(GalleryContext);
  if (!context) {
    throw new Error('useGallery must be used within GalleryProvider');
  }
  return context;
};

export const GalleryProvider = ({ children }) => {
  const [images, setImages] = useState([]);

  const addImage = useCallback((file) => {
    const imageUrl = URL.createObjectURL(file);
    setImages((prev) => [
      ...prev,
      {
        id: Date.now(),
        file,
        url: imageUrl,
        name: file.name,
      },
    ]);
  }, []);

  const removeImage = useCallback((id) => {
    setImages((prev) => {
      const imageToRemove = prev.find((img) => img.id === id);
      if (imageToRemove) {
        URL.revokeObjectURL(imageToRemove.url);
      }
      return prev.filter((img) => img.id !== id);
    });
  }, []);

  const clearImages = useCallback(() => {
    images.forEach((img) => URL.revokeObjectURL(img.url));
    setImages([]);
  }, [images]);

  const value = {
    images,
    addImage,
    removeImage,
    clearImages,
  };

  return (
    <GalleryContext.Provider value={value}>
      {children}
    </GalleryContext.Provider>
  );
};

