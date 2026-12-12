import Container from "../components/layout/Container.jsx";
import Card from "../components/ui/Card.jsx";
import { useAuth } from "../hooks/useAuth.js";

export default function Dashboard() {
    const { user } = useAuth();
    const created = new Date(user.created_at);

    return (
        <Container className="py-10 sm:py-16">
            <h1 className="text-2xl font-medium text-ink sm:text-3xl">
                Welcome to Hourglass, {user.username}
            </h1>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <Card className="bg-card">
                    <p className="text-xs text-ink-soft">Username</p>
                    <p className="mt-1 text-lg text-ink">{user.username}</p>
                </Card>
                <Card className="bg-card">
                    <p className="text-xs text-ink-soft">Role</p>
                    <p className="mt-1 text-lg capitalize text-ink">{user.role}</p>
                </Card>
                <Card className="bg-card">
                    <p className="text-xs text-ink-soft">Member since</p>
                    <p className="mt-1 text-lg text-ink">
                        {created.toLocaleDateString("en-US")} {created.toLocaleTimeString("en-US")}
                    </p>
                </Card>
            </div>
        </Container>
    );
}
