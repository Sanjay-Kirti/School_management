import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { validateImage } from '../utils/validation';

export default function SchoolForm({ onSubmit, isLoading = false }) {
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch
  } = useForm({
    defaultValues: {
      name: '',
      address: '',
      city: '',
      state: '',
      contact: '',
      email_id: '',
    }
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) {
      setImagePreview(null);
      setImageFile(null);
      return;
    }

    const validation = validateImage(file);
    if (!validation.isValid) {
      setSubmitStatus({ type: 'error', message: validation.error });
      e.target.value = '';
      return;
    }

    setImageFile(file);
    setSubmitStatus({ type: '', message: '' });

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const onFormSubmit = async (data) => {
    if (!imageFile) {
      setSubmitStatus({ type: 'error', message: 'Please select an image' });
      return;
    }

    try {
      setSubmitStatus({ type: '', message: '' });
      await onSubmit({ ...data, imageFile });
      
      // Reset form on success
      reset();
      setImagePreview(null);
      setImageFile(null);
      setSubmitStatus({ type: 'success', message: 'School added successfully!' });
      
      // Clear success message after 3 seconds
      setTimeout(() => {
        setSubmitStatus({ type: '', message: '' });
      }, 3000);
    } catch (error) {
      setSubmitStatus({ type: 'error', message: error.message || 'Failed to add school' });
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New School</h2>
      
      {submitStatus.message && (
        <div className={`p-4 rounded-lg mb-6 ${
          submitStatus.type === 'success' 
            ? 'bg-green-50 text-green-700 border border-green-200' 
            : 'bg-red-50 text-red-700 border border-red-200'
        }`}>
          {submitStatus.message}
        </div>
      )}

      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
        {/* School Name */}
        <div>
          <label className="form-label">School Name *</label>
          <input
            type="text"
            className={`form-input ${errors.name ? 'border-red-500' : ''}`}
            {...register('name', {
              required: 'School name is required',
              minLength: { value: 2, message: 'Name must be at least 2 characters' },
              maxLength: { value: 100, message: 'Name must not exceed 100 characters' }
            })}
            placeholder="Enter school name"
          />
          {errors.name && <p className="form-error">{errors.name.message}</p>}
        </div>

        {/* Address */}
        <div>
          <label className="form-label">Address *</label>
          <textarea
            className={`form-input ${errors.address ? 'border-red-500' : ''}`}
            rows="3"
            {...register('address', {
              required: 'Address is required',
              minLength: { value: 5, message: 'Address must be at least 5 characters' },
              maxLength: { value: 200, message: 'Address must not exceed 200 characters' }
            })}
            placeholder="Enter complete address"
          />
          {errors.address && <p className="form-error">{errors.address.message}</p>}
        </div>

        {/* City and State */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="form-label">City *</label>
            <input
              type="text"
              className={`form-input ${errors.city ? 'border-red-500' : ''}`}
              {...register('city', {
                required: 'City is required',
                minLength: { value: 2, message: 'City must be at least 2 characters' },
                maxLength: { value: 50, message: 'City must not exceed 50 characters' }
              })}
              placeholder="Enter city"
            />
            {errors.city && <p className="form-error">{errors.city.message}</p>}
          </div>

          <div>
            <label className="form-label">State *</label>
            <input
              type="text"
              className={`form-input ${errors.state ? 'border-red-500' : ''}`}
              {...register('state', {
                required: 'State is required',
                minLength: { value: 2, message: 'State must be at least 2 characters' },
                maxLength: { value: 50, message: 'State must not exceed 50 characters' }
              })}
              placeholder="Enter state"
            />
            {errors.state && <p className="form-error">{errors.state.message}</p>}
          </div>
        </div>

        {/* Contact and Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="form-label">Contact Number *</label>
            <input
              type="tel"
              className={`form-input ${errors.contact ? 'border-red-500' : ''}`}
              {...register('contact', {
                required: 'Contact number is required',
                pattern: {
                  value: /^[\d]{10}$/,
                  message: 'Please enter exactly 10 digits'
                },
                maxLength: { value: 10, message: 'Contact must be exactly 10 digits' },
                minLength: { value: 10, message: 'Contact must be exactly 10 digits' }
              })}
              placeholder="Enter contact number"
            />
            {errors.contact && <p className="form-error">{errors.contact.message}</p>}
          </div>

          <div>
            <label className="form-label">Email ID *</label>
            <input
              type="email"
              className={`form-input ${errors.email_id ? 'border-red-500' : ''}`}
              {...register('email_id', {
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Please enter a valid email address'
                }
              })}
              placeholder="Enter email address"
            />
            {errors.email_id && <p className="form-error">{errors.email_id.message}</p>}
          </div>
        </div>

        {/* Image Upload */}
        <div>
          <label className="form-label">School Image *</label>
          <div className="mt-1">
            <input
              type="file"
              accept="image/jpeg,image/jpg,image/png"
              onChange={handleImageChange}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
            />
            <p className="text-sm text-gray-500 mt-1">
              Accepted formats: JPG, JPEG, PNG. Maximum size: 5MB
            </p>
          </div>

          {/* Image Preview */}
          {imagePreview && (
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Preview:</p>
              <div className="relative inline-block">
                <img
                  src={imagePreview}
                  alt="School preview"
                  className="w-32 h-32 object-cover rounded-lg border border-gray-300"
                />
                <button
                  type="button"
                  onClick={() => {
                    setImagePreview(null);
                    setImageFile(null);
                    document.querySelector('input[type="file"]').value = '';
                  }}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
                >
                  ×
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={isLoading}
            className={`btn-primary flex-1 ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Adding School...
              </span>
            ) : (
              'Add School'
            )}
          </button>
          
          <button
            type="button"
            onClick={() => {
              reset();
              setImagePreview(null);
              setImageFile(null);
              setSubmitStatus({ type: '', message: '' });
            }}
            className="btn-secondary"
            disabled={isLoading}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
