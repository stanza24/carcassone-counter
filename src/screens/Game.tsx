import {AppState} from "../reducer/state";
import React, { useState } from "react";
import {Action} from "../reducer/Action";
import {MeeplePicker} from "../components/MipplePicker";
import {SecondaryButton} from "../components/SecondaryButton";
import {Card} from "../components/Card";
import {Input} from "../components/Input";
import {PrimaryButton} from "../components/PrimaryButton";
import {IconButton} from "../components/IconButton";
import {AddPointsModal} from "../components/AddPointsModal";
import {HistoryModal} from "../components/HistoryModal";
import {createId} from "../lib";

type GameScreenProps = {
    state: AppState;
    dispatch: React.Dispatch<Action>;
    goNext: () => void;
    goBack: () => void;
};

export const GameScreen = (props: GameScreenProps) => {
    const { state, dispatch } = props;
    const [addPointsPlayerId, setAddPointsPlayerId] = useState<string | null>(null);
    const [showHistory, setShowHistory] = useState(false);
    const [showResetConfirm, setShowResetConfirm] = useState(false);

    const usedColors = state.players.map((p) => p.color);

    const onToggleEdit = () => {
        dispatch({ type: "EDITMODE_SET", value: !state.isEditMode });
    };

    const onAddPoints = (playerId: string) => {
        setAddPointsPlayerId(playerId);
    };

    const handleAddPointsConfirm = (
        points: number,
        basePlayerIds: string[],
        castlePlayerIds: string[],
        buildingType: "road" | "city" | "monastery"
    ) => {
        dispatch({ type: "PLAYERS_ADD_POINTS", playerIds: basePlayerIds, points });
        if (castlePlayerIds.length > 0) {
            dispatch({ type: "PLAYERS_ADD_POINTS", playerIds: castlePlayerIds, points });
        }

        const basePlayers: Array<{ playerId: string; points: number }> = basePlayerIds.map((id) => ({
            playerId: id,
            points,
        }));

        const castlePlayers: Array<{ playerId: string; points: number }> = castlePlayerIds.map((id) => ({
            playerId: id,
            points,
        }));

        dispatch({
            type: "HISTORY_ADD",
            entry: {
                id: createId(),
                timestamp: Date.now(),
                buildingType,
                points,
                basePlayers,
                castlePlayers,
            },
        });

        setAddPointsPlayerId(null);
    };

    return (
        <Card>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <div style={{ flex: 1 }}>
                    <h2 style={{ margin: 0, fontSize: 18 }}>Игра</h2>
                    <p style={{ marginTop: 6, opacity: 0.75 }}>
                        {state.isEditMode
                            ? "Режим редактирования: можно править имена, миплов, очки, удалять/добавлять игроков."
                            : "Добавляй очки по ходу партии."}
                    </p>
                </div>

                <div style={{ display: "flex", gap: 10 }}>
                    <SecondaryButton onClick={() => setShowHistory(true)}>История</SecondaryButton>
                    <SecondaryButton onClick={onToggleEdit}>
                        {state.isEditMode ? "Готово" : "Редактировать"}
                    </SecondaryButton>
                </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 14 }}>
                {state.players.map((p, idx) => {
                    const usedExceptMe = usedColors.filter((c, i) => i !== idx);

                    return (
                        <div
                            key={p.id}
                            style={{
                                display: "grid",
                                gridTemplateColumns: "1fr auto auto",
                                gap: 10,
                                alignItems: "center",
                                padding: 10,
                                borderRadius: 14,
                                border: "1px solid rgba(0,0,0,0.1)",
                                background: "rgba(0,0,0,0.02)",
                            }}
                        >
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                <MeeplePicker
                                    value={p.color}
                                    usedColors={usedExceptMe}
                                    onChange={(c) => dispatch({ type: "PLAYERS_UPDATE", id: p.id, patch: { color: c } })}
                                    disabled={!state.isEditMode}
                                />

                                {state.isEditMode ? (
                                    <Input value={p.name} onChange={(value) => dispatch({ type: "PLAYERS_UPDATE", id: p.id, patch: { name: value } })} />
                                ) : (
                                    <div style={{ fontWeight: 650 }}>{p.name || `Игрок ${idx + 1}`}</div>
                                )}
                            </div>

                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                {state.isEditMode ? (
                                    <Input inputMode="numeric" value={String(p.score)} onChange={(value) => {
                                        const v = value.trim();
                                        const n = v === "" ? 0 : Number(v);
                                        dispatch({
                                            type: "PLAYERS_UPDATE",
                                            id: p.id,
                                            patch: { score: Number.isFinite(n) ? Math.max(0, Math.floor(n)) : p.score },
                                        });
                                    }} style={{width: 90, textAlign: 'right'}} />
                                ) : (
                                    <div style={{ fontVariantNumeric: "tabular-nums", fontSize: 18, fontWeight: 750 }}>
                                        {p.score}
                                    </div>
                                )}

                                {state.isEditMode ? null : <PrimaryButton onClick={() => onAddPoints(p.id)}>+ Очки</PrimaryButton>}
                            </div>

                            {state.isEditMode && state.players.length > 2 ? (
                                <IconButton title="Удалить игрока" onClick={() => dispatch({ type: "PLAYERS_REMOVE", id: p.id })}>✕</IconButton>
                            ) : (
                                <div />
                            )}
                        </div>
                    );
                })}
            </div>

            {state.isEditMode && (
                <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
                    <SecondaryButton onClick={() => dispatch({ type: "PLAYERS_ADD" })}>+ Добавить игрока</SecondaryButton>
                    <div style={{ flex: 1 }} />
                    <SecondaryButton
                        onClick={() => {
                            dispatch({ type: "PLAYERS_RESET_SCORES" });
                        }}
                    >
                        Сбросить очки
                    </SecondaryButton>
                    <div style={{ position: "relative", display: "inline-block" }}>
                        <SecondaryButton onClick={() => setShowResetConfirm(true)}>Новая игра</SecondaryButton>
                        {showResetConfirm && (
                            <div
                                style={{
                                    position: "absolute",
                                    bottom: "calc(100% + 8px)",
                                    right: 0,
                                    padding: 12,
                                    borderRadius: 12,
                                    background: "#ffffff",
                                    border: "1px solid rgba(0,0,0,0.1)",
                                    boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                                    zIndex: 100,
                                    minWidth: 200,
                                }}
                            >
                                <div style={{ fontSize: 13, marginBottom: 12 }}>
                                    Начать новую игру? Все данные будут потеряны.
                                </div>
                                <div style={{ display: "flex", gap: 8 }}>
                                    <SecondaryButton
                                        onClick={() => {
                                            dispatch({ type: "RESET_GAME" });
                                            setShowResetConfirm(false);
                                        }}
                                        style={{ flex: 1, padding: "6px 12px", fontSize: 13 }}
                                    >
                                        Да
                                    </SecondaryButton>
                                    <SecondaryButton
                                        onClick={() => setShowResetConfirm(false)}
                                        style={{ flex: 1, padding: "6px 12px", fontSize: 13 }}
                                    >
                                        Нет
                                    </SecondaryButton>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {addPointsPlayerId && (
                <AddPointsModal
                    state={state}
                    playerId={addPointsPlayerId}
                    onClose={() => setAddPointsPlayerId(null)}
                    onConfirm={handleAddPointsConfirm}
                />
            )}

            {showHistory && (
                <HistoryModal state={state} onClose={() => setShowHistory(false)} />
            )}
        </Card>
    );
}