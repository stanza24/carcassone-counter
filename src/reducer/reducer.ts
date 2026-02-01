import {createId, uniq} from "../lib";
import {AppState} from "./state";
import { MEEPLE_COLORS_KEYS, MODULES} from "../const";
import {Action} from "./Action";
import {initialState} from "./initialState";
import {clearStateFromLocalStorage} from "../lib/localStorage";

export const reducer = (state: AppState, action: Action): AppState => {
    switch (action.type) {
        case "NAVIGATE_TO":
            return { ...state, step: action.step };

        case "PLAYERS_ADD": {
            const used = state.players.map((p) => p.color);
            const all = MEEPLE_COLORS_KEYS;
            const free = all.find((c) => !used.includes(c)) ?? all[0];
            return {
                ...state,
                players: [...state.players, { id: createId(), name: "", color: free, score: 0 }],
            };
        }

        case "PLAYERS_REMOVE": {
            if (state.players.length <= 2) return state; // минимально 2 игрока
            return { ...state, players: state.players.filter((p) => p.id !== action.id) };
        }

        case "PLAYERS_UPDATE":
            return {
                ...state,
                players: state.players.map((p) => (p.id === action.id ? { ...p, ...action.patch } : p)),
            };

        case "PLAYERS_RESET_SCORES":
            return { ...state, players: state.players.map((p) => ({ ...p, score: 0 })) };

        case "PLAYERS_ADD_POINTS": {
            return {
                ...state,
                players: state.players.map((p) =>
                    action.playerIds.includes(p.id) ? { ...p, score: p.score + action.points } : p
                ),
            };
        }

        case "HISTORY_ADD": {
            return {
                ...state,
                history: [...state.history, action.entry],
            };
        }

        case "HISTORY_CLEAR": {
            return {
                ...state,
                history: [],
            };
        }

        case "MODULES_TOGGLE": {
            const exists = state.modules.includes(action.id);
            const next = exists ? state.modules.filter((m) => m !== action.id) : [...state.modules, action.id];
            return { ...state, modules: uniq(next) };
        }

        case "MODULES_SELECT_ALL": {
            const allModuleIds = MODULES.map((m) => m.id);
            return { ...state, modules: allModuleIds };
        }

        case "EDITMODE_SET":
            return { ...state, isEditMode: action.value };

        case "RESET_GAME":
            clearStateFromLocalStorage();
            return initialState;

        default:
            return state;
    }
}
