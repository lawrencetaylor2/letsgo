"use client";

type BudgetItem = {
    label: string;
    budget: number;
    spent: number;
    icon: string;
};

const ITEMS: BudgetItem[] = [
    { label: "Flights", budget: 890, spent: 0, icon: "✈️" },
    { label: "Accommodation", budget: 480, spent: 320, icon: "🏨" },
    { label: "Activities", budget: 200, spent: 85, icon: "🎭" },
    { label: "Food & Drink", budget: 150, spent: 42, icon: "🍜" },
    { label: "Transport", budget: 80, spent: 0, icon: "🚗" },
];

const GRADIENT = "linear-gradient(135deg, #FF4D1C 0%, #FFB020 100%)";

export function BudgetWidget() {
    const totalBudget = ITEMS.reduce((a, i) => a + i.budget, 0);
    const totalSpent = ITEMS.reduce((a, i) => a + i.spent, 0);

    return (
        <div className="h-full flex flex-col gap-2.5 overflow-auto">
            <div
                className="rounded-2xl flex justify-between items-center"
                style={{ padding: 14, background: GRADIENT }}
            >
                <div>
                    <div
                        className="text-[11px] font-semibold"
                        style={{
                            color: "rgba(255,255,255,0.7)",
                            letterSpacing: "0.06em",
                        }}
                    >
                        TOTAL BUDGET
                    </div>
                    <div className="text-[28px] font-bold text-white">
                        ${totalBudget}
                        <span className="text-[13px] font-normal opacity-80">
                            /person
                        </span>
                    </div>
                </div>
                <div className="text-right">
                    <div
                        className="text-[11px] font-semibold"
                        style={{
                            color: "rgba(255,255,255,0.7)",
                            letterSpacing: "0.06em",
                        }}
                    >
                        BOOKED
                    </div>
                    <div className="text-[20px] font-bold text-white">${totalSpent}</div>
                </div>
            </div>
            {ITEMS.map((item) => {
                const pct = item.budget > 0 ? (item.spent / item.budget) * 100 : 0;
                return (
                    <div key={item.label}>
                        <div className="flex justify-between mb-1 items-center">
                            <div className="flex items-center gap-1.5">
                                <span>{item.icon}</span>
                                <span className="text-[13px] text-text">{item.label}</span>
                            </div>
                            <div
                                className="text-[12px]"
                                style={{ color: "rgba(26,10,0,0.45)" }}
                            >
                                ${item.spent}{" "}
                                <span style={{ color: "rgba(0,0,0,0.25)" }}>
                                    / ${item.budget}
                                </span>
                            </div>
                        </div>
                        <div
                            className="h-1 rounded-sm overflow-hidden"
                            style={{ background: "rgba(0,0,0,0.08)" }}
                        >
                            <div
                                className="h-full rounded-sm transition-[width] duration-500 ease-out"
                                style={{ width: `${pct}%`, background: GRADIENT }}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
