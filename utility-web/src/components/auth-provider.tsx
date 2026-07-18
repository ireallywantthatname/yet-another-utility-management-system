"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/auth-store";
import { Loader2 } from "lucide-react";

interface AuthProviderProps {
    children: React.ReactNode;
}

const publicRoutes = ["/login"];

export function AuthProvider({ children }: AuthProviderProps) {
    const router = useRouter();
    const pathname = usePathname();
    const { isAuthenticated, isLoading, checkAuth, token } = useAuthStore();
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        const verifyAuth = async () => {
            if (token) {
                await checkAuth();
            } else {
                useAuthStore.setState({ isLoading: false });
            }
            setIsChecking(false);
        };

        verifyAuth();
    }, [token, checkAuth]);

    useEffect(() => {
        if (isChecking || isLoading) return;

        const isPublicRoute = publicRoutes.includes(pathname);

        if (!isAuthenticated && !isPublicRoute) {
            router.push("/login");
        } else if (isAuthenticated && pathname === "/login") {
            router.push("/dashboard");
        }
    }, [isAuthenticated, isLoading, isChecking, pathname, router]);

    // Show loading spinner while checking auth
    if (isChecking || isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    // If on a protected route and not authenticated, don't render children
    const isPublicRoute = publicRoutes.includes(pathname);
    if (!isAuthenticated && !isPublicRoute) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    return <>{children}</>;
}
