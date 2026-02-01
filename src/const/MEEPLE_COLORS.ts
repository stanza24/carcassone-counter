import {MeepleColor} from "../types";

export const MEEPLE_COLORS: Record<
    MeepleColor,
    { label: string; hex: string }
> = {
    [MeepleColor.GREEN]: { label: "Зелёный", hex: "#22c55e" },
    [MeepleColor.BLACK]: { label: "Чёрный", hex: "#111827" },
    [MeepleColor.RED]: { label: "Красный", hex: "#ef4444" },
    [MeepleColor.YELLOW]: { label: "Жёлтый", hex: "#eab308" },
    [MeepleColor.BLUE]: { label: "Синий", hex: "#3b82f6" },
    [MeepleColor.PINK]: { label: "Розовый", hex: "#ec4899" },
};

export const MEEPLE_COLORS_KEYS: MeepleColor[] = [
    MeepleColor.GREEN,
    MeepleColor.BLACK,
    MeepleColor.RED,
    MeepleColor.YELLOW,
    MeepleColor.BLUE,
    MeepleColor.PINK,
];