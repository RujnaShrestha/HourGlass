import { useEffect } from "react";
import {BrowserRouter,Navigate,Route,Routes,useLocation,} from "react-router-dom";

import Layout from "./components/layout/Layout.jsx";
import DashboardLayout from "./components/layout/DashboardLayout.jsx";
import AuthLayout from "./components/layout/AuthLayout.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import TermsAndConditions from "./pages/TermsAndConditions.jsx";
import NotFound from "./pages/NotFound.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import StudyHome from "./pages/StudyHome.jsx";
import GuestRoute from "./routes/GuestRoute.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import RoleRoute from "./routes/RoleRoute.jsx";
import AdminUsers from "./pages/AdminUsers.jsx";

function ScrollToTop() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (!hash) {
            window.scrollTo({ top: 0, behavior: "auto" });
            return undefined;
        }

        const frameId = window.requestAnimationFrame(() => {
            document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        });

        return () => window.cancelAnimationFrame(frameId);
    }, [pathname, hash]);

    return null;
}

export default function App() {
    return (
        <BrowserRouter>
            <ScrollToTop />
                <Routes>
                    <Route element={<Layout />}>
                        <Route path="/" element={<Home />} />
                        <Route path="/not-found" element={<NotFound />} />
                    </Route>
                    <Route element={<DashboardLayout />}>
                        <Route path="/home" element={<StudyHome />} />
                    </Route>
                    <Route element={<ProtectedRoute />}>
                        <Route element={<DashboardLayout />}>
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route element={<RoleRoute roles={["admin"]} />}>
                                <Route path="/admin/users" element={<AdminUsers />} />
                            </Route>
                        </Route>
                    </Route>
                    <Route element={<AuthLayout />}>
                        <Route element={<GuestRoute />}>
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                        </Route>
                    </Route>
                    <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
                    <Route path="*" element={<Navigate to="/not-found" replace />} />
                </Routes>
        </BrowserRouter>
    );
}
