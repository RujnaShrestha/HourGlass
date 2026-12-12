import { Link } from "react-router-dom";


export default function FeatureCard({ number, badgeClass, title, text }) {
    return (
        <article className="flex flex-col rounded-2xl bg-card p-5 ring-1 ring-black/5">
            <span className={`flex size-9 items-center justify-center rounded-lg text-xs font-medium text-ink ${badgeClass}`}>
                {number}
            </span>
            <h3 className="mt-5 text-lg font-medium text-ink">{title}</h3>
            <p className="mt-2 flex-1 text-xs leading-5 text-ink-soft">{text}</p>
            <Link to="/register" className="mt-4 text-xs font-medium text-ink hover:underline">
                Explore →
            </Link>
        </article>
    );
}
