import React, {useReducer, useEffect} from "react";
import {Step} from "./types";
import {initialState} from "./reducer/initialState";
import {AppState} from "./reducer/state";
import {StartScreen} from "./screens/Start";
import {PlayersScreen} from "./screens/Players";
import {ModulesScreen} from "./screens/Modules";
import {GameScreen} from "./screens/Game";
import {reducer} from "./reducer/reducer";
import {buildFlow} from "./lib/buildFlow";
import {loadStateFromLocalStorage, saveStateToLocalStorage} from "./lib/localStorage";

function nextStep(state: AppState): Step {
  const flow = buildFlow(state);
  const idx = flow.indexOf(state.step);
  return flow[Math.min(idx + 1, flow.length - 1)] ?? state.step;
}

function prevStep(state: AppState): Step {
  const flow = buildFlow(state);
  const idx = flow.indexOf(state.step);
  return flow[Math.max(idx - 1, 0)] ?? state.step;
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, loadStateFromLocalStorage() ?? initialState);

  useEffect(() => {
    saveStateToLocalStorage(state);
  }, [state]);

  const goNext = () => dispatch({ type: "NAVIGATE_TO", step: nextStep(state) });
  const goBack = () => dispatch({ type: "NAVIGATE_TO", step: prevStep(state) });

  const screenProps = { state, dispatch, goNext, goBack };

  return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        background: "#f5f5f5",
        color: "#1a1a1a",
      }}>
        <GlobalStyles />

        <div style={{ maxWidth: 860, width: "100%", padding: 18 }}>
          {state.step === Step.START && <StartScreen {...screenProps} />}
          {state.step === Step.PLAYERS && <PlayersScreen {...screenProps} />}
          {state.step === Step.MODULES && <ModulesScreen {...screenProps} />}
          {state.step === Step.GAME && <GameScreen {...screenProps} />}
        </div>
      </div>
  );
}

function GlobalStyles() {
  return (
      <style>{`
      * { box-sizing: border-box; }
      body { margin: 0; font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial; }
      button, input { font: inherit; }
      ::placeholder { color: rgba(0,0,0,0.4); }
    `}</style>
  );
}
