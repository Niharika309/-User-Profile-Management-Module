import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ProfileProvider } from './contexts/ProfileContext';
import { ProductProvider } from './contexts/ProductContext';
import { RegistrationProvider } from './contexts/RegistrationContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { GalleryProvider } from './contexts/GalleryContext';
import ViewProfile from './pages/ViewProfile';
import EditProfile from './pages/EditProfile';
import Products from './pages/Products';
import Registration from './pages/Registration';
import Todos from './pages/Todos';
import Gallery from './pages/Gallery';

function App() {
  return (
    <ThemeProvider>
      <ProfileProvider>
        <ProductProvider>
          <RegistrationProvider>
            <GalleryProvider>
              <Router>
                <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
                  {/* Navigation */}
                  <nav className="bg-white dark:bg-gray-800 shadow-lg">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <div className="flex justify-between h-16">
                        <div className="flex">
                          <div className="flex-shrink-0 flex items-center">
                            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                              React Practice Project
                            </h1>
                          </div>
                          <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                            <Link
                              to="/profile"
                              className="border-transparent text-gray-500 dark:text-gray-300 hover:border-gray-300 hover:text-gray-700 dark:hover:text-gray-200 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                            >
                              Profile
                            </Link>
                            <Link
                              to="/products"
                              className="border-transparent text-gray-500 dark:text-gray-300 hover:border-gray-300 hover:text-gray-700 dark:hover:text-gray-200 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                            >
                              Products
                            </Link>
                            <Link
                              to="/registration"
                              className="border-transparent text-gray-500 dark:text-gray-300 hover:border-gray-300 hover:text-gray-700 dark:hover:text-gray-200 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                            >
                              Registration
                            </Link>
                            <Link
                              to="/todos"
                              className="border-transparent text-gray-500 dark:text-gray-300 hover:border-gray-300 hover:text-gray-700 dark:hover:text-gray-200 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                            >
                              Todos
                            </Link>
                            <Link
                              to="/gallery"
                              className="border-transparent text-gray-500 dark:text-gray-300 hover:border-gray-300 hover:text-gray-700 dark:hover:text-gray-200 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                            >
                              Gallery
                            </Link>
                          </div>
                        </div>
                      </div>
                      {/* Mobile Navigation */}
                      <div className="sm:hidden pb-4 space-y-2">
                        <Link
                          to="/profile"
                          className="block px-3 py-2 text-gray-500 dark:text-gray-300 hover:text-gray-700 dark:hover:text-gray-200 text-sm font-medium"
                        >
                          Profile
                        </Link>
                        <Link
                          to="/products"
                          className="block px-3 py-2 text-gray-500 dark:text-gray-300 hover:text-gray-700 dark:hover:text-gray-200 text-sm font-medium"
                        >
                          Products
                        </Link>
                        <Link
                          to="/registration"
                          className="block px-3 py-2 text-gray-500 dark:text-gray-300 hover:text-gray-700 dark:hover:text-gray-200 text-sm font-medium"
                        >
                          Registration
                        </Link>
                        <Link
                          to="/todos"
                          className="block px-3 py-2 text-gray-500 dark:text-gray-300 hover:text-gray-700 dark:hover:text-gray-200 text-sm font-medium"
                        >
                          Todos
                        </Link>
                        <Link
                          to="/gallery"
                          className="block px-3 py-2 text-gray-500 dark:text-gray-300 hover:text-gray-700 dark:hover:text-gray-200 text-sm font-medium"
                        >
                          Gallery
                        </Link>
                      </div>
                    </div>
                  </nav>

                  {/* Routes */}
                  <Routes>
                    <Route path="/" element={<ViewProfile />} />
                    <Route path="/profile" element={<ViewProfile />} />
                    <Route path="/profile/edit" element={<EditProfile />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/registration" element={<Registration />} />
                    <Route path="/todos" element={<Todos />} />
                    <Route path="/gallery" element={<Gallery />} />
                  </Routes>
                </div>
              </Router>
            </GalleryProvider>
          </RegistrationProvider>
        </ProductProvider>
      </ProfileProvider>
    </ThemeProvider>
  );
}

export default App;

