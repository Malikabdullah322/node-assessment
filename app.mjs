import createUser from './user.mjs';
import { validateName, validateEmail, validateAge } from './validator.mjs';

const userInputs = [
  { name: 'malik abdullah', email: 'malik@example.com', age: 22 },
  { name: 'shahzad', email: 'shahzadexample.com', age: 16 },
];

function validateUser(user) {
  return {
    name: validateName(user.name),
    email: validateEmail(user.email),
    age: validateAge(user.age),
  };
}

function formatValidationResult(validations) {
  return Object.entries(validations)
    .map(([key, isValid]) => `${key}: ${isValid ? 'valid' : 'invalid'}`)
    .join(', ');
}

const users = userInputs.map((input) => {
  const user = createUser(input.name, input.email, input.age);
  const validation = validateUser(input);
  return { user, validation };
});

users.forEach(({ user, validation }) => {
  console.log(user.getDetails());
  console.log(`Is adult? ${user.isAdult() ? 'Yes' : 'No'}`);
  console.log(`Validation -> ${formatValidationResult(validation)}\n`);
});

