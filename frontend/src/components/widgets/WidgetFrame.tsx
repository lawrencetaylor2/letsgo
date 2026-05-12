"use client";

import { useState, type ReactNode } from "react";
import { type ResizeDirection } from "@/hooks/useWidgetGrid";

type Props = {
    title: string;
    children: ReactNode;
    onDragStart: (e: React.MouseEvent) => void;
    onResizeStart: (e: React.MouseEvent, dir: ResizeDirection) => void;
    onBringToFront: () => void;
    style: React.CSSProperties;
};

const HANDLES: {
    dir: ResizeDirection;
    style: React.CSSProperties;
    cursor: string;
}[] = [
    { dir: "n",  style: { top: 0, left: 12, right: 12, height: 8 },    cursor: "ns-resize" },
    { dir: "s",  style: { bottom: 0, left: 12, right: 12, height: 8 }, cursor: "ns-resize" },
    { dir: "e",  style: { right: 0, top: 12, bottom: 12, width: 8 },   cursor: "ew-resize" },
    { dir: "w",  style: { left: 0, top: 12, bottom: 12, width: 8 },    cursor: "ew-resize" },
    { dir: "nw", style: { top: 0, left: 0, width: 12, height: 12 },    cursor: "nwse-resize" },
    { dir: "ne", style: { top: 0, right: 0, width: 12, height: 12 },   cursor: "nesw-resize" },
    { dir: "sw", style: { bottom: 0, left: 0, width: 12, height: 12 }, cursor: "nesw-resize" },
    { dir: "se", style: { bottom: 0, right: 0, width: 12, height: 12 }, cursor: "nwse-resize" },
];

export function WidgetFrame({
    title,
    children,
    onDragStart,
    onResizeStart,
    onBringToFront,
    style,
}: Props) {
    const [hov, setHov] = useState(false);

    return (
        <div
            className="absolute flex flex-col overflow-hidden select-none"
            onMouseEnter={() => setHov(true)}
            onMouseLeave={() => setHov(false)}
            onMouseDown={onBringToFront}
            style={{
                ...style,
                borderRadius: 20,
                background: "linear-gradient(145deg, #FFFFFF 0%, #FFF5EC 100%)",
                border: `1px solid ${hov ? "rgba(255,77,28,0.33)" : "rgba(255,77,28,0.12)"}`,
                boxShadow: hov
                    ? "0 20px 60px rgba(0,0,0,0.15)"
                    : "0 4px 20px rgba(0,0,0,0.08)",
                transition: "border-color 0.15s, box-shadow 0.15s",
            }}
        >
            {HANDLES.map(({ dir, style: hs, cursor }) => (
                <div
                    key={dir}
                    className="absolute z-10"
                    style={{ ...hs, cursor }}
                    onMouseDown={(e) => {
                        e.stopPropagation();
                        onResizeStart(e, dir);
                    }}
                />
            ))}

            <div
                onMouseDown={onDragStart}
                className="flex items-center justify-between cursor-grab"
                style={{
                    padding: "12px 16px 10px",
                    borderBottom: "1px solid rgba(255,77,28,0.12)",
                    background: "rgba(0,0,0,0.02)",
                    zIndex: 11,
                    position: "relative",
                }}
            >
                <span
                    className="text-[12px] font-semibold"
                    style={{
                        color: "rgba(26,10,0,0.45)",
                        letterSpacing: "0.06em",
                    }}
                >
                    {title}
                </span>
                <div className="flex gap-1.5">
                    {["#FF4D1C99", "#FFB02099", "#00BFA599"].map((c, i) => (
                        <div
                            key={i}
                            className="rounded-full"
                            style={{ width: 8, height: 8, background: c }}
                        />
                    ))}
                </div>
            </div>

            <div
                className="flex-1 overflow-hidden"
                style={{ padding: "14px 16px" }}
            >
                {children}
            </div>
        </div>
    );
}
