import {AppState} from "../reducer/state";
import React from "react";
import {Action} from "../reducer/Action";
import {MODULES} from "../const";
import {SecondaryButton} from "../components/SecondaryButton";
import {Card} from "../components/Card";
import {PrimaryButton} from "../components/PrimaryButton";

type ModulesScreenProps = {
    state: AppState;
    dispatch: React.Dispatch<Action>;
    goNext: () => void;
    goBack: () => void;
};

export const ModulesScreen = (props: ModulesScreenProps) => {
    const { state, dispatch, goBack, goNext } = props;

    return (
        <Card>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <h2 style={{ margin: 0, fontSize: 18 }}>Модули</h2>
                <SecondaryButton onClick={() => dispatch({ type: "MODULES_SELECT_ALL" })}>
                    Выбрать все
                </SecondaryButton>
            </div>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(180px, auto))",
                    gap: 12,
                    marginTop: 14,
                    justifyContent: "start",
                }}
            >
                {MODULES.map((m) => {
                    const selected = state.modules.includes(m.id);
                    return (
                        <button
                            key={m.id}
                            type="button"
                            onClick={() => dispatch({ type: "MODULES_TOGGLE", id: m.id })}
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                textAlign: "left",
                                padding: 0,
                                borderRadius: 14,
                                border: selected
                                    ? "2px solid #3b82f6"
                                    : "1px solid rgba(0,0,0,0.1)",
                                background: selected ? "rgba(59,130,246,0.1)" : "rgba(0,0,0,0.02)",
                                color: "#1a1a1a",
                                cursor: "pointer",
                                overflow: "hidden",
                                height: 200,
                            }}
                        >
                            <div
                                style={{
                                    width: "100%",
                                    flex: 1,
                                    minHeight: 120,
                                    borderRadius: "12px 12px 0 0",
                                    background: "rgba(0,0,0,0.02)",
                                    border: "none",
                                    borderBottom: "1px dashed rgba(0,0,0,0.15)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    overflow: "hidden",
                                }}
                            >
                                <img
                                    src={m.image}
                                    alt={m.title}
                                    style={{
                                        height: "100%",
                                        width: "auto",
                                        objectFit: "contain",
                                    }}
                                />
                            </div>

                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    padding: 12,
                                }}
                            >
                                <div style={{ fontWeight: 650 }}>{m.title}</div>
                                <div style={{ opacity: 0.7 }}>{selected ? "✓" : ""}</div>
                            </div>
                        </button>
                    );
                })}
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                <SecondaryButton onClick={goBack}>Назад</SecondaryButton>
                <div style={{ flex: 1 }} />
                <PrimaryButton
                    onClick={() => {
                        dispatch({ type: "PLAYERS_RESET_SCORES" });
                        goNext();
                    }}
                >
                    Начать
                </PrimaryButton>
            </div>
        </Card>
    );
}