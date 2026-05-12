export type TripIdea = {
    id: number;
    name: string;
    country: string;
    days: number;
    tags: string[];
    price: number;
    color: string;
    highlights: string[];
    desc: string;
    images?: string[];
};

export const TRIP_IDEAS: TripIdea[] = [
    {
        id: 1,
        name: "Bali Group Retreat",
        country: "Indonesia",
        days: 10,
        tags: ["Beach", "Culture", "Wellness"],
        price: 1840,
        color: "#FF5A36",
        highlights: [
            "Private villa with pool",
            "Temple ceremony tour",
            "Cooking class",
            "Sunset cliff bar",
        ],
        desc: "Escape to paradise with your crew. Private villas, world-class sunsets, and spiritual experiences that bond groups for life.",
    },
    {
        id: 2,
        name: "Tokyo Adventure",
        country: "Japan",
        days: 7,
        tags: ["City", "Food", "Culture"],
        price: 2200,
        color: "#FFB830",
        highlights: [
            "Robot restaurant",
            "Tsukiji market tour",
            "Teamlab digital art",
            "Fuji day trip",
        ],
        desc: "The ultimate group city experience. Neon-lit streets, incredible food, and enough activities to fill every minute.",
    },
    {
        id: 3,
        name: "Greek Island Hopping",
        country: "Greece",
        days: 10,
        tags: ["Beach", "Nightlife", "Food"],
        price: 2650,
        color: "#00D4B4",
        highlights: [
            "Private yacht charter",
            "Santorini caldera views",
            "Mykonos nightlife",
            "Sea cave kayaking",
        ],
        desc: "Sail through paradise. Hop between the most stunning islands in the Mediterranean with your whole crew.",
    },
];
