import React, { createContext, useContext, useState, useCallback } from 'react';

const RegistrationContext = createContext();

export const useRegistration = () => {
  const context = useContext(RegistrationContext);
  if (!context) {
    throw new Error('useRegistration must be used within RegistrationProvider');
  }
  return context;
};

export const RegistrationProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    // Step 1: Personal Details
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    // Step 2: Address Details
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    // Step 3: Documents
    documents: [],
  });

  const updateFormData = useCallback((stepData) => {
    setFormData((prev) => ({ ...prev, ...stepData }));
  }, []);

  const addDocument = useCallback((file) => {
    setFormData((prev) => ({
      ...prev,
      documents: [...prev.documents, file],
    }));
  }, []);

  const removeDocument = useCallback((index) => {
    setFormData((prev) => ({
      ...prev,
      documents: prev.documents.filter((_, i) => i !== index),
    }));
  }, []);

  const resetFormData = useCallback(() => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
      documents: [],
    });
  }, []);

  const value = {
    formData,
    updateFormData,
    addDocument,
    removeDocument,
    resetFormData,
  };

  return (
    <RegistrationContext.Provider value={value}>
      {children}
    </RegistrationContext.Provider>
  );
};

