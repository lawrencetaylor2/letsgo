"use client";

type Status = "going" | "maybe" | "pending";

type Member = {
    name: string;
    status: Status;
    avatar: string;
};

const MEMBERS: Member[] = [
    { name: "Alex Chen", status: "going", avatar: "🧑" },
    { name: "Jamie Rios", status: "going", avatar: "👩" },
    { name: "Sam Park", status: "going", avatar: "👨" },
    { name: "Jordan Lee", status: "maybe", avatar: "🧔" },
    { name: "Riley Kim", status: "maybe", avatar: "👱" },
    { name: "Morgan Wu", status: "pending", avatar: "🧕" },
    { name: "Casey Tan", status: "pending", avatar: "👦" },
    { name: "Dana Ngo", status: "pending", avatar: "👧" },
];

const STATUS_STYLES: Record<Status, { bg: string; color: string }> = {
    going: { bg: "rgba(0,191,165,0.13)", color: "#00BFA5" },
    maybe: { bg: "rgba(255,176,32,0.13)", color: "#FFB020" },
    pending: { bg: "rgba(0,0,0,0.06)", color: "rgba(26,10,0,0.45)" },
};

export function GroupRSVPsWidget() {
    const going = MEMBERS.filter((m) => m.status === "going").length;
    const maybe = MEMBERS.filter((m) => m.status === "maybe").length;
    const pending = MEMBERS.length - going - maybe;

    const counts: { label: string; count: number; color: string }[] = [
        { label: "Going", count: going, color: "#00BFA5" },
        { label: "Maybe", count: maybe, color: "#FFB020" },
        { label: "Pending", count: pending, color: "rgba(26,10,0,0.45)" },
    ];

    return (
        <div className="h-full flex flex-col gap-3 overflow-auto">
            <div className="flex gap-2">
                {counts.map((s) => (
                    <div
                        key={s.label}
                        className="flex-1 rounded-[10px] text-center"
                        style={{ padding: 10, background: "rgba(0,0,0,0.03)" }}
                    >
                        <div className="text-[20px] font-bold" style={{ color: s.color }}>
                            {s.count}
                        </div>
                        <div className="text-[11px]" style={{ color: "rgba(26,10,0,0.45)" }}>
                            {s.label}
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex-1 overflow-auto flex flex-col gap-1.5">
                {MEMBERS.map((m) => {
                    const s = STATUS_STYLES[m.status];
                    return (
                        <div
                            key={m.name}
                            className="flex items-center justify-between rounded-[10px]"
                            style={{
                                padding: "8px 12px",
                                background: "rgba(0,0,0,0.02)",
                            }}
                        >
                            <div className="flex items-center gap-2">
                                <span className="text-[20px]">{m.avatar}</span>
                                <span className="text-[13px] font-medium text-text">
                                    {m.name}
                                </span>
                            </div>
                            <span
                                className="text-[10px] font-bold rounded-full"
                                style={{
                                    letterSpacing: "0.06em",
                                    padding: "3px 8px",
                                    background: s.bg,
                                    color: s.color,
                                }}
                            >
                                {m.status.toUpperCase()}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
