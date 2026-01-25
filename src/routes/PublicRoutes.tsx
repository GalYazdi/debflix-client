import { UseAuth } from "@/hooks/UseAuth"
import { Navigate, Outlet } from "react-router-dom"

export const PublicRoutes = () => {
    const { isAuthenticated} = UseAuth();

    if (isAuthenticated) {
        return <Navigate to="/" replace />
    }

    return <Outlet />
}