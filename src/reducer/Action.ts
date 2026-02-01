import {Module, Player, Step, HistoryEntry} from "../types";

export type Action =
    | { type: "NAVIGATE_TO"; step: Step }
    | { type: "PLAYERS_ADD" }
    | { type: "PLAYERS_REMOVE"; id: string }
    | { type: "PLAYERS_UPDATE"; id: string; patch: Partial<Pick<Player, "name" | "color" | "score">> }
    | { type: "PLAYERS_RESET_SCORES" }
    | { type: "PLAYERS_ADD_POINTS"; playerIds: string[]; points: number }
    | { type: "HISTORY_ADD"; entry: HistoryEntry }
    | { type: "HISTORY_CLEAR" }
    | { type: "MODULES_TOGGLE"; id: Module }
    | { type: "MODULES_SELECT_ALL" }
    | { type: "EDITMODE_SET"; value: boolean }
    | { type: "RESET_GAME" };