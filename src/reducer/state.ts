import {Module, Player, Step, HistoryEntry} from "../types";

export type AppState = {
    step: Step;
    players: Player[];
    modules: Module[];
    isEditMode: boolean;
    history: HistoryEntry[];
};