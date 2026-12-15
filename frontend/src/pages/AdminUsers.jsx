import { useEffect, useState } from "react";
import Container from "../components/layout/Container.jsx";
import Card from "../components/ui/Card.jsx";
import Alert from "../components/ui/Alert.jsx";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import PasswordInput from "../components/ui/PasswordInput.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { createUser, deleteUser, getUsers, updateUser } from "../api/users.js";
import { validateUser } from "../utils/validators.js";

const smallButton =
    "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink";

function UserForm({ initial, onSubmit, onCancel }) {
    const isEditing = Boolean(initial);
    const [form, setForm] = useState({
        username: initial?.username ?? "",
        email: initial?.email ?? "",
        password: "",
        role: initial?.role ?? "student",
    });
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
        setErrors((current) => ({ ...current, [name]: undefined }));
        setServerError("");
    }

    async function handleSubmit(event) {
        event.preventDefault();
        const nextErrors = validateUser(form, { passwordRequired: !isEditing });
        setErrors(nextErrors);
        setServerError("");

        if (Object.keys(nextErrors).length > 0) return;

        setSubmitting(true);
        try {
            await onSubmit({
                username: form.username.trim(),
                email: form.email.trim(),
                password: form.password,
                role: form.role,
            });
        } catch (error) {
            setServerError(error.message);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <Card className="mb-6">
            <h2 className="text-lg font-medium text-ink">
                {isEditing ? "Edit user" : "Add a user"}
            </h2>
            <form onSubmit={handleSubmit} noValidate className="mt-4 flex flex-col gap-4">
                <Alert>{serverError}</Alert>
                <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                        id="user-username"
                        name="username"
                        label="Username"
                        placeholder="Enter a username"
                        autoComplete="off"
                        value={form.username}
                        onChange={handleChange}
                        error={errors.username}
                    />
                    <Input
                        id="user-email"
                        name="email"
                        type="email"
                        label="E-mail Address"
                        placeholder="Enter an email address"
                        autoComplete="off"
                        value={form.email}
                        onChange={handleChange}
                        error={errors.email}
                    />
                    <PasswordInput
                        id="user-password"
                        name="password"
                        label={isEditing ? "New password (optional)" : "Password"}
                        placeholder={isEditing ? "Leave empty to keep the current one" : "Enter a password"}
                        autoComplete="new-password"
                        value={form.password}
                        onChange={handleChange}
                        error={errors.password}
                    />
                    <div className="flex flex-col gap-1">
                        <label htmlFor="user-role" className="text-xs font-medium text-ink-soft">
                            Role
                        </label>
                        <select
                            id="user-role"
                            name="role"
                            value={form.role}
                            onChange={handleChange}
                            className="min-h-11 w-full rounded-xl border border-transparent bg-field px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-ink focus:ring-2 focus:ring-lavender"
                        >
                            <option value="student">Student</option>
                            <option value="admin">Admin</option>
                        </select>
                        {errors.role && <p className="px-1 text-xs text-red-800">{errors.role}</p>}
                    </div>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                    <Button type="submit" disabled={submitting}>
                        {submitting ? "Saving..." : isEditing ? "Save changes" : "Add user"}
                    </Button>
                    <Button type="button" variant="light" onClick={onCancel}>
                        Cancel
                    </Button>
                </div>
            </form>
        </Card>
    );
}

export default function AdminUsers() {
    const { user: currentUser } = useAuth();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");
    const [editing, setEditing] = useState(null); 
    const [confirmingId, setConfirmingId] = useState(null);

    useEffect(() => {
        getUsers()
            .then((data) => setUsers(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    function openForm(person = {}) {
        setNotice("");
        setError("");
        setConfirmingId(null);
        setEditing(person);
    }

    async function handleCreate(data) {
        const created = await createUser(data);
        setUsers((current) => [...current, created]);
        setEditing(null);
        setNotice("User added");
    }

    async function handleUpdate(data) {
        const updated = await updateUser(editing.id, data);
        setUsers((current) => current.map((u) => (u.id === updated.id ? updated : u)));
        setEditing(null);
        setNotice("User updated");
    }

    async function handleDelete(person) {
        setNotice("");
        setError("");
        try {
            await deleteUser(person.id);
            setUsers((current) => current.filter((u) => u.id !== person.id));
            setNotice("User deleted");
        } catch (err) {
            setError(err.message);
        } finally {
            setConfirmingId(null);
        }
    }

    const isEditingExisting = Boolean(editing?.id);

    return (
        <Container className="py-10 sm:py-16">
            <div className="mb-4 flex flex-col gap-3">
                <Alert type="success">{notice}</Alert>
                <Alert>{error}</Alert>
            </div>

            {editing && (
                <UserForm
                    key={editing.id ?? "new"}
                    initial={isEditingExisting ? editing : null}
                    onSubmit={isEditingExisting ? handleUpdate : handleCreate}
                    onCancel={() => setEditing(null)}
                />
            )}

            <section className="overflow-hidden rounded-3xl bg-card ring-1 ring-black/5">
                <div className="flex items-center justify-between gap-3 px-5 py-4 sm:px-7">
                    <h1 className="flex items-center gap-3 text-lg font-medium text-ink">
                        Logged-in users
                        <span className="rounded-full bg-mint px-2.5 py-0.5 text-xs text-ink-soft">
                            {users.length}
                        </span>
                    </h1>
                    <button
                        type="button"
                        onClick={() => openForm()}
                        className={`${smallButton} bg-olive px-4 py-2.5 text-white hover:bg-olive/90`}
                    >
                        + Add user
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[34rem] text-left text-sm">
                        <thead className="bg-thead text-ink-soft">
                            <tr>
                                <th className="px-5 py-3 font-medium sm:px-7">Name</th>
                                <th className="px-3 py-3 font-medium">Email</th>
                                <th className="px-3 py-3 font-medium">Role</th>
                                <th className="px-3 py-3 font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading && (
                                <tr>
                                    <td colSpan={4} className="bg-row px-7 py-5 text-ink-soft">
                                        Loading users...
                                    </td>
                                </tr>
                            )}
                            {!loading && users.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="bg-row px-7 py-5 text-ink-soft">
                                        No users found.
                                    </td>
                                </tr>
                            )}
                            {users.map((person, index) => (
                                <tr key={person.id} className={index % 2 === 0 ? "bg-row" : "bg-card"}>
                                    <td className="px-5 py-4 font-medium text-ink sm:px-7">{person.username}</td>
                                    <td className="px-3 py-4 text-ink-soft">{person.email}</td>
                                    <td className="px-3 py-4 capitalize text-ink">{person.role}</td>
                                    <td className="px-3 py-4">
                                        <div className="flex flex-wrap gap-2">
                                            {confirmingId === person.id ? (
                                                <>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(person)}
                                                        className={`${smallButton} bg-blush text-wine hover:bg-rose/40`}
                                                    >
                                                        Yes, delete
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => setConfirmingId(null)}
                                                        className={`${smallButton} border border-black/10 bg-row text-ink hover:bg-white`}
                                                    >
                                                        Cancel
                                                    </button>
                                                </>
                                            ) : (
                                                <>
                                                    <button
                                                        type="button"
                                                        onClick={() => openForm(person)}
                                                        className={`${smallButton} border border-black/10 bg-row text-ink hover:bg-white`}
                                                    >
                                                        Edit
                                                    </button>
                                                    {person.id !== currentUser.id && (
                                                        <button
                                                            type="button"
                                                            onClick={() => setConfirmingId(person.id)}
                                                            className={`${smallButton} bg-blush text-wine hover:bg-rose/40`}
                                                        >
                                                            Delete
                                                        </button>
                                                    )}
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </Container>
    );
}
