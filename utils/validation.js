// Validation utility functions for school management system

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  // Remove all non-digit characters
  const cleanPhone = phone.replace(/\D/g, '');
  // Check if length is between 10-15 digits
  return cleanPhone.length >= 10 && cleanPhone.length <= 15;
};

export const validateImage = (file) => {
  if (!file) return { isValid: false, error: 'No file selected' };
  
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
  const maxSize = 5 * 1024 * 1024; // 5MB in bytes
  
  if (!allowedTypes.includes(file.type)) {
    return { 
      isValid: false, 
      error: 'Invalid file type. Only JPG, JPEG, and PNG files are allowed.' 
    };
  }
  
  if (file.size > maxSize) {
    return { 
      isValid: false, 
      error: 'File size too large. Maximum size is 5MB.' 
    };
  }
  
  return { isValid: true, error: null };
};

export const validateRequired = (value, fieldName) => {
  if (!value || value.toString().trim() === '') {
    return { isValid: false, error: `${fieldName} is required` };
  }
  return { isValid: true, error: null };
};

export const schoolValidationRules = {
  name: {
    required: true,
    minLength: 2,
    maxLength: 100
  },
  address: {
    required: true,
    minLength: 5,
    maxLength: 200
  },
  city: {
    required: true,
    minLength: 2,
    maxLength: 50
  },
  state: {
    required: true,
    minLength: 2,
    maxLength: 50
  },
  contact: {
    required: true,
    pattern: /^[\d\s\-\+\(\)]{10,15}$/
  },
  email_id: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  }
};

export const validateSchoolData = (data) => {
  const errors = {};
  
  // Validate name
  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'School name must be at least 2 characters long';
  }
  
  // Validate address
  if (!data.address || data.address.trim().length < 5) {
    errors.address = 'Address must be at least 5 characters long';
  }
  
  // Validate city
  if (!data.city || data.city.trim().length < 2) {
    errors.city = 'City must be at least 2 characters long';
  }
  
  // Validate state
  if (!data.state || data.state.trim().length < 2) {
    errors.state = 'State must be at least 2 characters long';
  }
  
  // Validate contact
  if (!validatePhone(data.contact)) {
    errors.contact = 'Please enter a valid phone number (10-15 digits)';
  }
  
  // Validate email
  if (!validateEmail(data.email_id)) {
    errors.email_id = 'Please enter a valid email address';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
