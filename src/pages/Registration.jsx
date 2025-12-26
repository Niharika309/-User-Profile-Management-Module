import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useRegistration } from '../contexts/RegistrationContext';
import { useStepper } from '../hooks/useStepper';

const step1Schema = Yup.object({
  firstName: Yup.string().min(2, 'Too short').required('Required'),
  lastName: Yup.string().min(2, 'Too short').required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
  phone: Yup.string().matches(/^\+?[\d\s-]+$/, 'Invalid phone').required('Required'),
  dateOfBirth: Yup.date().required('Required'),
});

const step2Schema = Yup.object({
  street: Yup.string().required('Required'),
  city: Yup.string().required('Required'),
  state: Yup.string().required('Required'),
  zipCode: Yup.string().required('Required'),
  country: Yup.string().required('Required'),
});

const Registration = () => {
  const { formData, updateFormData, addDocument, removeDocument, resetFormData } =
    useRegistration();
  const { currentStep, nextStep, prevStep, isFirstStep, isLastStep } = useStepper(4);

  const step1Formik = useFormik({
    initialValues: {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      dateOfBirth: formData.dateOfBirth,
    },
    validationSchema: step1Schema,
    enableReinitialize: true,
    onSubmit: (values) => {
      updateFormData(values);
      nextStep();
    },
  });

  const step2Formik = useFormik({
    initialValues: {
      street: formData.street,
      city: formData.city,
      state: formData.state,
      zipCode: formData.zipCode,
      country: formData.country,
    },
    validationSchema: step2Schema,
    enableReinitialize: true,
    onSubmit: (values) => {
      updateFormData(values);
      nextStep();
    },
  });

  const handleDocumentUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach((file) => addDocument(file));
  };

  const handleFinalSubmit = () => {
    const formDataToSubmit = new FormData();
    
    // Add all form data
    Object.keys(formData).forEach((key) => {
      if (key !== 'documents') {
        formDataToSubmit.append(key, formData[key]);
      }
    });

    // Add documents
    formData.documents.forEach((doc, index) => {
      formDataToSubmit.append(`document_${index}`, doc);
    });

    // Log FormData (in real app, send to API)
    console.log('Submitting FormData:');
    for (let pair of formDataToSubmit.entries()) {
      console.log(pair[0] + ': ' + pair[1]);
    }

    alert('Registration submitted successfully!');
    resetFormData();
  };

  const renderStep1 = () => (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
        Personal Details
      </h2>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            First Name
          </label>
          <input
            type="text"
            {...step1Formik.getFieldProps('firstName')}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          />
          {step1Formik.touched.firstName && step1Formik.errors.firstName && (
            <div className="text-red-500 text-sm mt-1">{step1Formik.errors.firstName}</div>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Last Name
          </label>
          <input
            type="text"
            {...step1Formik.getFieldProps('lastName')}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          />
          {step1Formik.touched.lastName && step1Formik.errors.lastName && (
            <div className="text-red-500 text-sm mt-1">{step1Formik.errors.lastName}</div>
          )}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Email
        </label>
        <input
          type="email"
          {...step1Formik.getFieldProps('email')}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        />
        {step1Formik.touched.email && step1Formik.errors.email && (
          <div className="text-red-500 text-sm mt-1">{step1Formik.errors.email}</div>
        )}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Phone
        </label>
        <input
          type="tel"
          {...step1Formik.getFieldProps('phone')}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        />
        {step1Formik.touched.phone && step1Formik.errors.phone && (
          <div className="text-red-500 text-sm mt-1">{step1Formik.errors.phone}</div>
        )}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Date of Birth
        </label>
        <input
          type="date"
          {...step1Formik.getFieldProps('dateOfBirth')}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        />
        {step1Formik.touched.dateOfBirth && step1Formik.errors.dateOfBirth && (
          <div className="text-red-500 text-sm mt-1">{step1Formik.errors.dateOfBirth}</div>
        )}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
        Address Details
      </h2>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Street
        </label>
        <input
          type="text"
          {...step2Formik.getFieldProps('street')}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        />
        {step2Formik.touched.street && step2Formik.errors.street && (
          <div className="text-red-500 text-sm mt-1">{step2Formik.errors.street}</div>
        )}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            City
          </label>
          <input
            type="text"
            {...step2Formik.getFieldProps('city')}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          />
          {step2Formik.touched.city && step2Formik.errors.city && (
            <div className="text-red-500 text-sm mt-1">{step2Formik.errors.city}</div>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            State
          </label>
          <input
            type="text"
            {...step2Formik.getFieldProps('state')}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          />
          {step2Formik.touched.state && step2Formik.errors.state && (
            <div className="text-red-500 text-sm mt-1">{step2Formik.errors.state}</div>
          )}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Zip Code
          </label>
          <input
            type="text"
            {...step2Formik.getFieldProps('zipCode')}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          />
          {step2Formik.touched.zipCode && step2Formik.errors.zipCode && (
            <div className="text-red-500 text-sm mt-1">{step2Formik.errors.zipCode}</div>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Country
          </label>
          <input
            type="text"
            {...step2Formik.getFieldProps('country')}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          />
          {step2Formik.touched.country && step2Formik.errors.country && (
            <div className="text-red-500 text-sm mt-1">{step2Formik.errors.country}</div>
          )}
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
        Document Upload
      </h2>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Upload Documents
        </label>
        <input
          type="file"
          multiple
          onChange={handleDocumentUpload}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        />
        {formData.documents.length > 0 && (
          <div className="mt-4 space-y-2">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Uploaded Documents:
            </p>
            {formData.documents.map((doc, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-gray-100 dark:bg-gray-700 p-2 rounded"
              >
                <span className="text-sm text-gray-700 dark:text-gray-300">{doc.name}</span>
                <button
                  type="button"
                  onClick={() => removeDocument(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
        Review & Submit
      </h2>
      <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg space-y-3">
        <div>
          <strong className="text-gray-700 dark:text-gray-300">Name:</strong>{' '}
          <span className="text-gray-600 dark:text-gray-400">
            {formData.firstName} {formData.lastName}
          </span>
        </div>
        <div>
          <strong className="text-gray-700 dark:text-gray-300">Email:</strong>{' '}
          <span className="text-gray-600 dark:text-gray-400">{formData.email}</span>
        </div>
        <div>
          <strong className="text-gray-700 dark:text-gray-300">Phone:</strong>{' '}
          <span className="text-gray-600 dark:text-gray-400">{formData.phone}</span>
        </div>
        <div>
          <strong className="text-gray-700 dark:text-gray-300">Address:</strong>{' '}
          <span className="text-gray-600 dark:text-gray-400">
            {formData.street}, {formData.city}, {formData.state} {formData.zipCode},{' '}
            {formData.country}
          </span>
        </div>
        <div>
          <strong className="text-gray-700 dark:text-gray-300">Documents:</strong>{' '}
          <span className="text-gray-600 dark:text-gray-400">
            {formData.documents.length} file(s)
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          {/* Progress Steps */}
          <div className="flex justify-between mb-8">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    step <= currentStep
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-300'
                  }`}
                >
                  {step}
                </div>
                {step < 4 && (
                  <div
                    className={`w-16 h-1 mx-2 ${
                      step < currentStep ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Form Content */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (currentStep === 1) {
                step1Formik.handleSubmit(e);
              } else if (currentStep === 2) {
                step2Formik.handleSubmit(e);
              } else if (currentStep === 3) {
                nextStep();
              }
            }}
          >
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
            {currentStep === 4 && renderStep4()}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              <button
                type="button"
                onClick={prevStep}
                disabled={isFirstStep}
                className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>
              {!isLastStep ? (
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Next
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinalSubmit}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Submit
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Registration;

