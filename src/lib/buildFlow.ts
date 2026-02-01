import {AppState} from "../reducer/state";
import {Step} from "../types";

export const buildFlow = (state: AppState): Step[] => {
    const base: Step[] = [Step.START, Step.PLAYERS, Step.MODULES];

    const moduleSteps: Step[] = [];
    // if (state.modules.includes("someModule")) moduleSteps.push("someModuleSettings");

    return [...base, ...moduleSteps, Step.GAME];
}