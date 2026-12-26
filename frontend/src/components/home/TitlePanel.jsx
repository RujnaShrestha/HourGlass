import { useEffect, useState } from "react";
import { createTitle, deleteTitle, getTitles } from "../../api/titles.js";

export default function TitlePanel() {
    const [titles, setTitles] = useState([]);
    const [name, setName] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        getTitles()
            .then((data) => setTitles(data))
            .catch((err) => setError(err.message));
    }, []);

    async function handleAdd(event) {
        event.preventDefault();
        if (!name.trim()) return; 
        setError("");
        try {
            const created = await createTitle(name.trim());
            setTitles((current) => [...current, created]);
            setName("");
        } catch (err) {
            setError(err.message);
        }
    }

    async function handleDelete(id) {
        setError("");
        try {
            await deleteTitle(id);
            setTitles((current) => current.filter((title) => title.id !== id));
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <div className="w-64 rounded-2xl bg-panel p-3">
            {/* Press Enter to add a title */}
            <form onSubmit={handleAdd} className="flex items-center gap-2">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                    <path d="M4 20l1-5L16 4a2.1 2.1 0 0 1 3 3L8 18z" />
                </svg>
                <input
                    aria-label="Add title"
                    placeholder="Add Title"
                    value={name}
                    maxLength={40}
                    autoFocus
                    onChange={(event) => setName(event.target.value)}
                    className="w-36 rounded-full bg-light px-3 py-1 text-sm text-ink outline-none placeholder:text-ink focus:ring-2 focus:ring-lavender"
                />
            </form>

            {error && (
                <p role="alert" className="mt-2 px-1 text-xs text-red-800">
                    {error}
                </p>
            )}

            <ul className="mt-2 max-h-44 overflow-y-auto">
                {titles.map((title) => (
                    <li key={title.id} className="flex items-center gap-3 py-1">
                      
                        <button type="button" aria-label={`Start ${title.name}`} className="shrink-0 text-ink-soft/50 hover:text-ink">
                            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M10 8l6 4-6 4z" />
                            </svg>
                        </button>
                        <span className="min-w-0 flex-1 truncate pl-2 text-sm italic text-ink">{title.name}</span>
                        <button type="button" aria-label={`Delete ${title.name}`} onClick={() => handleDelete(title.id)} className="shrink-0 pr-2 text-wine hover:opacity-70">
                            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 7h16M10 3h4M6 7l1 14h10l1-14" />
                            </svg>
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}