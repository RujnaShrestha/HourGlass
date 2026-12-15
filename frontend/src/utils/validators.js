const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_REGEX = /^[A-Za-z0-9_]+$/;

// Form checks for the Login and Register pages.
// Each function returns an object of errors; an empty object means everything is fine.
export function validateLogin({ username = "", password = "" }) {
    const errors = {};

    if (!username.trim()) {
        errors.username = "Username is required";
    }

    if (!password) {
        errors.password = "Password is required";
    }

    return errors;
}

export function validateRegister({
    username = "",
    email = "",
    password = "",
    agreedToTerms = false,
}) {
    const errors = {};

    if (username.trim().length < 3) {
        errors.username = "Username must be at least 3 characters";
    } else if (username.trim().length > 30) {
        errors.username = "Username must be at most 30 characters";
    } else if (!USERNAME_REGEX.test(username.trim())) {
        errors.username = "Username can only use letters, numbers and underscores";
    }

    if (!email.trim()) {
        errors.email = "Email is required";
    } else if (!EMAIL_REGEX.test(email.trim())) {
        errors.email = "Enter a valid email address";
    }

    if (password.length < 8) {
        errors.password = "Password must be at least 8 characters";
    } else if (password.length > 72) {
        errors.password = "Password must be at most 72 characters";
    }

    if (!agreedToTerms) {
        errors.agreedToTerms = "You must agree to the Terms of Use";
    }

    return errors;
}


export function validateUser({ username = "", email = "", password = "", role = "" }, { passwordRequired }) {
    const errors = {};

    if (username.trim().length < 3) {
        errors.username = "Username must be at least 3 characters";
    } else if (username.trim().length > 30) {
        errors.username = "Username must be at most 30 characters";
    } else if (!USERNAME_REGEX.test(username.trim())) {
        errors.username = "Username can only use letters, numbers and underscores";
    }

    if (!email.trim()) {
        errors.email = "Email is required";
    } else if (!EMAIL_REGEX.test(email.trim())) {
        errors.email = "Enter a valid email address";
    }

    if (!["admin", "student"].includes(role)) {
        errors.role = "Choose a role";
    }

    if (passwordRequired || password) {
        if (password.length < 8) {
            errors.password = "Password must be at least 8 characters";
        } else if (password.length > 72) {
            errors.password = "Password must be at most 72 characters";
        }
    }

    return errors;
}
