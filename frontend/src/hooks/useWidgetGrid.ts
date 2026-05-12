"use client";

import { useCallback, useRef, useState } from "react";

export type Widget = {
    id: string;
    title: string;
    type: "ai" | "rsvp" | "polls" | "budget" | "flights";
    x: number;
    y: number;
    w: number;
    h: number;
    z: number;
};

export type ResizeDirection = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

export const WIDGET_CATALOG: Record<
    Widget["type"],
    { title: string; description: string; icon: string; defaultW: number; defaultH: number }
> = {
    ai:      { title: "✦ AI TRIP IDEAS",  description: "AI-powered trip suggestions", icon: "✦", defaultW: 440, defaultH: 360 },
    rsvp:    { title: "◈ GROUP RSVPS",    description: "Group member responses",       icon: "◈", defaultW: 360, defaultH: 360 },
    polls:   { title: "🗳 GROUP POLLS",   description: "Vote on trip decisions",       icon: "🗳", defaultW: 360, defaultH: 400 },
    budget:  { title: "$ BUDGET TRACKER", description: "Track group expenses",         icon: "$",  defaultW: 400, defaultH: 360 },
    flights: { title: "✈ FLIGHTS",        description: "Find best flight options",     icon: "✈",  defaultW: 400, defaultH: 320 },
};

const GRID = 40;
const MIN_W = 200;
const MIN_H = 160;
const snap = (v: number) => Math.round(v / GRID) * GRID;

type ResizeStart = {
    mouseX: number;
    mouseY: number;
    origX: number;
    origY: number;
    origW: number;
    origH: number;
    dir: ResizeDirection;
};

const DIR_CURSORS: Record<ResizeDirection, string> = {
    n: "ns-resize",
    s: "ns-resize",
    e: "ew-resize",
    w: "ew-resize",
    ne: "nesw-resize",
    sw: "nesw-resize",
    nw: "nwse-resize",
    se: "nwse-resize",
};

function hasCollision(candidate: Widget, others: Widget[]): boolean {
    return others.some(
        (o) =>
            candidate.x < o.x + o.w &&
            candidate.x + candidate.w > o.x &&
            candidate.y < o.y + o.h &&
            candidate.y + candidate.h > o.y,
    );
}

function findAvailablePosition(
    newW: number,
    newH: number,
    widgets: Widget[],
    canvasW = 1240,
): { x: number; y: number } | null {
    const maxScanY = Math.max(0, ...widgets.map((w) => w.y + w.h)) + newH + GRID;
    for (let y = 0; y <= maxScanY; y += GRID) {
        for (let x = 0; x <= canvasW - newW; x += GRID) {
            const probe: Widget = {
                id: "__new__", title: "", type: "ai",
                x, y, w: newW, h: newH, z: 0,
            };
            if (!hasCollision(probe, widgets)) return { x, y };
        }
    }
    return null;
}

export function useWidgetGrid(initial: Widget[]) {
    const [widgets, setWidgets] = useState<Widget[]>(initial);
    const [dragging, setDragging] = useState<string | null>(null);
    const [resizing, setResizing] = useState<string | null>(null);
    const dragOffset = useRef({ x: 0, y: 0 });
    const resizeStart = useRef<ResizeStart | null>(null);

    const dragCursor: string | null = dragging
        ? "grabbing"
        : resizing && resizeStart.current
          ? DIR_CURSORS[resizeStart.current.dir]
          : null;

    const startDrag = useCallback(
        (id: string, e: React.MouseEvent) => {
            e.preventDefault();
            const w = widgets.find((w) => w.id === id);
            if (!w) return;
            dragOffset.current = { x: e.clientX - w.x, y: e.clientY - w.y };
            setDragging(id);
        },
        [widgets],
    );

    const startResize = useCallback(
        (id: string, e: React.MouseEvent, dir: ResizeDirection) => {
            e.preventDefault();
            e.stopPropagation();
            const w = widgets.find((w) => w.id === id);
            if (!w) return;
            resizeStart.current = {
                mouseX: e.clientX,
                mouseY: e.clientY,
                origX: w.x,
                origY: w.y,
                origW: w.w,
                origH: w.h,
                dir,
            };
            setResizing(id);
        },
        [widgets],
    );

    const onMouseMove = useCallback(
        (e: React.MouseEvent) => {
            if (dragging) {
                const nx = Math.max(0, snap(e.clientX - dragOffset.current.x));
                const ny = Math.max(0, snap(e.clientY - dragOffset.current.y));
                setWidgets((ws) => {
                    const target = ws.find((w) => w.id === dragging);
                    if (!target) return ws;
                    const candidate = { ...target, x: nx, y: ny };
                    if (hasCollision(candidate, ws.filter((w) => w.id !== dragging)))
                        return ws;
                    return ws.map((w) => (w.id === dragging ? candidate : w));
                });
            }
            if (resizing) {
                const rs = resizeStart.current;
                if (!rs) return;
                const dx = e.clientX - rs.mouseX;
                const dy = e.clientY - rs.mouseY;
                setWidgets((ws) => {
                    const target = ws.find((w) => w.id === resizing);
                    if (!target) return ws;

                    let nx = rs.origX;
                    let ny = rs.origY;
                    let nw = rs.origW;
                    let nh = rs.origH;

                    if (rs.dir.includes("e")) nw = Math.max(MIN_W, snap(rs.origW + dx));
                    if (rs.dir.includes("w")) {
                        nw = Math.max(MIN_W, snap(rs.origW - dx));
                        nx = Math.max(0, snap(rs.origX + rs.origW - nw));
                    }
                    if (rs.dir.includes("s")) nh = Math.max(MIN_H, snap(rs.origH + dy));
                    if (rs.dir.includes("n")) {
                        nh = Math.max(MIN_H, snap(rs.origH - dy));
                        ny = Math.max(0, snap(rs.origY + rs.origH - nh));
                    }

                    const candidate = { ...target, x: nx, y: ny, w: nw, h: nh };
                    if (hasCollision(candidate, ws.filter((w) => w.id !== resizing)))
                        return ws;
                    return ws.map((w) => (w.id === resizing ? candidate : w));
                });
            }
        },
        [dragging, resizing],
    );

    const onMouseUp = useCallback(() => {
        setDragging(null);
        setResizing(null);
    }, []);

    const bringToFront = useCallback((id: string) => {
        setWidgets((ws) => {
            const maxZ = Math.max(...ws.map((w) => w.z));
            return ws.map((w) => (w.id === id ? { ...w, z: maxZ + 1 } : w));
        });
    }, []);

    const addWidget = useCallback((type: Widget["type"]) => {
        setWidgets((ws) => {
            if (ws.some((w) => w.type === type)) return ws;

            const { title, defaultW, defaultH } = WIDGET_CATALOG[type];
            const maxZ = Math.max(0, ...ws.map((w) => w.z));

            let pos = findAvailablePosition(defaultW, defaultH, ws);
            let updatedWs = ws;

            if (!pos) {
                // Shrink the largest widget to free up space
                const largest = [...ws].sort((a, b) => b.w * b.h - a.w * a.h)[0];
                updatedWs = ws.map((w) =>
                    w.id === largest.id ? { ...w, w: MIN_W, h: MIN_H } : w,
                );
                pos = findAvailablePosition(defaultW, defaultH, updatedWs);
            }

            // Last resort: stack below all existing widgets
            if (!pos) {
                const bottomY = Math.max(0, ...updatedWs.map((w) => w.y + w.h));
                pos = { x: 0, y: bottomY };
            }

            const newWidget: Widget = {
                id: type,
                title,
                type,
                x: pos.x,
                y: pos.y,
                w: defaultW,
                h: defaultH,
                z: maxZ + 1,
            };
            return [...updatedWs, newWidget];
        });
    }, []);

    return {
        widgets,
        dragging,
        resizing,
        dragCursor,
        startDrag,
        startResize,
        onMouseMove,
        onMouseUp,
        bringToFront,
        addWidget,
    };
}
