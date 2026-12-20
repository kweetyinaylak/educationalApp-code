// Returns true when the text looks like an email: something@something.something
export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); // regex: no spaces, one @, a dot after it

// Checks the signup form. Returns an object of error messages (empty object = no errors)
export const validateSignup = ({ userName, email, password }) => {
  const errors = {}; // start with no errors
  if (!userName.trim()) errors.userName = "Username is required."; // username empty (spaces removed by trim)
  if (!email.trim()) errors.email = "Email is required."; // email empty
  else if (!isValidEmail(email.trim())) errors.email = "Enter a valid email address."; // email not in correct format
  if (!password) errors.password = "Password is required."; // password empty
  else if (password.length < 6) errors.password = "Password must be at least 6 characters."; // password too short
  return errors; // give the errors back to the screen
};

// Checks the login form (same idea, no username and no length rule)
export const validateLogin = ({ email, password }) => {
  const errors = {}; // start with no errors
  if (!email.trim()) errors.email = "Email is required."; // email empty
  else if (!isValidEmail(email.trim())) errors.email = "Enter a valid email address."; // wrong email format
  if (!password) errors.password = "Password is required."; // password empty
  return errors; // give the errors back to the screen
};

