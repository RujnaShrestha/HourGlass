import { useState } from "react";
import { Link } from "react-router-dom";

import AuthCard from "../components/ui/AuthCard.jsx";
import Input from "../components/ui/Input.jsx";
import PasswordInput from "../components/ui/PasswordInput.jsx";
import Button from "../components/ui/Button.jsx";
import { validateLogin } from "../utils/validators.js";

export default function Login() {
    const [form, setForm] = useState({ username: "", password: "" });
    const [errors, setErrors] = useState({});
    const [notice, setNotice] = useState("");

    function handleChange(event) {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
        setErrors((current) => ({ ...current, [name]: undefined }));
        setNotice("");
    }

    function handleSubmit(event) {
        event.preventDefault();
        const nextErrors = validateLogin(form);
        setErrors(nextErrors);
        setNotice("");

        if (Object.keys(nextErrors).length > 0) return;

      setNotice("Your details look good. Connecting this form to the backend is part of Sprint 3.");
    }

    return (
        <AuthCard subtitle="Login">
            {notice && (
                <div className="mb-3 rounded-xl bg-white/50 p-3 text-xs text-ink" role="status">
                    {notice}
                </div>
            )}
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
                <Input
                    id="username"
                    name="username"
                    label="Username"
                    placeholder="Enter your username"
                    autoComplete="username"
                    value={form.username}
                    onChange={handleChange}
                    error={errors.username}
                />
                <PasswordInput
                    id="password"
                    name="password"
                    label="Password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    value={form.password}
                    onChange={handleChange}
                    error={errors.password}
                />

                <button
                    type="button"
                    onClick={() => setNotice("Password reset is part of Sprint 3.")}
                    className="self-end text-xs text-ink-soft hover:text-ink hover:underline"
                >
                    Forgot Password?
                </button>

                <Button type="submit" variant="field" className="mx-auto min-w-36 text-lg">
                    Login
                </Button>
            </form>

            <p className="mt-4 text-right text-xs">
                <Link to="/register" className="font-medium text-link hover:underline">
                    Create an account
                </Link>
            </p>
        </AuthCard>
    );
}
