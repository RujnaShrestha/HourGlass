import { Link } from "react-router-dom";
import Container from "../components/layout/Container.jsx";
import Button from "../components/ui/Button.jsx";

export default function Forbidden() {
    return (
        <Container className="py-16 text-center sm:py-24">
            <p className="text-6xl font-medium text-ink">403</p>
            <h1 className="mt-4 text-2xl font-medium text-ink">Access denied</h1>
            <p className="mt-2 text-ink-soft">
                Your account does not have permission to open this page.
            </p>
            <div className="mt-8 flex justify-center">
                <Button as={Link} to="/dashboard">
                    Back to dashboard
                </Button>
            </div>
        </Container>
    );
}
