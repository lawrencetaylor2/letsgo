"use client";

import { useActionState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { type MagicLinkResult, sendMagicLink } from "./actions";
import { getRedirectErrorMessage } from "./errors";
import { redirectToGoogleLogin } from "@/lib/auth";

// ─── Sub-components ───────────────────────────────────────────────────────────

const LogoMark = () => (
    <div
        style={{
            width: 36,
            height: 36,
            borderRadius: 9,
            background: "rgba(255,255,255,0.25)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
        }}
    >
        <span
            style={{
                fontFamily: "var(--font-display)",
                fontSize: 15,
                color: "#fff",
                letterSpacing: "0.02em",
            }}
        >
            LG
        </span>
    </div>
);

const GoogleIcon = () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
        <path
            d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"
            fill="#4285F4"
        />
        <path
            d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"
            fill="#34A853"
        />
        <path
            d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
            fill="#FBBC05"
        />
        <path
            d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
            fill="#EA4335"
        />
    </svg>
);

const AppleIcon = () => (
    <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="currentColor"
        aria-hidden
    >
        <path d="M14.26 9.57c-.02-2.14 1.75-3.17 1.83-3.22-1-1.46-2.55-1.66-3.1-1.68-1.32-.13-2.58.78-3.25.78-.67 0-1.7-.76-2.8-.74-1.44.02-2.77.84-3.51 2.13-1.5 2.6-.38 6.45 1.07 8.56.72 1.03 1.57 2.19 2.69 2.15 1.08-.04 1.49-.7 2.79-.7 1.3 0 1.67.7 2.81.68 1.16-.02 1.9-1.05 2.6-2.09.83-1.19 1.17-2.35 1.19-2.41-.03-.01-2.3-.88-2.32-3.46zM12.08 3.1C12.65 2.42 13.04 1.48 12.93.52c-.82.04-1.82.55-2.41 1.22-.52.6-.98 1.57-.86 2.5.91.07 1.84-.46 2.42-1.14z" />
    </svg>
);

// ─── Initial state ─────────────────────────────────────────────────────────────

const initialState: MagicLinkResult | null = null;

// ─── Main component ────────────────────────────────────────────────────────────

export default function SignInForm() {
    /**
     * useActionState wires the server action into React's form pipeline.
     * - `state`   → the last MagicLinkResult (or null on first render)
     * - `action`  → the wrapped action to pass to <form action={…}>
     * - `pending` → true while the server round-trip is in flight
     */
    const [state, action, pending] = useActionState<
        MagicLinkResult | null,
        FormData
    >(sendMagicLink, initialState);

    const success = state?.success === true;
    const actionError = state?.success === false ? state.errorMessage : null;
    const submittedEmail = state?.success === true ? state.email : "";

    const router = useRouter();
    const searchParams = useSearchParams();
    const redirectErrorCode = searchParams.get("error");
    const redirectError = getRedirectErrorMessage(redirectErrorCode);

    const error = actionError ?? redirectError;

    return (
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
            {/* ── Left: Brand panel ── */}
            <div
                className="hidden md:flex flex-col justify-between relative overflow-hidden"
                style={{
                    background:
                        "linear-gradient(155deg,#FF4D1C 0%,#FFB020 100%)",
                    padding: 48,
                }}
            >
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage:
                            "repeating-linear-gradient(135deg,rgba(255,255,255,0.06) 0px,rgba(255,255,255,0.06) 1px,transparent 1px,transparent 20px)",
                    }}
                />
                <div
                    className="absolute rounded-full"
                    style={{
                        bottom: -120,
                        right: -120,
                        width: 480,
                        height: 480,
                        background: "rgba(255,255,255,0.08)",
                    }}
                />
                <Link href="/">
                    <div className="relative z-[1] flex items-center gap-2.5">
                        <LogoMark />
                        <span className="font-display text-[22px] text-white tracking-[0.04em]">
                            LET&apos;S GO!
                        </span>
                    </div>
                </Link>
                <div
                    className="relative z-[1]"
                    style={{ animation: "fadeUp 0.7s ease 0.1s both" }}
                >
                    <h1
                        className="font-display text-white mb-5"
                        style={{
                            fontSize: "clamp(48px,5vw,72px)",
                            lineHeight: 0.95,
                            letterSpacing: "0.02em",
                        }}
                    >
                        YOUR CREW
                        <br />
                        <span style={{ color: "rgba(255,255,255,0.55)" }}>
                            AWAITS.
                        </span>
                    </h1>
                    <p
                        style={{
                            fontSize: 16,
                            lineHeight: 1.6,
                            color: "rgba(255,255,255,0.75)",
                            maxWidth: 340,
                        }}
                    >
                        Jump back into your adventures. Your group is waiting
                        for you.
                    </p>
                </div>

                <div
                    className="relative z-[1]"
                    style={{ animation: "fadeUp 0.7s ease 0.2s both" }}
                >
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "1.2fr 1fr",
                            gridTemplateRows: "120px 90px",
                            gap: 8,
                            marginBottom: 12,
                        }}
                    >
                        {[
                            {
                                icon: "🏖",
                                label: "Bali · 12 people",
                                row: "1 / 3",
                                size: 40,
                            },
                            {
                                icon: "🏔",
                                label: "Patagonia",
                                row: undefined,
                                size: 28,
                            },
                            {
                                icon: "🗼",
                                label: "Tokyo · 8 crew",
                                row: undefined,
                                size: 24,
                            },
                        ].map((card, i) => (
                            <div
                                key={i}
                                style={{
                                    gridRow: card.row,
                                    borderRadius: 14,
                                    overflow: "hidden",
                                    position: "relative",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    background:
                                        i === 0
                                            ? "linear-gradient(160deg,rgba(255,255,255,0.20),rgba(255,255,255,0.10))"
                                            : i === 1
                                              ? "linear-gradient(160deg,rgba(255,255,255,0.15),rgba(255,255,255,0.08))"
                                              : "linear-gradient(160deg,rgba(255,255,255,0.12),rgba(255,255,255,0.06))",
                                }}
                            >
                                <span
                                    style={{
                                        fontSize: card.size,
                                        opacity: 0.5,
                                        filter: "blur(0.5px)",
                                    }}
                                >
                                    {card.icon}
                                </span>
                                <span
                                    style={{
                                        position: "absolute",
                                        bottom: 10,
                                        left: 12,
                                        fontSize: 11,
                                        fontWeight: 700,
                                        color: "rgba(255,255,255,0.9)",
                                        letterSpacing: "0.04em",
                                    }}
                                >
                                    {card.label}
                                </span>
                            </div>
                        ))}
                    </div>
                    <p
                        style={{
                            fontSize: 12,
                            color: "rgba(255,255,255,0.5)",
                            fontWeight: 500,
                            letterSpacing: "0.04em",
                        }}
                    >
                        12,400+ groups adventuring
                    </p>
                </div>
            </div>

            {/* ── Right: Form panel ── */}
            <div className="flex flex-col items-center justify-center relative px-6 py-10 md:px-16 md:py-12">
                <div
                    className="pointer-events-none absolute"
                    style={{
                        top: -100,
                        right: -100,
                        width: 400,
                        height: 400,
                        borderRadius: "50%",
                        background:
                            "radial-gradient(circle,rgba(255,176,32,0.10) 0%,transparent 70%)",
                    }}
                />

                <div
                    className="w-full relative z-[1]"
                    style={{
                        maxWidth: 380,
                        animation: "fadeUp 0.6s ease both",
                    }}
                >
                    {success ? (
                        /* ── Success state ── */
                        <div
                            className="flex flex-col items-center text-center"
                            style={{
                                padding: "40px 24px",
                                borderRadius: 20,
                                background: "#FFFFFF",
                                border: "1.5px solid rgba(0,191,165,0.3)",
                                boxShadow: "0 8px 32px rgba(0,191,165,0.12)",
                            }}
                        >
                            <div
                                className="flex items-center justify-center text-[28px] mb-5"
                                style={{
                                    width: 64,
                                    height: 64,
                                    borderRadius: "50%",
                                    background:
                                        "linear-gradient(135deg,rgba(0,191,165,0.15),rgba(0,191,165,0.25))",
                                    border: "2px solid rgba(0,191,165,0.3)",
                                }}
                            >
                                ✉️
                            </div>
                            <h3
                                className="font-display text-text mb-2.5"
                                style={{
                                    fontSize: 28,
                                    letterSpacing: "0.03em",
                                }}
                            >
                                CHECK YOUR INBOX
                            </h3>
                            <p
                                className="text-sm leading-relaxed"
                                style={{
                                    color: "rgba(26,10,0,0.45)",
                                    maxWidth: 280,
                                }}
                            >
                                We sent a magic link to{" "}
                                <strong className="text-text font-semibold">
                                    {submittedEmail}
                                </strong>
                                . Click it to sign in — it expires in 15
                                minutes.
                            </p>
                            {/*
                             * To "reset", link back to the same page so the server
                             * component re-renders with a fresh (null) state.
                             */}
                            <Link
                                href="/signIn"
                                className="back-btn mt-6 text-sm bg-transparent border-0"
                                style={{
                                    color: "rgba(26,10,0,0.45)",
                                    cursor: "pointer",
                                }}
                            >
                                ← Try a different email
                            </Link>
                        </div>
                    ) : (
                        /* ── Sign-in form ── */
                        <>
                            <div
                                className="inline-flex items-center gap-1.5 mb-6 text-coral"
                                style={{
                                    padding: "5px 14px",
                                    borderRadius: 100,
                                    border: "1px solid rgba(255,77,28,0.30)",
                                    background: "rgba(255,77,28,0.07)",
                                    fontSize: 11,
                                    fontWeight: 600,
                                    letterSpacing: "0.07em",
                                }}
                            >
                                <span className="w-[5px] h-[5px] rounded-full bg-coral" />
                                WELCOME BACK
                            </div>

                            <h2
                                className="font-display text-text mb-2"
                                style={{
                                    fontSize: 38,
                                    letterSpacing: "0.02em",
                                    lineHeight: 1,
                                }}
                            >
                                SIGN IN
                            </h2>
                            <p
                                className="mb-9 leading-[1.5]"
                                style={{
                                    fontSize: 15,
                                    color: "rgba(26,10,0,0.45)",
                                }}
                            >
                                Enter your email or username and we&apos;ll send
                                you a magic link — no password needed.
                            </p>

                            {/* Error banner */}
                            {error && (
                                <div
                                    className="flex items-center gap-2 mb-4 text-coral"
                                    style={{
                                        padding: "10px 14px",
                                        borderRadius: 10,
                                        background: "rgba(255,77,28,0.08)",
                                        border: "1px solid rgba(255,77,28,0.20)",
                                        fontSize: 13,
                                        fontWeight: 500,
                                    }}
                                >
                                    <svg
                                        width="14"
                                        height="14"
                                        viewBox="0 0 14 14"
                                        fill="none"
                                        aria-hidden
                                    >
                                        <circle
                                            cx="7"
                                            cy="7"
                                            r="6.25"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                        />
                                        <path
                                            d="M7 4v3.5"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                        />
                                        <circle
                                            cx="7"
                                            cy="10.5"
                                            r="0.75"
                                            fill="currentColor"
                                        />
                                    </svg>
                                    <span>{error}</span>
                                    {!actionError && redirectErrorCode ? (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                router.replace("/signIn")
                                            }
                                            className="ml-auto text-[12px] font-semibold"
                                            style={{
                                                color: "rgba(26,10,0,0.60)",
                                            }}
                                        >
                                            Dismiss
                                        </button>
                                    ) : null}
                                </div>
                            )}

                            {/*
                             * Pass the server action directly to <form action>.
                             * No onSubmit handler, no fetch, no useState for loading —
                             * `pending` from useActionState handles the in-flight state.
                             */}
                            <form action={action} noValidate>
                                <div className="mb-5">
                                    <label
                                        htmlFor="username"
                                        className="block mb-2 text-text"
                                        style={{
                                            fontSize: 13,
                                            fontWeight: 600,
                                            letterSpacing: "0.01em",
                                        }}
                                    >
                                        Email or Username
                                    </label>
                                    <div className="relative">
                                        <span
                                            className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none flex items-center"
                                            style={{
                                                color: "rgba(26,10,0,0.45)",
                                            }}
                                        >
                                            <svg
                                                width="16"
                                                height="16"
                                                viewBox="0 0 16 16"
                                                fill="none"
                                                aria-hidden
                                            >
                                                <rect
                                                    x="1.5"
                                                    y="3.5"
                                                    width="13"
                                                    height="9"
                                                    rx="2"
                                                    stroke="currentColor"
                                                    strokeWidth="1.3"
                                                />
                                                <path
                                                    d="M1.5 5.5L8 9.5L14.5 5.5"
                                                    stroke="currentColor"
                                                    strokeWidth="1.3"
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                        </span>
                                        <input
                                            id="username"
                                            name="username"
                                            type="text"
                                            placeholder="you@email.com or @username"
                                            autoComplete="username email"
                                            autoCapitalize="none"
                                            spellCheck={false}
                                            required
                                            className="input-styled w-full bg-surface text-text"
                                            style={{
                                                padding: "14px 16px 14px 44px",
                                                borderRadius: 14,
                                                border: "1.5px solid rgba(255,77,28,0.14)",
                                                fontSize: 15,
                                            }}
                                        />
                                    </div>
                                </div>

                                <div
                                    className="flex items-start gap-2.5 mb-6"
                                    style={{
                                        padding: "14px 16px",
                                        borderRadius: 12,
                                        background: "rgba(0,191,165,0.08)",
                                        border: "1px solid rgba(0,191,165,0.20)",
                                    }}
                                >
                                    <span className="flex-shrink-0 mt-0.5">
                                        ✨
                                    </span>
                                    <span
                                        style={{
                                            fontSize: 13,
                                            color: "rgba(26,10,0,0.60)",
                                            lineHeight: 1.5,
                                        }}
                                    >
                                        We&apos;ll send a{" "}
                                        <strong
                                            style={{
                                                color: "#00BFA5",
                                                fontWeight: 600,
                                            }}
                                        >
                                            magic link
                                        </strong>{" "}
                                        to your email. Click it to sign in
                                        instantly — no password required.
                                    </span>
                                </div>

                                <button
                                    type="submit"
                                    disabled={pending}
                                    aria-disabled={pending}
                                    className="btn-glow w-full flex items-center justify-center gap-2 text-white font-semibold"
                                    style={{
                                        padding: "15px 24px",
                                        borderRadius: 100,
                                        border: "none",
                                        background:
                                            "linear-gradient(135deg,#FF4D1C 0%,#FFB020 100%)",
                                        fontSize: 15,
                                        letterSpacing: "0.02em",
                                        boxShadow:
                                            "0 4px 16px rgba(255,77,28,0.30)",
                                        cursor: pending
                                            ? "not-allowed"
                                            : "pointer",
                                        opacity: pending ? 0.8 : 1,
                                    }}
                                >
                                    {pending ? (
                                        <>
                                            <svg
                                                width="16"
                                                height="16"
                                                viewBox="0 0 16 16"
                                                fill="none"
                                                style={{
                                                    animation:
                                                        "spin 0.8s linear infinite",
                                                }}
                                                aria-hidden
                                            >
                                                <circle
                                                    cx="8"
                                                    cy="8"
                                                    r="6"
                                                    stroke="rgba(255,255,255,0.35)"
                                                    strokeWidth="2"
                                                />
                                                <path
                                                    d="M8 2a6 6 0 0 1 6 6"
                                                    stroke="white"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            Send magic link
                                            <svg
                                                width="16"
                                                height="16"
                                                viewBox="0 0 16 16"
                                                fill="none"
                                                aria-hidden
                                            >
                                                <path
                                                    d="M3 8h10M9 4l4 4-4 4"
                                                    stroke="white"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </>
                                    )}
                                </button>
                            </form>

                            <div
                                className="flex items-center gap-3 my-6"
                                style={{
                                    color: "rgba(26,10,0,0.45)",
                                    fontSize: 12,
                                    fontWeight: 500,
                                    letterSpacing: "0.04em",
                                }}
                            >
                                <div
                                    className="flex-1 h-px"
                                    style={{
                                        background: "rgba(255,77,28,0.12)",
                                    }}
                                />
                                OR CONTINUE WITH
                                <div
                                    className="flex-1 h-px"
                                    style={{
                                        background: "rgba(255,77,28,0.12)",
                                    }}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-2.5 mb-7">
                                {[
                                    {
                                        label: "Google",
                                        Icon: GoogleIcon,
                                        onClick: redirectToGoogleLogin,
                                    },
                                    {
                                        label: "Apple",
                                        Icon: AppleIcon,
                                        onClick: () =>
                                            alert(
                                                "Apple sign-in would redirect to OAuth flow.",
                                            ),
                                    },
                                ].map(({ label, Icon, onClick }) => (
                                    <button
                                        key={label}
                                        type="button"
                                        className="btn-social flex items-center justify-center gap-2 text-text"
                                        style={{
                                            padding: "12px 16px",
                                            borderRadius: 12,
                                            border: "1.5px solid rgba(255,77,28,0.14)",
                                            background: "#FFFFFF",
                                            fontSize: 13,
                                            fontWeight: 500,
                                            cursor: "pointer",
                                        }}
                                        onClick={onClick}
                                    >
                                        <Icon />
                                        {label}
                                    </button>
                                ))}
                            </div>

                            <div
                                className="text-center"
                                style={{
                                    fontSize: 13,
                                    color: "rgba(26,10,0,0.45)",
                                }}
                            >
                                New here?{" "}
                                <Link
                                    href="#"
                                    className="text-coral font-semibold hover:opacity-75 transition-opacity"
                                >
                                    Create an account
                                </Link>
                                {" · "}
                                <Link
                                    href="/"
                                    className="text-coral font-semibold hover:opacity-75 transition-opacity"
                                >
                                    Back to home
                                </Link>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
