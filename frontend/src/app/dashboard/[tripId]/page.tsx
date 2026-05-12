"use client";

import { useState, useEffect, useRef } from "react";
import { useWidgetGrid, WIDGET_CATALOG, type Widget } from "@/hooks/useWidgetGrid";
import { WidgetFrame } from "@/components/widgets/WidgetFrame";
import { AITripIdeasWidget } from "@/components/widgets/AITripIdeas";
import { GroupRSVPsWidget } from "@/components/widgets/GroupRSVPs";
import { PollsWidget } from "@/components/widgets/Polls";
import { BudgetWidget } from "@/components/widgets/Budget";
import { FlightsWidget } from "@/components/widgets/Flights";

const INITIAL_WIDGETS: Widget[] = [
    { id: "ai",      title: "✦ AI TRIP IDEAS",   type: "ai",      x: 0,   y: 80,  w: 440, h: 360, z: 1 },
    { id: "rsvp",    title: "◈ GROUP RSVPS",     type: "rsvp",    x: 480, y: 80,  w: 360, h: 360, z: 2 },
    { id: "polls",   title: "🗳 GROUP POLLS",     type: "polls",   x: 880, y: 80,  w: 360, h: 400, z: 5 },
    { id: "budget",  title: "$ BUDGET TRACKER",  type: "budget",  x: 0,   y: 480, w: 400, h: 360, z: 3 },
    { id: "flights", title: "✈ FLIGHTS",         type: "flights", x: 440, y: 480, w: 400, h: 320, z: 4 },
];

function WidgetContent({ type }: { type: Widget["type"] }) {
    switch (type) {
        case "ai":
            return <AITripIdeasWidget />;
        case "rsvp":
            return <GroupRSVPsWidget />;
        case "polls":
            return <PollsWidget />;
        case "budget":
            return <BudgetWidget />;
        case "flights":
            return <FlightsWidget />;
    }
}

export default function DashboardPage() {
    const {
        widgets,
        dragCursor,
        startDrag,
        startResize,
        onMouseMove,
        onMouseUp,
        bringToFront,
        addWidget,
    } = useWidgetGrid(INITIAL_WIDGETS);

    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!menuOpen) return;
        function onDown(e: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(e.target as Node))
                setMenuOpen(false);
        }
        document.addEventListener("mousedown", onDown);
        return () => document.removeEventListener("mousedown", onDown);
    }, [menuOpen]);

    const activeTypes = new Set(widgets.map((w) => w.type));
    const availableTypes = (Object.keys(WIDGET_CATALOG) as Widget["type"][]).filter(
        (t) => !activeTypes.has(t),
    );

    return (
        <>
            {/* Workspace */}
            <div
                className="flex-1 relative overflow-auto"
                onMouseMove={onMouseMove}
                onMouseUp={onMouseUp}
                onMouseLeave={onMouseUp}
                style={{
                    background:
                        "radial-gradient(ellipse 100% 80% at 20% 20%, rgba(255,77,28,0.04), transparent 60%), #FFF8F0",
                    backgroundImage:
                        "radial-gradient(circle, rgba(0,0,0,0.04) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                    minHeight: 900,
                }}
            >
                <div
                    className="sticky top-0 left-0 right-0 flex items-center justify-between z-10"
                    style={{ padding: "12px 28px 8px" }}
                >
                    <div
                        className="text-[12px]"
                        style={{
                            color: "rgba(26,10,0,0.45)",
                            letterSpacing: "0.04em",
                        }}
                    >
                        WORKSPACE — DRAG HEADER TO MOVE · DRAG EDGES TO RESIZE
                    </div>
                    <div ref={menuRef} style={{ position: "relative" }}>
                        <button
                            onClick={() => setMenuOpen((o) => !o)}
                            disabled={availableTypes.length === 0}
                            className="rounded-full font-semibold cursor-pointer transition-colors hover:bg-[rgba(255,77,28,0.13)] disabled:opacity-40 disabled:cursor-not-allowed"
                            style={{
                                padding: "8px 16px",
                                fontSize: 12,
                                color: "#FF4D1C",
                                border: "1.5px solid rgba(255,77,28,0.4)",
                                background: "transparent",
                            }}
                        >
                            {menuOpen ? "✕ Close" : "+ Add widget"}
                        </button>

                        <div
                            style={{
                                position: "absolute",
                                top: "calc(100% + 8px)",
                                right: 0,
                                width: 240,
                                borderRadius: 16,
                                background: "#FFFFFF",
                                border: "1px solid rgba(255,77,28,0.15)",
                                boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
                                overflow: "hidden",
                                zIndex: 200,
                                opacity: menuOpen ? 1 : 0,
                                transform: menuOpen ? "translateY(0)" : "translateY(-8px)",
                                pointerEvents: menuOpen ? "auto" : "none",
                                transition: "opacity 0.15s ease, transform 0.15s ease",
                            }}
                        >
                            <div style={{ padding: "8px 0" }}>
                                {availableTypes.map((type) => {
                                    const { icon, title, description } = WIDGET_CATALOG[type];
                                    return (
                                        <button
                                            key={type}
                                            onClick={() => {
                                                addWidget(type);
                                                setMenuOpen(false);
                                            }}
                                            className="w-full text-left transition-colors hover:bg-[rgba(255,77,28,0.06)]"
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 12,
                                                padding: "10px 16px",
                                                background: "transparent",
                                                border: "none",
                                                cursor: "pointer",
                                                width: "100%",
                                            }}
                                        >
                                            <div
                                                style={{
                                                    width: 32,
                                                    height: 32,
                                                    borderRadius: 8,
                                                    background: "rgba(255,77,28,0.08)",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    fontSize: 14,
                                                    flexShrink: 0,
                                                }}
                                            >
                                                {icon}
                                            </div>
                                            <div>
                                                <div style={{ fontSize: 12, fontWeight: 600, color: "#1A0A00" }}>
                                                    {title}
                                                </div>
                                                <div style={{ fontSize: 11, color: "rgba(26,10,0,0.45)", marginTop: 1 }}>
                                                    {description}
                                                </div>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                <div
                    className="relative w-full"
                    style={{ minHeight: 920, minWidth: 1240 }}
                >
                    {widgets.map((w) => (
                        <WidgetFrame
                            key={w.id}
                            title={w.title}
                            onDragStart={(e) => startDrag(w.id, e)}
                            onResizeStart={(e, dir) => startResize(w.id, e, dir)}
                            onBringToFront={() => bringToFront(w.id)}
                            style={{
                                left: w.x,
                                top: w.y,
                                width: w.w,
                                height: w.h,
                                zIndex: w.z,
                            }}
                        >
                            <WidgetContent type={w.type} />
                        </WidgetFrame>
                    ))}
                </div>
            </div>

            {dragCursor && (
                <div
                    className="fixed inset-0 z-[9999] pointer-events-none"
                    style={{ cursor: dragCursor }}
                />
            )}
        </>
    );
}
