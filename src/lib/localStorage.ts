import { AppState } from "../reducer/state";

const STORAGE_KEY = "carcassone_game_state";

export const saveStateToLocalStorage = (state: AppState): void => {
    try {
        const serialized = JSON.stringify(state);
        localStorage.setItem(STORAGE_KEY, serialized);
    } catch (error) {
        console.error("Failed to save state to localStorage", error);
    }
};

export const loadStateFromLocalStorage = (): AppState | null => {
    try {
        const serialized = localStorage.getItem(STORAGE_KEY);
        if (serialized === null) {
            return null;
        }
        return JSON.parse(serialized) as AppState;
    } catch (error) {
        console.error("Failed to load state from localStorage", error);
        return null;
    }
};

export const clearStateFromLocalStorage = (): void => {
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.error("Failed to clear state from localStorage", error);
    }
};

