import { Link } from "react-router-dom";
import Container from "../layout/Container.jsx";
import Button from "../ui/Button.jsx";
import girlImage from "../../assets/hourglass-girl.png";

export default function Hero() {
    return (
        <section id="top">
            <Container className="grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-2 lg:gap-16">
                <div>
                    <p className="text-[11px] font-medium uppercase tracking-wide text-ink-soft">
                        Your time, well spent
                    </p>
                    <h1 className="mt-3 text-4xl font-medium leading-tight text-ink sm:text-5xl">
                        Make every study hour count.
                    </h1>
                    <p className="mt-4 max-w-sm text-sm leading-6 text-ink-soft">
                        A calmer way to focus, learn, and make progress — one thoughtful session at a time.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <Button as={Link} to="/register" className="min-w-36">
                            Start studying
                        </Button>
                        <Button as={Link} to="/#features" variant="light" className="min-w-36">
                            Explore features
                        </Button>
                    </div>
                    <p className="mt-4 text-xs text-ink-soft">
                        Plan a session · build a habit · feel the difference
                    </p>
                </div>

                <div className="mx-auto w-full max-w-md lg:mx-0 lg:justify-self-end">
                    <img
                        src={girlImage}
                        alt="Girl studying on her laptop"
                        className="mx-auto h-auto w-full max-w-sm [image-rendering:pixelated]"
                    />
                </div>
            </Container>
        </section>
    );
}
