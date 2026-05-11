"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const FEATURES = [
    {
        icon: "🗺",
        title: "AI Trip Builder",
        desc: "Answer 5 quick questions and get full adventure itineraries crafted for your exact group.",
    },
    {
        icon: "🎒",
        title: "Group Dashboard",
        desc: "Flights, budgets, RSVPs, and day-by-day plans — all in one drag-and-drop workspace.",
    },
    {
        icon: "🙌",
        title: "Everyone In",
        desc: "No more chasing people down. Built-in voting, RSVPs, and split costs keep your whole crew aligned.",
    },
];

const PHOTOS = [
    {
        row: "1 / 3",
        col: "1",
        bg: "linear-gradient(160deg,#FF8C42 0%,#FF4D1C 100%)",
        label: "Bali, Indonesia",
        caption: "18 friends · 10 days",
        icon: "🏄",
        tall: true,
    },
    {
        row: "1",
        col: "2",
        bg: "linear-gradient(160deg,#FFD166 0%,#F4A261 100%)",
        label: "Patagonia",
        caption: "8 people · 14 days",
        icon: "🏔",
        tall: false,
    },
    {
        row: "1",
        col: "3",
        bg: "linear-gradient(160deg,#06D6A0 0%,#00BFA5 100%)",
        label: "Tokyo, Japan",
        caption: "12 friends · 7 days",
        icon: "🌆",
        tall: false,
    },
    {
        row: "2",
        col: "2",
        bg: "linear-gradient(160deg,#9B5DE5 0%,#7B2FBE 100%)",
        label: "Ibiza, Spain",
        caption: "24 crew · 5 days",
        icon: "🎉",
        tall: false,
    },
    {
        row: "2",
        col: "3",
        bg: "linear-gradient(160deg,#0096C7 0%,#0077B6 100%)",
        label: "Greek Islands",
        caption: "16 people · 10 days",
        icon: "⛵",
        tall: false,
    },
];

function LogoMark({ size = 32 }: { size?: number }) {
    return (
        <div
            style={{
                width: size,
                height: size,
                borderRadius: 8,
                background: "linear-gradient(135deg,#FF4D1C 0%,#FFB020 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
            }}
        >
            <span
                style={{ color: "#fff", fontSize: size * 0.4, fontWeight: 700 }}
            >
                LG
            </span>
        </div>
    );
}

export default function LaunchPage() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setVisible(true), 100);
        return () => clearTimeout(t);
    }, []);

    const anim = (delay = 0, yOffset = 20) => ({
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : `translateY(${yOffset}px)`,
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
    });

    return (
        <div className="relative min-h-screen overflow-x-hidden bg-bg text-text">
            {/* ── Background: warm radial gradient + zigzag texture ── */}
            <div className="pointer-events-none fixed inset-0 z-0">
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background:
                            "radial-gradient(ellipse 80% 60% at 70% 5%,rgba(255,176,32,0.28) 0%,transparent 55%), radial-gradient(ellipse 60% 50% at 10% 70%,rgba(255,77,28,0.16) 0%,transparent 50%)",
                    }}
                />
                <svg
                    style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        opacity: 0.05,
                    }}
                    preserveAspectRatio="xMidYMid slice"
                >
                    <defs>
                        <pattern
                            id="zigzag"
                            x="0"
                            y="0"
                            width="40"
                            height="20"
                            patternUnits="userSpaceOnUse"
                        >
                            <polyline
                                points="0,10 10,0 20,10 30,0 40,10"
                                fill="none"
                                stroke="#FF4D1C"
                                strokeWidth="1.5"
                            />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#zigzag)" />
                </svg>
            </div>

            {/* ── Nav ── */}
            <nav
                className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between"
                style={{
                    padding: "20px 48px",
                    background: "rgba(253,250,246,0.9)",
                    backdropFilter: "blur(16px)",
                    borderBottom: "1px solid rgba(255,77,28,0.12)",
                }}
            >
                <Link
                    href="/"
                    className="flex items-center gap-2.5 no-underline"
                    style={{ textDecoration: "none" }}
                >
                    <LogoMark />
                    <span className="font-display text-[22px] tracking-[0.03em] text-text">
                        LET&apos;S GO!
                    </span>
                </Link>
                <div className="flex gap-2">
                    <Link
                        href="/signIn"
                        className="btn-ghost inline-flex items-center px-6 py-2.5 rounded-full text-sm font-semibold text-text"
                        style={{ border: "1.5px solid rgba(255,77,28,0.12)" }}
                    >
                        Sign in
                    </Link>
                    <Link
                        href="/signIn"
                        className="btn-glow inline-flex items-center px-6 py-2.5 rounded-full text-sm font-semibold text-white"
                        style={{
                            background:
                                "linear-gradient(135deg,#FF4D1C 0%,#FFB020 100%)",
                            boxShadow: "0 4px 16px rgba(255,77,28,0.33)",
                        }}
                    >
                        Get started
                    </Link>
                </div>
            </nav>

            {/* ── Hero ── */}
            <div
                className="relative z-[1] flex flex-col items-center justify-center text-center min-h-screen"
                style={{ padding: "120px 24px 100px" }}
            >
                {/* Badge */}
                <div
                    className="inline-flex items-center gap-2 mb-8 rounded-full text-coral"
                    style={{
                        padding: "6px 16px",
                        border: "1px solid rgba(255,77,28,0.27)",
                        background: "rgba(255,77,28,0.07)",
                        fontSize: 13,
                        fontWeight: 500,
                        letterSpacing: "0.06em",
                        ...anim(0),
                    }}
                >
                    <span className="w-1.5 h-1.5 rounded-full bg-coral inline-block" />
                    GROUP ADVENTURES, MADE EASY
                </div>

                {/* H1 */}
                <h1
                    className="font-display text-text"
                    style={{
                        fontSize: "clamp(64px,10vw,130px)",
                        lineHeight: 0.92,
                        letterSpacing: "0.01em",
                        ...anim(0.1, 30),
                    }}
                >
                    YOUR CREW.
                    <br />
                    <span
                        style={{
                            background:
                                "linear-gradient(135deg,#FF4D1C 0%,#FFB020 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}
                    >
                        YOUR WORLD.
                    </span>
                </h1>

                {/* Body copy */}
                <p
                    className="mt-8 mb-12 text-[18px] leading-relaxed"
                    style={{
                        maxWidth: 520,
                        color: "rgba(26,10,0,0.45)",
                        ...anim(0.2),
                    }}
                >
                    Stop drowning in group chats. Let&apos;s Go brings your
                    whole crew together — AI-powered trip ideas, real-time
                    planning, and zero drama.
                </p>

                {/* CTA row */}
                <div
                    className="flex gap-4 flex-wrap justify-center"
                    style={anim(0.3)}
                >
                    <Link
                        href="/signIn"
                        className="btn-glow inline-flex items-center rounded-full text-white font-semibold"
                        style={{
                            fontSize: 16,
                            padding: "16px 40px",
                            background:
                                "linear-gradient(135deg,#FF4D1C 0%,#FFB020 100%)",
                            boxShadow: "0 4px 16px rgba(255,77,28,0.33)",
                        }}
                    >
                        Plan your trip →
                    </Link>
                    <button
                        className="btn-ghost inline-flex items-center rounded-full font-semibold text-text"
                        style={{
                            fontSize: 16,
                            padding: "16px 40px",
                            border: "1.5px solid rgba(255,77,28,0.12)",
                            background: "transparent",
                            cursor: "pointer",
                        }}
                    >
                        See how it works
                    </button>
                </div>

                {/* Social proof */}
                <div
                    className="mt-16 flex items-center gap-2"
                    style={{
                        opacity: visible ? 0.7 : 0,
                        transition: "opacity 0.7s ease 0.5s",
                    }}
                >
                    {["🌍", "🏄", "🏔", "🎉", "✈"].map((emoji, i) => (
                        <div
                            key={i}
                            className="w-8 h-8 rounded-full bg-surface flex items-center justify-center text-sm"
                            style={{
                                border: "2px solid #FFF8F0",
                                marginLeft: i > 0 ? -8 : 0,
                            }}
                        >
                            {emoji}
                        </div>
                    ))}
                    <span
                        className="ml-3 text-sm"
                        style={{ color: "rgba(26,10,0,0.45)" }}
                    >
                        <strong className="text-text">12,400+</strong> groups
                        adventuring
                    </span>
                </div>

                {/* Photo grid */}
                <div
                    style={{
                        marginTop: 72,
                        width: "100%",
                        maxWidth: 1100,
                        display: "grid",
                        gridTemplateColumns: "1.4fr 1fr 1fr",
                        gridTemplateRows: "260px 200px",
                        gap: 12,
                        opacity: visible ? 1 : 0,
                        transform: visible ? "none" : "translateY(40px)",
                        transition:
                            "opacity 0.8s ease 0.55s, transform 0.8s ease 0.55s",
                    }}
                >
                    {PHOTOS.map((p, i) => (
                        <div
                            key={i}
                            className="photo-card"
                            style={{
                                gridRow: p.row,
                                gridColumn: p.col,
                                borderRadius: 20,
                                overflow: "hidden",
                                background: p.bg,
                                position: "relative",
                                cursor: "pointer",
                            }}
                        >
                            {/* Stripe texture */}
                            <div
                                style={{
                                    position: "absolute",
                                    inset: 0,
                                    backgroundImage:
                                        "repeating-linear-gradient(135deg,rgba(255,255,255,0.06) 0px,rgba(255,255,255,0.06) 1px,transparent 1px,transparent 18px)",
                                }}
                            />
                            {/* Emoji */}
                            <div
                                style={{
                                    position: "absolute",
                                    inset: 0,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: p.tall ? 96 : 64,
                                    opacity: 0.35,
                                    filter: "blur(1px)",
                                }}
                            >
                                {p.icon}
                            </div>
                            {/* Label overlay */}
                            <div
                                style={{
                                    position: "absolute",
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    padding: p.tall
                                        ? "32px 24px 24px"
                                        : "40px 16px 16px",
                                    background:
                                        "linear-gradient(to top,rgba(0,0,0,0.55) 0%,transparent 100%)",
                                }}
                            >
                                <div
                                    style={{
                                        fontFamily: "var(--font-display)",
                                        fontSize: p.tall ? 28 : 20,
                                        color: "#fff",
                                        letterSpacing: "0.03em",
                                        lineHeight: 1.1,
                                    }}
                                >
                                    {p.label}
                                </div>
                                <div
                                    style={{
                                        fontSize: 12,
                                        color: "rgba(255,255,255,0.75)",
                                        marginTop: 4,
                                        fontWeight: 500,
                                    }}
                                >
                                    {p.caption}
                                </div>
                            </div>
                            {/* REAL TRIP badge */}
                            <div
                                style={{
                                    position: "absolute",
                                    top: 14,
                                    left: 14,
                                    background: "rgba(255,255,255,0.18)",
                                    backdropFilter: "blur(8px)",
                                    borderRadius: 100,
                                    padding: "4px 10px",
                                    fontSize: 11,
                                    fontWeight: 700,
                                    color: "#fff",
                                    letterSpacing: "0.05em",
                                }}
                            >
                                REAL TRIP
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Feature strip ── */}
            <div
                className="relative z-[1]"
                style={{
                    padding: "80px 48px",
                    borderTop: "1px solid rgba(255,77,28,0.12)",
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
                    gap: 32,
                }}
            >
                {FEATURES.map((f, i) => (
                    <div
                        key={i}
                        className="feature-card"
                        style={{
                            padding: 32,
                            borderRadius: 20,
                            background:
                                "linear-gradient(145deg,#FFFFFF 0%,#FFF5EC 100%)",
                            border: "1px solid rgba(255,77,28,0.12)",
                        }}
                    >
                        <div className="text-[24px] text-coral mb-4">
                            {f.icon}
                        </div>
                        <h3 className="text-[20px] font-semibold mb-2 text-text">
                            {f.title}
                        </h3>
                        <p
                            className="text-[15px] leading-relaxed"
                            style={{ color: "rgba(26,10,0,0.45)" }}
                        >
                            {f.desc}
                        </p>
                    </div>
                ))}
            </div>

            {/* ── Bottom CTA ── */}
            <div
                className="relative z-[1] text-center"
                style={{
                    padding: "100px 48px",
                    background:
                        "linear-gradient(to bottom,transparent,#FFF0E0)",
                }}
            >
                <h2
                    className="font-display text-text mb-6"
                    style={{
                        fontSize: "clamp(40px,6vw,80px)",
                        letterSpacing: "0.03em",
                    }}
                >
                    THE WORLD IS WAITING —
                    <br />
                    <span
                        style={{
                            background:
                                "linear-gradient(135deg,#FF4D1C 0%,#FFB020 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}
                    >
                        LET&apos;S GO!
                    </span>
                </h2>
                <Link
                    href="/signIn"
                    className="btn-glow inline-flex items-center rounded-full text-white font-semibold"
                    style={{
                        fontSize: 18,
                        padding: "18px 56px",
                        background:
                            "linear-gradient(135deg,#FF4D1C 0%,#FFB020 100%)",
                        boxShadow: "0 4px 16px rgba(255,77,28,0.33)",
                    }}
                >
                    Start planning free →
                </Link>
            </div>
        </div>
    );
}
