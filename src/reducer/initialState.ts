import {MeepleColor, Player, Step} from "../types";
import {createId} from "../lib";
import {AppState} from "./state";

const makeInitialPlayers = (): Player[] => {
    // По умолчанию 2 игрока, крестики скрыты, цвета разные
    return [
        { id: createId(), name: "", color: MeepleColor.GREEN, score: 0 },
        { id: createId(), name: "", color: MeepleColor.RED, score: 0 },
    ];
}

export const initialState: AppState = {
    step: Step.START,
    players: makeInitialPlayers(),
    modules: [],
    isEditMode: false,
    history: [],
};