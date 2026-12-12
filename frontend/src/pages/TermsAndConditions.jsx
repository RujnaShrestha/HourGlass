import { Link } from "react-router-dom";
import Container from "../components/layout/Container.jsx";
import Button from "../components/ui/Button.jsx";

const sections = [
    {
        number: "01",
        badgeClass: "bg-lavender",
        title: "Agreement & eligibility",
        body: "Using Hourglass means you agree to these terms. You must be able to enter a contract where you live and provide accurate account details.",
    },
    {
        number: "02",
        badgeClass: "bg-rose",
        title: "Accounts & security",
        body: "Keep your sign-in details safe and tell Hourglass about suspected unauthorized access. You are responsible for activity on your account.",
    },
    {
        number: "03",
        badgeClass: "bg-sage",
        title: "Use & your content",
        body: "Use the service lawfully. You keep ownership of your notes and tasks, and allow Hourglass to store and process them to provide Hourglass.",
    },
    {
        number: "04",
        badgeClass: "bg-panel",
        title: "Study tools & availability",
        body: "Hourglass offers study and organization tools, not academic advice or guaranteed results. Features may change or be temporarily unavailable.",
    },
    {
        number: "05",
        badgeClass: "bg-rose",
        title: "Privacy & third parties",
        body: "Personal information is handled under our Privacy Notice. Linked third-party services have their own terms and privacy practices.",
    },
    {
        number: "06",
        badgeClass: "bg-lavender",
        title: "Disclaimers & ending use",
        body: "The service is provided as available. You can stop using it at any time; access may be suspended for material breaches. Mandatory legal rights still apply.",
    },
];

export default function TermsAndConditions() {
    return (
        <div className="min-h-screen bg-cream pb-12 text-ink">
            <Container className="flex min-h-20 items-center justify-between gap-4">
                <Link to="/" aria-label="Hourglass home">
                    <img src="/logo.png" alt="Hourglass" className="h-12 w-auto sm:h-14" />
                </Link>
                <Button as={Link} to="/register">
                    Back to Register
                </Button>
            </Container>

            <main>
                <Container className="mt-6">
                    <h1 className="text-3xl font-medium text-ink sm:text-4xl">Terms &amp; Conditions</h1>
                    <p className="mt-2 text-sm text-ink-soft">
                        A concise guide to using Hourglass, its study tools, and your account.
                    </p>

                    <div className="mt-8 grid gap-4 md:grid-cols-2">
                        {sections.map((section) => (
                            <section
                                key={section.number}
                                className="rounded-2xl bg-terms-card p-5 ring-1 ring-black/5"
                            >
                                <div className="flex items-center gap-3">
                                    <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg text-xs font-medium text-ink ${section.badgeClass}`}>
                                        {section.number}
                                    </span>
                                    <h2 className="text-base font-medium text-ink">{section.title}</h2>
                                </div>
                                <p className="mt-3 text-xs leading-5 text-ink-soft">{section.body}</p>
                            </section>
                        ))}
                    </div>

                    <div className="mt-8 flex justify-center">
                        
                    </div>
                </Container>
            </main>
        </div>
    );
}
