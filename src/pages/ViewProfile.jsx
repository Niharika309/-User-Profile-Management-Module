import React from 'react';
import { useProfile } from '../contexts/ProfileContext';
import { Link } from 'react-router-dom';

const ViewProfile = () => {
  const { profile } = useProfile();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              View Profile
            </h1>
            <Link
              to="/profile/edit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Edit Profile
            </Link>
          </div>

          <div className="flex flex-col items-center mb-8">
            {profile.profileImageUrl ? (
              <img
                src={profile.profileImageUrl}
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center">
                <span className="text-4xl text-gray-600 dark:text-gray-300">
                  {profile.name.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <label className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase">
                Name
              </label>
              <p className="text-lg text-gray-900 dark:text-white mt-1">
                {profile.name}
              </p>
            </div>

            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <label className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase">
                Email
              </label>
              <p className="text-lg text-gray-900 dark:text-white mt-1">
                {profile.email}
              </p>
            </div>

            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <label className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase">
                Phone
              </label>
              <p className="text-lg text-gray-900 dark:text-white mt-1">
                {profile.phone}
              </p>
            </div>

            <div className="pb-4">
              <label className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase">
                Address
              </label>
              <p className="text-lg text-gray-900 dark:text-white mt-1">
                {profile.address}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewProfile;

