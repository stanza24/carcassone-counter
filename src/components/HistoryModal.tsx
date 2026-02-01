import React from "react";
import { AppState } from "../reducer/state";
import { HistoryEntry } from "../types";
import { MEEPLE_COLORS } from "../const";
import { MeepleIcon } from "./MeepleIcon";
import { plural } from "../lib/plural";
import castleImage from "../images/castle.png";

type HistoryModalProps = {
    state: AppState;
    onClose: () => void;
};

const formatTime = (timestamp: number): string => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
};

const getBuildingTypeLabel = (type: HistoryEntry["buildingType"]): string => {
    switch (type) {
        case "road":
            return "Дорога";
        case "city":
            return "Город";
        case "monastery":
            return "Сад/Монастырь";
    }
};

export const HistoryModal = (props: HistoryModalProps) => {
    const { state, onClose } = props;

    return (
        <div
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: "rgba(0,0,0,0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 1000,
                padding: 20,
            }}
            onClick={(e) => {
                if (e.target === e.currentTarget) {
                    onClose();
                }
            }}
        >
            <div
                style={{
                    background: "#ffffff",
                    borderRadius: 18,
                    padding: 20,
                    maxWidth: 600,
                    width: "100%",
                    maxHeight: "90vh",
                    overflow: "auto",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: 20,
                        paddingBottom: 12,
                        borderBottom: "1px solid rgba(0,0,0,0.1)",
                    }}
                >
                    <h2 style={{ margin: 0, fontSize: 20 }}>История начислений</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        style={{
                            background: "none",
                            border: "none",
                            fontSize: 24,
                            cursor: "pointer",
                            color: "#666",
                            padding: 0,
                            width: 32,
                            height: 32,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        ×
                    </button>
                </div>

                {state.history.length === 0 ? (
                    <div style={{ textAlign: "center", padding: 40, opacity: 0.6 }}>
                        История пуста
                    </div>
                ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        {state.history
                            .slice()
                            .reverse()
                            .map((entry) => {
                                const allPlayerIds = new Set([
                                    ...entry.basePlayers.map((p) => p.playerId),
                                    ...entry.castlePlayers.map((p) => p.playerId),
                                ]);

                                const playersWithInfo = Array.from(allPlayerIds).map((playerId) => {
                                    const player = state.players.find((pl) => pl.id === playerId);
                                    if (!player) return null;

                                    const baseEntry = entry.basePlayers.find((p) => p.playerId === playerId);
                                    const castleEntry = entry.castlePlayers.find((p) => p.playerId === playerId);

                                    return {
                                        playerId,
                                        player,
                                        basePoints: baseEntry?.points ?? 0,
                                        castlePoints: castleEntry?.points ?? 0,
                                    };
                                }).filter((p): p is NonNullable<typeof p> => p !== null);

                                return (
                                    <div
                                        key={entry.id}
                                        style={{
                                            padding: 12,
                                            borderRadius: 12,
                                            border: "1px solid rgba(0,0,0,0.1)",
                                            background: "rgba(0,0,0,0.02)",
                                        }}
                                    >
                                        <div
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "space-between",
                                                marginBottom: 8,
                                            }}
                                        >
                                            <div style={{ fontSize: 14, fontWeight: 600 }}>
                                                {getBuildingTypeLabel(entry.buildingType)}
                                            </div>
                                            <div style={{ fontSize: 12, opacity: 0.6 }}>
                                                {formatTime(entry.timestamp)}
                                            </div>
                                        </div>
                                        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                            {playersWithInfo.map(({ playerId, player, basePoints, castlePoints }) => (
                                                <div key={playerId} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                                                    <div
                                                        style={{
                                                            display: "flex",
                                                            alignItems: "center",
                                                            gap: 8,
                                                        }}
                                                    >
                                                        <MeepleIcon color={MEEPLE_COLORS[player.color].hex} size={18} />
                                                        <span style={{ fontSize: 13, flex: 1 }}>{player.name}</span>
                                                        {basePoints > 0 && (
                                                            <span style={{ fontSize: 13, fontWeight: 600 }}>
                                                                +{basePoints} {plural(["очко", "очка", "очков"], basePoints)}
                                                            </span>
                                                        )}
                                                    </div>
                                                    {castlePoints > 0 && (
                                                        <div
                                                            style={{
                                                                display: "flex",
                                                                alignItems: "center",
                                                                marginLeft: 26,
                                                            }}
                                                        >
                                                            <span style={{ fontSize: 13, flex: 1 }} />
                                                            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                                                                <img
                                                                    src={castleImage}
                                                                    alt="Замок"
                                                                    style={{
                                                                        width: 16,
                                                                        height: 16,
                                                                        objectFit: "contain",
                                                                    }}
                                                                />
                                                                <span style={{ fontSize: 13, fontWeight: 600 }}>
                                                                    +{castlePoints} {plural(["очко", "очка", "очков"], castlePoints)}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                    </div>
                )}

                {state.history.length > 0 && (
                    <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                    </div>
                )}
            </div>
        </div>
    );
};

