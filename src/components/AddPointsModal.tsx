import React, { useState, useMemo } from "react";
import { AppState } from "../reducer/state";
import { Module, MeepleColor } from "../types";
import { MEEPLE_COLORS, MEEPLE_COLORS_KEYS } from "../const";
import { MeepleIcon } from "./MeepleIcon";
import { PrimaryButton } from "./PrimaryButton";
import { SecondaryButton } from "./SecondaryButton";
import { Input } from "./Input";
import roadImage from "../images/road.png";
import cityImage from "../images/city.png";
import monasteryImage from "../images/monastery.png";
import tavernImage from "../images/tavern.jpg";
import castleImage from "../images/castle.png";
import { plural } from "../lib/plural";

type BuildingType = "road" | "city" | "monastery";

type AddPointsModalProps = {
    state: AppState;
    playerId: string;
    onClose: () => void;
    onConfirm: (
        points: number,
        basePlayerIds: string[],
        castlePlayerIds: string[],
        buildingType: "road" | "city" | "monastery"
    ) => void;
};

export const AddPointsModal = (props: AddPointsModalProps) => {
    const { state, playerId, onClose, onConfirm } = props;

    const [step, setStep] = useState<1 | 2 | 3>(1);
    const [buildingType, setBuildingType] = useState<BuildingType | null>(null);
    const [roadTiles, setRoadTiles] = useState(2);
    const [roadTavern, setRoadTavern] = useState(false);
    const [cityTiles, setCityTiles] = useState(2);
    const [cityShields, setCityShields] = useState(0);
    const [cityEndGame, setCityEndGame] = useState(false);
    const [monasteryTiles, setMonasteryTiles] = useState(2);
    const [selectedCastlePlayers, setSelectedCastlePlayers] = useState<string[]>([]);
    const [additionalMeepleColors, setAdditionalMeepleColors] = useState<MeepleColor[]>([]);

    const player = state.players.find((p) => p.id === playerId);
    const hasCastles = state.modules.includes(Module.CASTLES);
    const hasTaverns = state.modules.includes(Module.TAVERNS);

    const calculatePoints = (): number => {
        if (!buildingType) return 0;

        if (buildingType === "road") {
            const base = roadTiles;
            return hasTaverns && roadTavern ? base * 2 : base;
        }

        if (buildingType === "city") {
            const base = cityTiles + cityShields;
            return cityEndGame ? base : base * 2;
        }

        if (buildingType === "monastery") {
            return monasteryTiles;
        }

        return 0;
    };

    const points = calculatePoints();

    const allPlayerIds = useMemo(() => {
        if (!player) return [];
        const base = [playerId];
        const additional = state.players
            .filter((p) => additionalMeepleColors.includes(p.color))
            .map((p) => p.id);
        return [...base, ...additional];
    }, [playerId, additionalMeepleColors, state.players, player]);

    if (!player) return null;

    const handleClose = () => {
        setStep(1);
        setBuildingType(null);
        setRoadTiles(2);
        setRoadTavern(false);
        setCityTiles(2);
        setCityShields(0);
        setCityEndGame(false);
        setMonasteryTiles(2);
        setSelectedCastlePlayers([]);
        setAdditionalMeepleColors([]);
        onClose();
    };

    const handleConfirm = () => {
        if (!buildingType) return;
        const basePlayerIds = allPlayerIds;
        const castlePlayerIds = step === 3 ? selectedCastlePlayers : [];
        onConfirm(points, basePlayerIds, castlePlayerIds, buildingType);
        handleClose();
    };

    const handleBuildingTypeSelect = (type: BuildingType) => {
        setBuildingType(type);
        setStep(2);
    };

    const handleBack = () => {
        if (step === 2) {
            setStep(1);
            setBuildingType(null);
        } else if (step === 3) {
            setStep(2);
            setSelectedCastlePlayers([]);
        }
    };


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
                    handleClose();
                }
            }}
        >
            <div
                style={{
                    background: "#ffffff",
                    borderRadius: 18,
                    padding: 20,
                    maxWidth: 500,
                    width: "100%",
                    maxHeight: "90vh",
                    overflow: "auto",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <div
                    style={{
                        marginBottom: 16,
                        paddingBottom: 12,
                        borderBottom: "1px solid rgba(0,0,0,0.1)",
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            marginBottom: 12,
                        }}
                    >
                        <MeepleIcon color={MEEPLE_COLORS[player.color].hex} size={24} />
                        <div style={{ flex: 1, fontWeight: 600 }}>{player.name}</div>
                        <button
                            type="button"
                            onClick={handleClose}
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
                    {buildingType !== "monastery" && (
                        <>
                            <div style={{ fontSize: 12, color: "#666", marginBottom: 8 }}>
                                Дополнительные миплы (если строение закрыли вместе):
                            </div>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                                {MEEPLE_COLORS_KEYS.filter((c) => {
                            if (c === player.color) return false;
                            return state.players.some((p) => p.color === c);
                        }).map((color) => {
                            const isSelected = additionalMeepleColors.includes(color);
                            const colorPlayer = state.players.find((p) => p.color === color);
                            return (
                                <button
                                    key={color}
                                    type="button"
                                    onClick={() => {
                                        if (isSelected) {
                                            setAdditionalMeepleColors(additionalMeepleColors.filter((c) => c !== color));
                                        } else {
                                            setAdditionalMeepleColors([...additionalMeepleColors, color]);
                                        }
                                    }}
                                    title={colorPlayer?.name || MEEPLE_COLORS[color].label}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 6,
                                        padding: "6px 10px",
                                        borderRadius: 8,
                                        border: isSelected ? "2px solid #3b82f6" : "1px solid rgba(0,0,0,0.1)",
                                        background: isSelected ? "rgba(59,130,246,0.1)" : "rgba(0,0,0,0.02)",
                                        cursor: "pointer",
                                        transition: "all 0.2s",
                                    }}
                                >
                                    <MeepleIcon color={MEEPLE_COLORS[color].hex} size={18} />
                                    {colorPlayer && (
                                        <span style={{ fontSize: 12 }}>{colorPlayer.name}</span>
                                    )}
                                </button>
                            );
                        })}
                            </div>
                        </>
                    )}
                </div>

                {step === 1 && (
                    <div>
                        <h3 style={{ margin: "0 0 16px 0", fontSize: 16 }}>Выбери тип строения</h3>
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(3, 1fr)",
                                gap: 12,
                            }}
                        >
                            {[
                                { type: "road" as BuildingType, label: "Дорога", image: roadImage },
                                { type: "city" as BuildingType, label: "Город", image: cityImage },
                                { type: "monastery" as BuildingType, label: "Сад/Монастырь", image: monasteryImage },
                            ].map((item) => (
                                <button
                                    key={item.type}
                                    type="button"
                                    onClick={() => handleBuildingTypeSelect(item.type)}
                                    style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        padding: 16,
                                        borderRadius: 12,
                                        border: "1px solid rgba(0,0,0,0.1)",
                                        background: "rgba(0,0,0,0.02)",
                                        cursor: "pointer",
                                        transition: "all 0.2s",
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = "rgba(0,0,0,0.04)";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = "rgba(0,0,0,0.02)";
                                    }}
                                >
                                    <div
                                        style={{
                                            width: 60,
                                            height: 60,
                                            borderRadius: 8,
                                            background: "rgba(0,0,0,0.05)",
                                            marginBottom: 8,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            overflow: "hidden",
                                        }}
                                    >
                                        <img
                                            src={item.image}
                                            alt={item.label}
                                            style={{
                                                width: "100%",
                                                height: "100%",
                                                objectFit: "cover",
                                            }}
                                        />
                                    </div>
                                    <div style={{ fontSize: 13, fontWeight: 500 }}>{item.label}</div>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {step === 2 && buildingType && (
                    <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                            <SecondaryButton onClick={handleBack} style={{ padding: "6px 12px", fontSize: 14 }}>
                                ← Назад
                            </SecondaryButton>
                            <h3 style={{ margin: 0, fontSize: 16 }}>
                                {buildingType === "road" && "Дорога"}
                                {buildingType === "city" && "Город"}
                                {buildingType === "monastery" && "Сад/Монастырь"}
                            </h3>
                        </div>

                        {buildingType === "road" && (
                            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                    <label style={{ minWidth: 100, fontSize: 14 }}>Тайлов:</label>
                                    <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1 }}>
                                        <button
                                            type="button"
                                            onClick={() => setRoadTiles(Math.max(1, roadTiles - 1))}
                                            style={{
                                                width: 32,
                                                height: 32,
                                                borderRadius: 8,
                                                border: "1px solid rgba(0,0,0,0.1)",
                                                background: "rgba(0,0,0,0.04)",
                                                cursor: "pointer",
                                            }}
                                        >
                                            −
                                        </button>
                                        <Input
                                            inputMode="numeric"
                                            value={String(roadTiles)}
                                            onChange={(v) => {
                                                const n = Number(v);
                                                if (!isNaN(n) && n >= 1) setRoadTiles(Math.floor(n));
                                            }}
                                            style={{ width: 80, textAlign: "center" }}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setRoadTiles(roadTiles + 1)}
                                            style={{
                                                width: 32,
                                                height: 32,
                                                borderRadius: 8,
                                                border: "1px solid rgba(0,0,0,0.1)",
                                                background: "rgba(0,0,0,0.04)",
                                                cursor: "pointer",
                                            }}
                                        >
                                            +
                                        </button>
                                        {hasTaverns && (
                                            <button
                                                type="button"
                                                onClick={() => setRoadTavern(!roadTavern)}
                                                style={{
                                                    marginLeft: "auto",
                                                    padding: 0,
                                                    width: 40,
                                                    height: 40,
                                                    borderRadius: 8,
                                                    border: roadTavern ? "2px solid #3b82f6" : "1px solid rgba(0,0,0,0.1)",
                                                    background: roadTavern ? "rgba(59,130,246,0.1)" : "rgba(0,0,0,0.02)",
                                                    cursor: "pointer",
                                                    overflow: "hidden",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                }}
                                            >
                                                <img
                                                    src={tavernImage}
                                                    alt="Таверна"
                                                    style={{
                                                        width: "100%",
                                                        height: "100%",
                                                        objectFit: "cover",
                                                    }}
                                                />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {buildingType === "city" && (
                            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                    <label style={{ minWidth: 100, fontSize: 14 }}>Тайлов:</label>
                                    <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1 }}>
                                        <button
                                            type="button"
                                            onClick={() => setCityTiles(Math.max(1, cityTiles - 1))}
                                            style={{
                                                width: 32,
                                                height: 32,
                                                borderRadius: 8,
                                                border: "1px solid rgba(0,0,0,0.1)",
                                                background: "rgba(0,0,0,0.04)",
                                                cursor: "pointer",
                                            }}
                                        >
                                            −
                                        </button>
                                        <Input
                                            inputMode="numeric"
                                            value={String(cityTiles)}
                                            onChange={(v) => {
                                                const n = Number(v);
                                                if (!isNaN(n) && n >= 1) setCityTiles(Math.floor(n));
                                            }}
                                            style={{ width: 80, textAlign: "center" }}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setCityTiles(cityTiles + 1)}
                                            style={{
                                                width: 32,
                                                height: 32,
                                                borderRadius: 8,
                                                border: "1px solid rgba(0,0,0,0.1)",
                                                background: "rgba(0,0,0,0.04)",
                                                cursor: "pointer",
                                            }}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                    <label style={{ minWidth: 100, fontSize: 14 }}>🛡️ Щитов:</label>
                                    <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1 }}>
                                        <button
                                            type="button"
                                            onClick={() => setCityShields(Math.max(0, cityShields - 1))}
                                            style={{
                                                width: 32,
                                                height: 32,
                                                borderRadius: 8,
                                                border: "1px solid rgba(0,0,0,0.1)",
                                                background: "rgba(0,0,0,0.04)",
                                                cursor: "pointer",
                                            }}
                                        >
                                            −
                                        </button>
                                        <Input
                                            inputMode="numeric"
                                            value={String(cityShields)}
                                            onChange={(v) => {
                                                const n = Number(v);
                                                if (!isNaN(n) && n >= 0) setCityShields(Math.floor(n));
                                            }}
                                            style={{ width: 80, textAlign: "center" }}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setCityShields(cityShields + 1)}
                                            style={{
                                                width: 32,
                                                height: 32,
                                                borderRadius: 8,
                                                border: "1px solid rgba(0,0,0,0.1)",
                                                background: "rgba(0,0,0,0.04)",
                                                cursor: "pointer",
                                            }}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                    <label style={{ minWidth: 100, fontSize: 14 }} />
                                    <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1 }}>
                                        <input
                                            type="checkbox"
                                            checked={cityEndGame}
                                            onChange={(e) => setCityEndGame(e.target.checked)}
                                            style={{
                                                width: 18,
                                                height: 18,
                                                cursor: "pointer",
                                            }}
                                        />
                                        <label style={{ fontSize: 14, cursor: "pointer" }}>Конец игры</label>
                                    </div>
                                </div>
                            </div>
                        )}

                        {buildingType === "monastery" && (
                            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                    <label style={{ minWidth: 100, fontSize: 14 }}>Тайлов:</label>
                                    <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1 }}>
                                        <input
                                            type="range"
                                            min={2}
                                            max={9}
                                            value={monasteryTiles}
                                            onChange={(e) => setMonasteryTiles(Number(e.target.value))}
                                            style={{ flex: 1 }}
                                        />
                                        <div style={{ minWidth: 30, textAlign: "center", fontWeight: 600 }}>
                                            {monasteryTiles}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div style={{ marginTop: 20, padding: 12, background: "rgba(0,0,0,0.02)", borderRadius: 8 }}>
                            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Начисление очков:</div>
                            {allPlayerIds.map((id) => {
                                const p = state.players.find((player) => player.id === id);
                                if (!p) return null;
                                return (
                                    <div
                                        key={id}
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 8,
                                            marginBottom: 6,
                                        }}
                                    >
                                        <MeepleIcon color={MEEPLE_COLORS[p.color].hex} size={20} />
                                        <span style={{ fontSize: 13, flex: 1 }}>{p.name}</span>
                                        <span style={{ fontSize: 13, fontWeight: 600 }}>
                                            {points} {plural(["очко", "очка", "очков"], points)}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>

                        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                            {hasCastles ? (
                                <PrimaryButton onClick={() => setStep(3)} style={{ flex: 1 }}>
                                    Далее
                                </PrimaryButton>
                            ) : (
                                <PrimaryButton onClick={handleConfirm} style={{ flex: 1 }}>
                                    Подтвердить
                                </PrimaryButton>
                            )}
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                            <SecondaryButton onClick={handleBack} style={{ padding: "6px 12px", fontSize: 14 }}>
                                ← Назад
                            </SecondaryButton>
                            <h3 style={{ margin: 0, fontSize: 16 }}>Выбери игроков для замка</h3>
                            <img
                                src={castleImage}
                                alt="Замок"
                                style={{
                                    width: 24,
                                    height: 24,
                                    objectFit: "contain",
                                }}
                            />
                        </div>

                        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
                            {state.players.map((p) => {
                                const isSelected = selectedCastlePlayers.includes(p.id);
                                return (
                                    <button
                                        key={p.id}
                                        type="button"
                                        onClick={() => {
                                            if (isSelected) {
                                                setSelectedCastlePlayers(selectedCastlePlayers.filter((id) => id !== p.id));
                                            } else {
                                                setSelectedCastlePlayers([...selectedCastlePlayers, p.id]);
                                            }
                                        }}
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 8,
                                            padding: "8px 12px",
                                            borderRadius: 10,
                                            border: isSelected ? "2px solid #3b82f6" : "1px solid rgba(0,0,0,0.1)",
                                            background: isSelected ? "rgba(59,130,246,0.1)" : "rgba(0,0,0,0.02)",
                                            cursor: "pointer",
                                        }}
                                    >
                                        <MeepleIcon color={MEEPLE_COLORS[p.color].hex} size={20} />
                                        <span style={{ fontSize: 13 }}>{p.name}</span>
                                    </button>
                                );
                            })}
                        </div>

                        <div style={{ marginTop: 20, padding: 12, background: "rgba(0,0,0,0.02)", borderRadius: 8, marginBottom: 20 }}>
                            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Начисление очков:</div>
                            {allPlayerIds.map((id) => {
                                const p = state.players.find((player) => player.id === id);
                                if (!p) return null;
                                const isCastlePlayer = selectedCastlePlayers.includes(id);
                                const totalPoints = isCastlePlayer ? points * 2 : points;
                                return (
                                    <div
                                        key={id}
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 8,
                                            marginBottom: 6,
                                        }}
                                    >
                                        <MeepleIcon color={MEEPLE_COLORS[p.color].hex} size={20} />
                                        <span style={{ fontSize: 13, flex: 1 }}>{p.name}</span>
                                        <span style={{ fontSize: 13, fontWeight: 600 }}>
                                            {totalPoints} {plural(["очко", "очка", "очков"], totalPoints)}
                                        </span>
                                    </div>
                                );
                            })}
                            {selectedCastlePlayers
                                .filter((id) => !allPlayerIds.includes(id))
                                .map((id) => {
                                    const p = state.players.find((player) => player.id === id);
                                    if (!p) return null;
                                    return (
                                        <div
                                            key={id}
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 8,
                                                marginBottom: 6,
                                            }}
                                        >
                                            <MeepleIcon color={MEEPLE_COLORS[p.color].hex} size={20} />
                                            <span style={{ fontSize: 13, flex: 1 }}>{p.name}</span>
                                            <span style={{ fontSize: 13, fontWeight: 600 }}>
                                                {points} {plural(["очко", "очка", "очков"], points)}
                                            </span>
                                        </div>
                                    );
                                })}
                        </div>

                        <div style={{ display: "flex", gap: 10 }}>
                            <PrimaryButton onClick={handleConfirm} style={{ flex: 1 }}>
                                Подтвердить
                            </PrimaryButton>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

