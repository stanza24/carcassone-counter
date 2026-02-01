import {AppState} from "../reducer/state";
import React from "react";
import {Action} from "../reducer/Action";
import {Card} from "../components/Card";
import {PrimaryButton} from "../components/PrimaryButton";

export type StartScreenProps = {
    state: AppState;
    dispatch: React.Dispatch<Action>;
    goNext: () => void;
    goBack: () => void;
};

export const StartScreen = (props: StartScreenProps) => {
    const { goNext } = props;

    return (
        <Card>
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: "300px",
                }}
            >
                <PrimaryButton
                    onClick={goNext}
                    style={{
                        padding: "16px 32px",
                        fontSize: 18,
                    }}
                >
                    Новая игра
                </PrimaryButton>
            </div>
        </Card>
    );
}