"use client";

import { useState } from "react";
import { TRIP_IDEAS } from "./tripIdeas";

export function AITripIdeasWidget() {
    const [active, setActive] = useState(0);
    const trip = TRIP_IDEAS[active];

    return (
        <div className="h-full flex flex-col overflow-hidden">
            <div className="flex gap-1.5 mb-3">
                {TRIP_IDEAS.map((tr, i) => {
                    const isActive = i === active;
                    return (
                        <button
                            key={tr.id}
                            onClick={() => setActive(i)}
                            className="flex-1 rounded-lg text-[11px] font-semibold cursor-pointer transition-all"
                            style={{
                                padding: "6px 4px",
                                border: `1px solid ${isActive ? tr.color : "rgba(255,77,28,0.12)"}`,
                                background: isActive ? tr.color + "22" : "transparent",
                                color: isActive ? tr.color : "rgba(26,10,0,0.45)",
                            }}
                        >
                            {tr.name.split(" ")[0]}
                        </button>
                    );
                })}
            </div>
            <div
                className="flex-1 rounded-xl overflow-auto"
                style={{ background: "rgba(0,0,0,0.03)", padding: 16 }}
            >
                <div className="flex justify-between items-center mb-2">
                    <h4 className="font-bold text-text text-[15px]">{trip.name}</h4>
                    <span className="text-[18px] font-bold" style={{ color: trip.color }}>
                        ${trip.price}
                    </span>
                </div>
                <p
                    className="text-[12px] leading-relaxed mb-3"
                    style={{ color: "rgba(26,10,0,0.45)" }}
                >
                    {trip.desc}
                </p>
                <div className="flex flex-wrap gap-1">
                    {trip.highlights.map((h) => (
                        <span
                            key={h}
                            className="text-[11px] rounded-full"
                            style={{
                                padding: "3px 8px",
                                background: trip.color + "18",
                                color: trip.color,
                            }}
                        >
                            {h}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
