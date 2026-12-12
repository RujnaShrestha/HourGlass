import { Link, Outlet } from "react-router-dom";


export default function AuthLayout() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-cream px-4 py-10 text-ink">
            <main className="grid w-full max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-12">
                <div className="flex flex-col items-center gap-3 text-center">
                    <Link to="/" aria-label="Back to Hourglass home">
                        <img src="/logo.png" alt="Hourglass" className="h-36 w-auto sm:h-48 md:h-56" />
                    </Link>
                    <p className="text-lg text-ink">Let’s lock in….Shall we?</p>
                </div>
                <div className="flex justify-center md:justify-start">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
