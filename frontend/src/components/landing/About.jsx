import { Link } from "react-router-dom";
import Container from "../layout/Container.jsx";
import Button from "../ui/Button.jsx";

export default function About() {
    return (
        <section id="about" className="py-8 sm:py-10">
            <Container>
                <div className="grid gap-6 rounded-3xl bg-panel p-6 ring-1 ring-black/5 sm:p-8 md:grid-cols-2 md:gap-10">
                    <div>
                        <p className="text-[11px] font-medium uppercase tracking-wide text-ink-soft">
                            About Hourglass
                        </p>
                        <h2 className="mt-3 text-2xl font-medium leading-snug text-ink sm:text-3xl">
                            A little more calm, a lot more focus.
                        </h2>
                    </div>
                    <div>
                        <p className="text-sm leading-6 text-ink">
                            Hourglass brings your study essentials together in one warm, simple space. Set a focus
                            timer, capture a note, and find a learning technique that works for you — without
                            adding more noise to your day.
                        </p>
                        <Button as={Link} to="/register" className="mt-4 min-h-10">
                            Meet Hourglass
                        </Button>
                    </div>
                </div>
            </Container>
        </section>
    );
}
