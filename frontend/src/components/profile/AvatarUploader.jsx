import { useState } from "react";
import Alert from "../ui/Alert.jsx";
import Button from "../ui/Button.jsx";
import Input from "../ui/Input.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { removeAvatar, updateUsername, uploadAvatar } from "../../api/profile.js";

export default function AvatarUploader() {
    const { user, updateUser } = useAuth();
    const [open, setOpen] = useState(false);
    const [name, setName] = useState("");
    const [file, setFile] = useState(null);
    const [error, setError] = useState("");

    function openForm() {
        setName(user.username); 
        setFile(null);
        setError("");
        setOpen(true);
    }

 
    async function handleSave() {
        setError("");
        try {
            if (name.trim() !== user.username) {
                const data = await updateUsername(name.trim());
                updateUser(data.user);
            }
            if (file) {
                const form = new FormData();
                form.append("avatar", file);
                const data = await uploadAvatar(form);
                updateUser(data.user);
            }
            setOpen(false);
        } catch (err) {
            setError(err.message);
        }
    }

    async function handleRemove() {
        setError("");
        try {
            const data = await removeAvatar();
            updateUser(data.user);
        } catch (err) {
            setError(err.message);
        }
    }

    if (!open) {
        return <Button className="mt-3 w-full" onClick={openForm}>Edit ID</Button>;
    }

    return (
        <div className="mt-3 flex flex-col gap-3 rounded-2xl bg-light p-4">
            {error && <Alert>{error}</Alert>}
            <Input id="edit-name" label="Name" value={name} maxLength={30} onChange={(e) => setName(e.target.value)} />
            <p className="text-xs text-ink-soft">Picture: JPG, PNG or WebP, up to 2 MB.</p>
            <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => setFile(e.target.files[0])}
                className="text-xs"
            />
            <Button onClick={handleSave}>Save changes</Button>
            {user.avatar_path && <Button variant="field" onClick={handleRemove}>Remove picture</Button>}
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
        </div>
    );
}