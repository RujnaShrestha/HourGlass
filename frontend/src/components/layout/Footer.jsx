import { Link } from "react-router-dom";
import Container from "./Container.jsx";

export default function Footer() {
    return (
        <footer className="py-8">
            <Container className="flex flex-col items-center justify-between gap-3 text-sm text-ink-soft sm:flex-row">
                <div className="flex flex-col items-center gap-1 sm:flex-row sm:gap-8">
                    <p className="font-medium text-ink">Hourglass</p>
                    <p>Let’s lock in… shall we?</p>
                </div>
                <div className="flex gap-5 text-xs">
                    <Link to="/#features" className="hover:text-ink hover:underline">Features</Link>
                    <Link to="/#about" className="hover:text-ink hover:underline">About</Link>
                    <Link to="/terms-and-conditions" className="hover:text-ink hover:underline">Terms</Link>
                </div>
            </Container>
        </footer>
    );
}
