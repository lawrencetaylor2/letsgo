"use client";

type Flight = {
    airline: string;
    price: number;
    time: string;
    stops: number;
};

const FLIGHTS: Flight[] = [
    { airline: "Emirates", price: 890, time: "16h 20m", stops: 1 },
    { airline: "Singapore", price: 1020, time: "19h 45m", stops: 1 },
    { airline: "Cathay", price: 780, time: "21h 10m", stops: 2 },
];

function Pill({ label, value }: { label: string; value: string }) {
    return (
        <div
            className="flex-1 rounded-[10px] text-[12px]"
            style={{ padding: "8px 12px", background: "rgba(0,0,0,0.04)" }}
        >
            <div className="mb-0.5" style={{ color: "rgba(26,10,0,0.45)" }}>
                {label}
            </div>
            <div className="font-bold text-[16px] text-text">{value}</div>
        </div>
    );
}

export function FlightsWidget() {
    return (
        <div className="h-full flex flex-col gap-2 overflow-auto">
            <div className="flex gap-2 mb-1">
                <Pill label="FROM" value="NYC" />
                <div className="flex items-center text-coral text-[18px]">→</div>
                <Pill label="TO" value="DPS" />
                <Pill label="GROUP" value="12 pax" />
            </div>
            {FLIGHTS.map((f, i) => {
                const isBest = i === 0;
                return (
                    <div
                        key={f.airline}
                        className="flight-row rounded-xl flex items-center justify-between cursor-pointer transition-all"
                        style={{
                            padding: "12px 14px",
                            background: isBest ? "rgba(255,77,28,0.07)" : "rgba(0,0,0,0.03)",
                            border: `1px solid ${isBest ? "rgba(255,77,28,0.27)" : "rgba(255,77,28,0.12)"}`,
                        }}
                    >
                        <div>
                            {isBest && (
                                <div
                                    className="text-[9px] font-bold text-coral mb-0.5"
                                    style={{ letterSpacing: "0.08em" }}
                                >
                                    BEST VALUE
                                </div>
                            )}
                            <div className="font-semibold text-[13px] text-text">
                                {f.airline}
                            </div>
                            <div
                                className="text-[11px]"
                                style={{ color: "rgba(26,10,0,0.45)" }}
                            >
                                {f.time} · {f.stops} stop
                            </div>
                        </div>
                        <div
                            className="font-bold text-[18px]"
                            style={{ color: isBest ? "#FF4D1C" : "#1A0A00" }}
                        >
                            ${f.price}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
