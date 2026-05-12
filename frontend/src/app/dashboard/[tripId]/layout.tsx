import { headers } from "next/headers";
import { TRIP_IDEAS } from "@/components/widgets/tripIdeas";

async function fetchCurrentUser(): Promise<{
    avatar_url?: string | null;
} | null> {
    try {
        const headerStore = await headers();
        const host = headerStore.get("host") ?? "localhost:8081";
        const proto = process.env.NODE_ENV === "production" ? "https" : "http";
        const cookie = headerStore.get("cookie") ?? "";

        const res = await fetch(`${proto}://${host}/api/me`, {
            headers: { cookie },
            cache: "no-store",
        });
        if (!res.ok) return null;
        return await res.json();
    } catch {
        return null;
    }
}

export default async function DashboardLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ tripId: string }>;
}) {
    const [{ tripId }, user] = await Promise.all([params, fetchCurrentUser()]);
    const trip =
        TRIP_IDEAS.find((t) => String(t.id) === tripId) ?? TRIP_IDEAS[0];
    const avatarUrl = user?.avatar_url || null;

    return (
        <div className="min-h-screen bg-bg text-text font-body flex flex-col">
            <div
                className="flex items-center justify-between sticky top-0 z-[1000]"
                style={{
                    padding: "16px 28px",
                    background: "rgba(253,250,246,0.97)",
                    borderBottom: "1px solid rgba(255,77,28,0.12)",
                    backdropFilter: "blur(12px)",
                }}
            >
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div
                            className="flex items-center justify-center"
                            style={{
                                width: 28,
                                height: 28,
                                borderRadius: 6,
                                background:
                                    "linear-gradient(135deg, #FF4D1C 0%, #FFB020 100%)",
                            }}
                        >
                            <span className="text-white text-[14px] font-bold">
                                LG
                            </span>
                        </div>
                        <span
                            className="font-display text-[18px]"
                            style={{ letterSpacing: "0.03em" }}
                        >
                            LET&apos;S GO!
                        </span>
                    </div>
                    <div
                        style={{
                            width: 1,
                            height: 20,
                            background: "rgba(255,77,28,0.12)",
                        }}
                    />
                    <div>
                        <span
                            className="text-[13px] mr-2"
                            style={{ color: "rgba(26,10,0,0.45)" }}
                        >
                            Planning:
                        </span>
                        <span className="text-[14px] font-semibold text-text">
                            {trip.name}
                        </span>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div
                        className="flex items-center gap-1.5 rounded-full text-teal text-[12px] font-semibold"
                        style={{
                            padding: "6px 14px",
                            background: "rgba(0,191,165,0.13)",
                        }}
                    >
                        <span
                            className="inline-block rounded-full bg-teal"
                            style={{ width: 6, height: 6 }}
                        />
                        8 members online
                    </div>
                    {avatarUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            src={avatarUrl}
                            alt="Your avatar"
                            className="rounded-full cursor-pointer object-cover"
                            style={{ width: 32, height: 32 }}
                        />
                    ) : (
                        <div
                            className="rounded-full flex items-center justify-center cursor-pointer"
                            style={{
                                width: 32,
                                height: 32,
                                background:
                                    "linear-gradient(135deg, #FF4D1C 0%, #FFB020 100%)",
                                fontSize: 14,
                            }}
                        >
                            👤
                        </div>
                    )}
                </div>
            </div>

            {children}
        </div>
    );
}
