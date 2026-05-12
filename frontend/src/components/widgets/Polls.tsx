"use client";

import { useState } from "react";

type Option = { label: string; votes: number; color: string };
type Poll = { id: number; question: string; options: Option[] };

const INITIAL_POLLS: Poll[] = [
    {
        id: 1,
        question: "Which hotel should we book?",
        options: [
            { label: "Villa Karma Resort", votes: 7, color: "#FF4D1C" },
            { label: "Alaya Ubud", votes: 3, color: "#FFB020" },
            { label: "Four Seasons Jimbaran", votes: 4, color: "#00BFA5" },
        ],
    },
    {
        id: 2,
        question: "Best day for the waterfall hike?",
        options: [
            { label: "Day 3 (Tuesday)", votes: 9, color: "#FF4D1C" },
            { label: "Day 5 (Thursday)", votes: 5, color: "#FFB020" },
            { label: "Day 7 (Saturday)", votes: 2, color: "#00BFA5" },
        ],
    },
    {
        id: 3,
        question: "Group dinner — cuisine preference?",
        options: [
            { label: "Traditional Balinese", votes: 8, color: "#FF4D1C" },
            { label: "Beachfront BBQ", votes: 6, color: "#FFB020" },
            { label: "Fine dining", votes: 2, color: "#00BFA5" },
        ],
    },
];

export function PollsWidget() {
    const [polls, setPolls] = useState<Poll[]>(INITIAL_POLLS);
    const [activeIdx, setActiveIdx] = useState(0);
    const [voted, setVoted] = useState<Record<number, number>>({});

    const poll = polls[activeIdx];
    const totalVotes = poll.options.reduce((a, o) => a + o.votes, 0);
    const maxVotes = Math.max(...poll.options.map((o) => o.votes));
    const userVote = voted[poll.id];

    const castVote = (optIdx: number) => {
        if (userVote !== undefined) return;
        setVoted((v) => ({ ...v, [poll.id]: optIdx }));
        setPolls((ps) =>
            ps.map((p, pi) =>
                pi !== activeIdx
                    ? p
                    : {
                          ...p,
                          options: p.options.map((o, oi) =>
                              oi === optIdx ? { ...o, votes: o.votes + 1 } : o,
                          ),
                      },
            ),
        );
    };

    return (
        <div className="h-full flex flex-col gap-2.5 overflow-hidden">
            <div className="flex gap-1.5 flex-shrink-0">
                {polls.map((p, i) => {
                    const isActive = i === activeIdx;
                    return (
                        <button
                            key={p.id}
                            onClick={() => setActiveIdx(i)}
                            className="flex-1 rounded-lg cursor-pointer transition-all font-body"
                            style={{
                                padding: "6px 4px",
                                border: `1px solid ${isActive ? "#FF4D1C" : "rgba(255,77,28,0.12)"}`,
                                background: isActive
                                    ? "rgba(255,77,28,0.1)"
                                    : "transparent",
                                fontSize: 10,
                                fontWeight: 600,
                                color: isActive ? "#FF4D1C" : "rgba(26,10,0,0.45)",
                            }}
                        >
                            Poll {i + 1}
                        </button>
                    );
                })}
                <button
                    className="rounded-lg cursor-pointer flex-shrink-0 flex items-center justify-center font-body"
                    style={{
                        width: 30,
                        height: 30,
                        border: "1px dashed rgba(255,77,28,0.12)",
                        background: "transparent",
                        fontSize: 18,
                        color: "rgba(26,10,0,0.45)",
                    }}
                    aria-label="Add poll"
                >
                    +
                </button>
            </div>
            <div
                className="font-bold text-[14px] text-text rounded-[10px] flex-shrink-0"
                style={{
                    lineHeight: 1.4,
                    padding: "10px 12px",
                    background: "rgba(0,0,0,0.03)",
                }}
            >
                {poll.question}
            </div>
            <div className="flex-1 flex flex-col gap-2 overflow-auto">
                {poll.options.map((opt, i) => {
                    const pct =
                        totalVotes > 0
                            ? Math.round((opt.votes / totalVotes) * 100)
                            : 0;
                    const isWinner = opt.votes === maxVotes;
                    const isMyVote = userVote === i;
                    const showResults = userVote !== undefined;
                    return (
                        <div
                            key={opt.label}
                            onClick={() => castVote(i)}
                            className="poll-option rounded-xl overflow-hidden relative transition-all"
                            style={{
                                border: `1.5px solid ${
                                    isMyVote
                                        ? opt.color
                                        : showResults && isWinner
                                          ? opt.color + "55"
                                          : "rgba(255,77,28,0.12)"
                                }`,
                                cursor:
                                    userVote === undefined ? "pointer" : "default",
                                background: "rgba(0,0,0,0.02)",
                            }}
                        >
                            {showResults && (
                                <div
                                    className="absolute left-0 top-0 bottom-0"
                                    style={{
                                        width: `${pct}%`,
                                        background: opt.color + "1a",
                                        transition:
                                            "width 0.6s cubic-bezier(0.34,1.56,0.64,1)",
                                    }}
                                />
                            )}
                            <div
                                className="relative flex items-center justify-between gap-2"
                                style={{ padding: "10px 14px" }}
                            >
                                <div className="flex items-center gap-2">
                                    {isMyVote && (
                                        <span
                                            className="text-[11px] font-bold"
                                            style={{ color: opt.color }}
                                        >
                                            ✔
                                        </span>
                                    )}
                                    {showResults && isWinner && !isMyVote && (
                                        <span
                                            className="text-[11px]"
                                            style={{ color: opt.color }}
                                        >
                                            ★
                                        </span>
                                    )}
                                    <span
                                        className="text-[13px]"
                                        style={{
                                            fontWeight: isMyVote || isWinner ? 600 : 400,
                                            color: isMyVote ? opt.color : "#1A0A00",
                                        }}
                                    >
                                        {opt.label}
                                    </span>
                                </div>
                                <div className="flex items-center gap-1.5 flex-shrink-0">
                                    {showResults ? (
                                        <>
                                            <span
                                                className="text-[11px]"
                                                style={{ color: "rgba(26,10,0,0.45)" }}
                                            >
                                                {opt.votes}
                                            </span>
                                            <span
                                                className="text-[12px] font-bold text-right"
                                                style={{
                                                    minWidth: 34,
                                                    color: isWinner
                                                        ? opt.color
                                                        : "rgba(26,10,0,0.45)",
                                                }}
                                            >
                                                {pct}%
                                            </span>
                                        </>
                                    ) : (
                                        <div
                                            className="rounded-full"
                                            style={{
                                                width: 16,
                                                height: 16,
                                                border: "1.5px solid rgba(255,77,28,0.12)",
                                            }}
                                        />
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            <div
                className="flex justify-between items-center text-[11px] flex-shrink-0"
                style={{
                    color: "rgba(26,10,0,0.45)",
                    paddingTop: 8,
                    borderTop: "1px solid rgba(255,77,28,0.12)",
                }}
            >
                <span>
                    {totalVotes} total votes · {polls.length} polls
                </span>
                {userVote !== undefined ? (
                    <span className="text-teal font-semibold">✔ Recorded</span>
                ) : (
                    <span className="text-coral font-medium">
                        Tap an option to vote
                    </span>
                )}
            </div>
        </div>
    );
}
