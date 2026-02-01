export type HistoryEntry = {
    id: string;
    timestamp: number;
    buildingType: "road" | "city" | "monastery";
    points: number;
    basePlayers: Array<{ playerId: string; points: number }>;
    castlePlayers: Array<{ playerId: string; points: number }>;
};

