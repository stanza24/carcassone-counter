import {AppState} from "../reducer/state";
import React, {useMemo} from "react";
import {Action} from "../reducer/Action";
import {MeeplePicker} from "../components/MipplePicker";
import {SecondaryButton} from "../components/SecondaryButton";
import {PrimaryButton} from "../components/PrimaryButton";
import {Card} from "../components/Card";
import {Input} from "../components/Input";
import {IconButton} from "../components/IconButton";

export type PlayersScreenProps = {
    state: AppState;
    dispatch: React.Dispatch<Action>;
    goNext: () => void;
    goBack: () => void;
};

export const PlayersScreen = (props: PlayersScreenProps) => {
    const { state, dispatch, goNext } = props;

    const canRemove = state.players.length > 2;
    const usedColorsAll = state.players.map((p) => p.color);

    const isValid = useMemo(() => {
        // Минимальная валидация: все имена не пустые (и игроков минимум 2)
        if (state.players.length < 2) return false;
        return state.players.every((p) => p.name.trim().length > 0);
    }, [state.players]);

    return (
        <Card>
            <h2 style={{ margin: 0, fontSize: 18 }}>Игроки</h2>
            <p style={{ marginTop: 6, opacity: 0.75 }}>Введи имена и выбери миплов.</p>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12 }}>
                {state.players.map((p, idx) => {
                    const usedExceptMe = usedColorsAll.filter((c, i) => i !== idx);
                    return (
                        <div
                            key={p.id}
                            style={{
                                display: "grid",
                                gridTemplateColumns: "22px 1fr auto auto",
                                gap: 10,
                                alignItems: "center",
                            }}
                        >
                            <div style={{ opacity: 0.65, fontVariantNumeric: "tabular-nums" }}>{idx + 1}.</div>

                            <Input value={p.name} placeholder={`Игрок ${idx + 1}`} onChange={(value) => dispatch({ type: "PLAYERS_UPDATE", id: p.id, patch: { name: value } })} />

                            <MeeplePicker
                                value={p.color}
                                usedColors={usedExceptMe}
                                onChange={(c) => dispatch({ type: "PLAYERS_UPDATE", id: p.id, patch: { color: c } })}
                            />

                            {canRemove ? (
                                <IconButton
                                    title='Удалить'
                                    onClick={() => dispatch({ type: "PLAYERS_REMOVE", id: p.id })}
                                >✕</IconButton>
                            ) : (
                                <div />
                            )}
                        </div>
                    );
                })}
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                <SecondaryButton onClick={() => dispatch({ type: "PLAYERS_ADD" })}>+ Добавить</SecondaryButton>
                <div style={{ flex: 1 }} />
                <PrimaryButton disabled={!isValid} onClick={goNext}>
                    Далее
                </PrimaryButton>
            </div>
        </Card>
    );
}