export interface ValidationError {
  field: string;
  message: string;
}

export interface SignUpData {
  firstName: string;
  middleName?: string;
  lastName: string;
  userName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  password: string;
  confirmPassword: string;
  clubId?: string;
}

// Email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Phone validation regex (supports international format)
const PHONE_REGEX = /^\+?[1-9]\d{1,14}$/;

// Password validation: at least 8 characters, 1 uppercase, 1 lowercase, 1 number
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;

// Date validation: YYYY-MM-DD format
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export function validateEmail(email: string): boolean {
  if (!email || typeof email !== 'string') return false;
  return EMAIL_REGEX.test(email.trim());
}

export function validatePhone(phone: string): boolean {
  if (!phone || typeof phone !== 'string') return false;
  // Remove spaces and dashes for validation
  const cleaned = phone.replace(/[\s-]/g, '');
  return PHONE_REGEX.test(cleaned);
}

export function validatePassword(password: string): boolean {
  if (!password || typeof password !== 'string') return false;
  return PASSWORD_REGEX.test(password);
}

export function validateDate(date: string): boolean {
  if (!date || typeof date !== 'string') return false;
  if (!DATE_REGEX.test(date)) return false;
  
  const parsedDate = new Date(date);
  const today = new Date();
  const minDate = new Date('1900-01-01');
  
  // Check if date is valid and within reasonable range
  return parsedDate instanceof Date && 
         !isNaN(parsedDate.getTime()) &&
         parsedDate >= minDate &&
         parsedDate <= today;
}

export function validateName(name: string): boolean {
  if (!name || typeof name !== 'string') return false;
  const trimmed = name.trim();
  return trimmed.length >= 2 && trimmed.length <= 50;
}

export function validateUserName(userName: string): boolean {
  if (!userName || typeof userName !== 'string') return false;
  const trimmed = userName.trim();
  // Username: 3-20 characters, alphanumeric and underscores only
  return /^[a-zA-Z0-9_]{3,20}$/.test(trimmed);
}

export function validateSignUpData(data: SignUpData): ValidationError[] {
  const errors: ValidationError[] = [];

  // First Name validation
  if (!data.firstName || typeof data.firstName !== 'string') {
    errors.push({ field: 'firstName', message: 'First name is required' });
  } else if (!validateName(data.firstName)) {
    errors.push({ field: 'firstName', message: 'First name must be between 2 and 50 characters' });
  }

  // Last Name validation
  if (!data.lastName || typeof data.lastName !== 'string') {
    errors.push({ field: 'lastName', message: 'Last name is required' });
  } else if (!validateName(data.lastName)) {
    errors.push({ field: 'lastName', message: 'Last name must be between 2 and 50 characters' });
  }

  // Middle Name validation (optional)
  if (data.middleName && typeof data.middleName === 'string' && !validateName(data.middleName)) {
    errors.push({ field: 'middleName', message: 'Middle name must be between 2 and 50 characters' });
  }

  // Username validation
  if (!data.userName || typeof data.userName !== 'string') {
    errors.push({ field: 'userName', message: 'Username is required' });
  } else if (!validateUserName(data.userName)) {
    errors.push({ field: 'userName', message: 'Username must be 3-20 characters and contain only letters, numbers, and underscores' });
  }

  // Email validation
  if (!data.email || typeof data.email !== 'string') {
    errors.push({ field: 'email', message: 'Email is required' });
  } else if (!validateEmail(data.email)) {
    errors.push({ field: 'email', message: 'Please enter a valid email address' });
  }

  // Phone validation
  if (!data.phone || typeof data.phone !== 'string') {
    errors.push({ field: 'phone', message: 'Phone number is required' });
  } else if (!validatePhone(data.phone)) {
    errors.push({ field: 'phone', message: 'Please enter a valid phone number (international format)' });
  }

  // Date of Birth validation
  if (!data.dateOfBirth || typeof data.dateOfBirth !== 'string') {
    errors.push({ field: 'dateOfBirth', message: 'Date of birth is required' });
  } else if (!validateDate(data.dateOfBirth)) {
    errors.push({ field: 'dateOfBirth', message: 'Please enter a valid date of birth (YYYY-MM-DD)' });
  }

  // Password validation
  if (!data.password || typeof data.password !== 'string') {
    errors.push({ field: 'password', message: 'Password is required' });
  } else if (!validatePassword(data.password)) {
    errors.push({ 
      field: 'password', 
      message: 'Password must be at least 8 characters with uppercase, lowercase, and a number' 
    });
  }

  // Confirm Password validation
  if (!data.confirmPassword || typeof data.confirmPassword !== 'string') {
    errors.push({ field: 'confirmPassword', message: 'Please confirm your password' });
  } else if (data.password !== data.confirmPassword) {
    errors.push({ field: 'confirmPassword', message: 'Passwords do not match' });
  }

  return errors;
}

export function formatValidationErrors(errors: ValidationError[]): string {
  return errors.map(e => `${e.field}: ${e.message}`).join('\n');
}

