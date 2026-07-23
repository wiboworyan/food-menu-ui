import {Navigate} from "react-router-dom";
import {useAuth} from "../hooks/useAuth";
import type {ReactNode} from "react";
import Loading from "./Loading";

interface Props {
    children: ReactNode;
}

export default function ProtectedRoute({children}: Props) {
    const { isAuthenticated, loading } = useAuth();
    if (loading) {
        return <Loading />;
    }
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }
    return <>{children}</>;
}