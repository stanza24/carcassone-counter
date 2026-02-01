import {AppState} from "../reducer/state";
import React from "react";
import {buildFlow} from "../lib/buildFlow";

export const Header = ({ state }: { state: AppState }) => {
    const flow = buildFlow(state);
    const idx = Math.max(0, flow.indexOf(state.step));
    const progress = flow.length <= 1 ? 0 : (idx / (flow.length - 1)) * 100;

    return (
        <div style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <div style={{ fontSize: 13, opacity: 0.6, color: "#1a1a1a" }}>
                    Шаг {idx + 1} / {flow.length}
                </div>
            </div>

            <div
                style={{
                    height: 8,
                    borderRadius: 999,
                    background: "rgba(0,0,0,0.08)",
                    overflow: "hidden",
                    marginTop: 8,
                }}
            >
                <div
                    style={{
                        height: "100%",
                        width: `${progress}%`,
                        background: "#3b82f6",
                    }}
                />
            </div>
        </div>
    );
}
