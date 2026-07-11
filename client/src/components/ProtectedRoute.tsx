import { Navigate, Outlet } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function ProtectedRoute() {

    const { user, loading } = useApp();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <h1 className="text-lg">Loading...</h1>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}