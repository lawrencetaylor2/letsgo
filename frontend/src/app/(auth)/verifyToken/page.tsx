"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";

export default function VerifyTokenPage() {
    const searchParams = useSearchParams();
    const token = searchParams.get("token");
    const hasVerified = useRef(false);
    useEffect(() => {
        if (hasVerified.current) return;
        hasVerified.current = true;
        if (!token) {
            window.location.href = "/signIn?error=missing_token";
            return;
        }

        async function verify() {
            try {
                const res = await fetch(`/magic-link/verify`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded",
                    },
                    // Use URLSearchParams to store the token in the 'ott' property
                    body: new URLSearchParams({ token }),
                    credentials: "include", // sends session cookies
                    redirect: "follow",
                });
                const jsondata = await res.json;
                console.log(res);
                console.log(jsondata);
                if (res.ok || res.redirected) {
                    // Gateway completed the OAuth2 flow, redirect to app
                    window.location.href = res.url || "/";
                } else {
                    window.location.href = `/signIn?error=invalid_token`;
                }
            } catch {
                window.location.href = "/signIn?error=verify_failed";
            }
        }

        verify();
    }, [token]);

    return (
        <div
            style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",
            }}
        >
            <p>Verifying your magic link…</p>
        </div>
    );
}
