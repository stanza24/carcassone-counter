import {MeepleColor} from "../types";
import {useEffect, useMemo, useRef, useState} from "react";
import {MEEPLE_COLORS, MEEPLE_COLORS_KEYS} from "../const";
import {MeepleIcon} from "./MeepleIcon";

export type MeeplePickerProps = {
    value: MeepleColor;
    usedColors: MeepleColor[];
    onChange: (c: MeepleColor) => void;
    disabled?: boolean;
};

export const MeeplePicker = (props: MeeplePickerProps) => {
    const { value, usedColors, onChange, disabled } = props;
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement | null>(null);

    const availableOptions = useMemo(() => {
        return MEEPLE_COLORS_KEYS.filter((c) => c === value || !usedColors.includes(c));
    }, [usedColors, value]);

    useEffect(() => {
        function onDocClick(e: MouseEvent) {
            if (!open) return;
            const el = rootRef.current;
            if (!el) return;
            if (e.target instanceof Node && el.contains(e.target)) return;
            setOpen(false);
        }
        document.addEventListener("mousedown", onDocClick);
        return () => document.removeEventListener("mousedown", onDocClick);
    }, [open]);

    const color = MEEPLE_COLORS[value];

    return (
        <div ref={rootRef} style={{ position: "relative", display: "inline-block" }}>
            <div
                onClick={() => !disabled && setOpen((v) => !v)}
                title={color.label}
                style={{
                    display: "inline-block",
                    cursor: disabled ? "not-allowed" : "pointer",
                    transition: "transform 0.2s, opacity 0.2s",
                }}
                onMouseEnter={(e) => {
                    if (!disabled) {
                        e.currentTarget.style.transform = "scale(1.1)";
                    }
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                }}
            >
                <MeepleIcon color={color.hex} size={32} />
            </div>

            {open && !disabled && (
                <div
                    role="dialog"
                    style={{
                        position: "absolute",
                        zIndex: 50,
                        top: "calc(100% + 8px)",
                        left: 0,
                        padding: 12,
                        borderRadius: 12,
                        background: "#ffffff",
                        border: "1px solid rgba(0,0,0,0.1)",
                        boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                    }}
                >
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(3, 1fr)",
                            gap: 10,
                            justifyContent: "center",
                        }}
                    >
                        {availableOptions.map((c) => {
                            const meta = MEEPLE_COLORS[c];
                            const isActive = c === value;
                            return (
                                <div
                                    key={c}
                                    onClick={() => {
                                        onChange(c);
                                        setOpen(false);
                                    }}
                                    title={meta.label}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        padding: 8,
                                        borderRadius: 10,
                                        border: isActive
                                            ? "2px solid #3b82f6"
                                            : "1px solid rgba(0,0,0,0.1)",
                                        background: isActive
                                            ? "rgba(59,130,246,0.1)"
                                            : "rgba(0,0,0,0.02)",
                                        cursor: "pointer",
                                        transition: "all 0.2s",
                                    }}
                                    onMouseEnter={(e) => {
                                        if (!isActive) {
                                            e.currentTarget.style.background =
                                                "rgba(0,0,0,0.04)";
                                            e.currentTarget.style.transform = "scale(1.1)";
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (!isActive) {
                                            e.currentTarget.style.background =
                                                "rgba(0,0,0,0.02)";
                                            e.currentTarget.style.transform = "scale(1)";
                                        }
                                    }}
                                >
                                    <MeepleIcon color={meta.hex} size={32} />
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
    </div>
);
}
