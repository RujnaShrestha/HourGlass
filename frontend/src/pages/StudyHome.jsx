import { useState } from "react";
import TitlePanel from "../components/home/TitlePanel.jsx";
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";

export default function StudyHome() {
    const [showTitles, setShowTitles] = useState(false);
    const { isAdmin } = useAuth(); 
    if (isAdmin) return <Navigate to="/dashboard" replace />;
    const now = new Date();
    const day = now.toLocaleDateString("en-US", { weekday: "short" });
    const date = `${day}, ${now.getDate()}/${now.getMonth() + 1}`;
    

    return (
        <section className="flex flex-1 flex-col items-center px-4 pb-28 pt-8 sm:pt-12">
            <p className="text-xl text-ink">{date}</p>

            <p className="mt-2 text-7xl tabular-nums text-black sm:text-8xl lg:text-9xl">0:00:00</p>

            <div className="mt-6">
                {showTitles ? (
                    <TitlePanel />
                ) : (
                    <button
                        type="button"
                        aria-label="Choose a title"
                        onClick={() => setShowTitles(true)}
                        className="rounded-full text-lavender transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                    >
                        <svg aria-hidden="true" viewBox="0 0 80 80" className="size-20">
                            <circle cx="40" cy="40" r="40" fill="currentColor" />
                            <circle cx="40" cy="40" r="30" fill="none" className="stroke-cream" strokeWidth="4" />
                            <path d="M33 27l21 13-21 13z" fill="none" className="stroke-cream" strokeWidth="4" strokeLinejoin="round" />
                        </svg>
                    </button>
                )}
            </div>

            <button type="button" className="fixed bottom-5 left-5 rounded-2xl bg-sage px-3 py-4 text-base font-bold text-ink hover:bg-sage-dark">
                NOTE -IT
            </button>
        </section>
    );
}
