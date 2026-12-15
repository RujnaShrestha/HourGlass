import { Outlet } from "react-router-dom";
import Forbidden from "../pages/Forbidden.jsx";
import { useAuth } from "../hooks/useAuth.js";

export default function RoleRoute({ roles }) {
    const { user } = useAuth();

    if (!user || !roles.includes(user.role)) {
        return <Forbidden />;
    }

    return <Outlet />;
}
