const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email) {
  return typeof email === 'string' && emailRegex.test(email);
}

export function validateAge(age) {
  return Number.isInteger(age) && age >= 0 && age <= 120;
}

export function validateName(name) {
  return typeof name === 'string' && name.trim().length > 0;
}

