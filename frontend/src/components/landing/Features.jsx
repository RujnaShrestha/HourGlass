import Container from "../layout/Container.jsx";
import FeatureCard from "./FeatureCard.jsx";

const features = [
    {
        number: "01",
        badgeClass: "bg-lavender",
        title: "Pomodoro timer",
        text: "Focus in short bursts, with real breaks to recharge.",
    },
    {
        number: "02",
        badgeClass: "bg-rose",
        title: "Active recall",
        text: "Practice remembering ideas to make them stick.",
    },
    {
        number: "03",
        badgeClass: "bg-sage",
        title: "Spaced repetition",
        text: "Review ideas at the right time and keep more.",
    },
];

export default function Features() {
    return (
        <section id="features" className="py-8 sm:py-10">
            <Container>
                <p className="text-[11px] font-medium uppercase tracking-wide text-ink-soft">
                    The Hourglass toolkit
                </p>
                <h2 className="mt-2 text-2xl font-medium text-ink sm:text-3xl">Find your focus flow</h2>
                <p className="mt-1 text-sm text-ink-soft">
                    Small, useful tools that make studying feel a little more manageable.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    {features.map((feature) => (
                        <FeatureCard key={feature.number} {...feature} />
                    ))}
                </div>
            </Container>
        </section>
    );
}
