"use client";

import { useEffect } from "react";
import { useRouter } from "next/router";
import { useAuth } from "@/context/AuthContext";

export default function ProtectedRoute({ children, }: {children: React.ReactNode; }) {
    const {accessToken, isAuthLoading} = useAuth();
    const router = useRouter();

    useEffect (() => {
        if (isAuthLoading && !accessToken){
            router.replace("/login");
        }
    },[isAuthLoading, accessToken, router]);

    if (isAuthLoading || !accessToken){
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-black"/>
            </div>
        )
    }

    return (
        <>
        {children}
        </>
    )
}