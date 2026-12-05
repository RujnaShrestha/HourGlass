const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_REGEX = /^[A-Za-z0-9_]+$/;

export function validateRegister(body) {
  const { username, email, password } = body ?? {};

  if (
    typeof username !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return "Username, email and password are required";
  }
  const name = username.trim();
  if (name.length < 3 || name.length > 30) {
    return "Username must be 3 to 30 characters";
  }
  if (!USERNAME_REGEX.test(name)) {
    return "Username can only contain letters, numbers and underscores";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    // bcrypt only uses the first 72 bytes
    return "Password must be at most 72 characters";
  }
  return null;
}

export function validateLogin(body) {
  const { username, password } = body ?? {};

  if (
    typeof username !== "string" ||
    typeof password !== "string" ||
    !username.trim() ||
    !password
  ) {
    return "Username and password are required";
  }
  return null;
}
