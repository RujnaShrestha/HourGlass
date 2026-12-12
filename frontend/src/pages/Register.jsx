import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Alert from "../components/ui/Alert.jsx";
import AuthCard from "../components/ui/AuthCard.jsx";
import Input from "../components/ui/Input.jsx";
import PasswordInput from "../components/ui/PasswordInput.jsx";
import Button from "../components/ui/Button.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { validateRegister } from "../utils/validators.js";

export default function Register() {
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        agreedToTerms: false,
    });
    const [errors, setErrors] = useState({});
    const [notice, setNotice] = useState("");
    const [serverError, setServerError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    function handleChange(event) {
        const { name, value, type, checked } = event.target;
        setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
        setErrors((current) => ({ ...current, [name]: undefined }));
        setNotice("");
        setServerError("");
    }

    async function handleSubmit(event) {
        event.preventDefault();
        const nextErrors = validateRegister(form);
        setErrors(nextErrors);
        setNotice("");
        setServerError("");

        if (Object.keys(nextErrors).length > 0) return;

        setSubmitting(true);
        try {
            await register({
                username: form.username.trim(),
                email: form.email.trim(),
                password: form.password,
            });
            navigate("/login", { state: { registered: true } });
        } catch (error) {
            setServerError(error.message);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <AuthCard subtitle="Sign-up">
            {serverError && (
                <div className="mb-3">
                    <Alert>{serverError}</Alert>
                </div>
            )}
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
                <Input
                    id="email"
                    name="email"
                    type="email"
                    label="E-mail Address"
                    placeholder="Enter your mail address"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    error={errors.email}
                />
                <PasswordInput
                    id="password"
                    name="password"
                    label="Password"
                    placeholder="Enter your password"
                    autoComplete="new-password"
                    value={form.password}
                    onChange={handleChange}
                    error={errors.password}
                />

                <div>
                    <div className="flex items-center gap-2 text-xs text-ink-soft">
                        <input
                            id="agreedToTerms"
                            name="agreedToTerms"
                            type="checkbox"
                            checked={form.agreedToTerms}
                            onChange={handleChange}
                            aria-invalid={Boolean(errors.agreedToTerms)}
                            aria-describedby={errors.agreedToTerms ? "agreedToTerms-error" : undefined}
                            className="size-5 shrink-0 cursor-pointer accent-ink"
                        />
                        <label htmlFor="agreedToTerms" className="cursor-pointer">
                            I Agree with the
                        </label>
                        <Link to="/terms-and-conditions" className="font-medium text-link hover:underline">
                            Terms of Use
                        </Link>
                    </div>
                    {errors.agreedToTerms && (
                        <p id="agreedToTerms-error" className="mt-1 px-1 text-xs text-red-800">
                            {errors.agreedToTerms}
                        </p>
                    )}
                </div>

                <Button type="submit" variant="field" disabled={submitting} className="mx-auto mt-1 min-w-36 text-lg">
                    {submitting ? "Creating account..." : "Register"}
                </Button>
            </form>

            <p className="mt-4 text-center text-xs text-ink-soft">
                Already have an account?{" "}
                <Link to="/login" className="font-medium text-link hover:underline">
                    Login
                </Link>
            </p>
        </AuthCard>
    );
}
