import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useGallery } from '../contexts/GalleryContext';

const validationSchema = Yup.object({
  images: Yup.array().min(1, 'Please upload at least one image'),
});

const Gallery = () => {
  const { images, addImage, removeImage, clearImages } = useGallery();

  const formik = useFormik({
    initialValues: {
      images: [],
    },
    validationSchema,
    onSubmit: (values) => {
      const formData = new FormData();
      images.forEach((img, index) => {
        formData.append(`image_${index}`, img.file);
      });

      // Log FormData (in real app, send to API)
      console.log('Submitting FormData with images:');
      for (let pair of formData.entries()) {
        console.log(pair[0] + ': ' + pair[1].name);
      }

      alert(`Successfully uploaded ${images.length} image(s)!`);
      clearImages();
      formik.resetForm();
    },
  });

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      if (file.type.startsWith('image/')) {
        addImage(file);
      }
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Image Gallery Upload
          </h1>

          <form onSubmit={formik.handleSubmit} className="space-y-6">
            {/* Upload Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Upload Images
              </label>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              />
              {formik.errors.images && (
                <div className="text-red-500 text-sm mt-1">{formik.errors.images}</div>
              )}
            </div>

            {/* Image Preview Grid */}
            {images.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Preview ({images.length} image{images.length !== 1 ? 's' : ''})
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {images.map((image) => (
                    <div
                      key={image.id}
                      className="relative group rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700"
                    >
                      <img
                        src={image.url}
                        alt={image.name}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200 flex items-center justify-center">
                        <button
                          type="button"
                          onClick={() => removeImage(image.id)}
                          className="opacity-0 group-hover:opacity-100 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
                        >
                          Delete
                        </button>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-75 p-2">
                        <p className="text-white text-xs truncate">{image.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Submit Button */}
            {images.length > 0 && (
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Submit {images.length} Image{images.length !== 1 ? 's' : ''}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearImages();
                    formik.resetForm();
                  }}
                  className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium"
                >
                  Clear All
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Gallery;

