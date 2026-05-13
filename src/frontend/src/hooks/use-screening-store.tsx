import type {
  AnalysisResult,
  CalibrationData,
  ScreeningSession,
  UserSettings,
} from "@/types/screening";
import { type ReactNode, createContext, useContext, useReducer } from "react";

interface ScreeningState {
  currentSession: ScreeningSession | null;
  calibrationData: CalibrationData | null;
  settings: UserSettings;
  guestSessions: ScreeningSession[];
}

type ScreeningAction =
  | { type: "SET_CURRENT_SESSION"; payload: ScreeningSession }
  | { type: "SET_RESULT"; payload: AnalysisResult }
  | { type: "SET_SUMMARY"; payload: string }
  | { type: "SET_CALIBRATION"; payload: CalibrationData | null }
  | { type: "SET_SETTINGS"; payload: Partial<UserSettings> }
  | { type: "ADD_GUEST_SESSION"; payload: ScreeningSession }
  | { type: "CLEAR_SESSION" }
  | { type: "CLEAR_GUEST_SESSIONS" };

const initialState: ScreeningState = {
  currentSession: null,
  calibrationData: null,
  settings: { autoGenerateSummary: false },
  guestSessions: [],
};

function reducer(
  state: ScreeningState,
  action: ScreeningAction,
): ScreeningState {
  switch (action.type) {
    case "SET_CURRENT_SESSION":
      return { ...state, currentSession: action.payload };
    case "SET_RESULT":
      if (!state.currentSession) return state;
      return {
        ...state,
        currentSession: { ...state.currentSession, result: action.payload },
      };
    case "SET_SUMMARY":
      if (!state.currentSession) return state;
      return {
        ...state,
        currentSession: { ...state.currentSession, llmSummary: action.payload },
      };
    case "SET_CALIBRATION":
      return { ...state, calibrationData: action.payload };
    case "SET_SETTINGS":
      return { ...state, settings: { ...state.settings, ...action.payload } };
    case "ADD_GUEST_SESSION":
      return {
        ...state,
        guestSessions: [action.payload, ...state.guestSessions].slice(0, 10),
      };
    case "CLEAR_SESSION":
      return { ...state, currentSession: null };
    case "CLEAR_GUEST_SESSIONS":
      return { ...state, guestSessions: [] };
    default:
      return state;
  }
}

interface ScreeningContextValue {
  state: ScreeningState;
  dispatch: React.Dispatch<ScreeningAction>;
  setCurrentSession: (session: ScreeningSession) => void;
  setResult: (result: AnalysisResult) => void;
  setSummary: (summary: string) => void;
  setCalibration: (data: CalibrationData | null) => void;
  setSettings: (settings: Partial<UserSettings>) => void;
  addGuestSession: (session: ScreeningSession) => void;
  clearSession: () => void;
}

const ScreeningContext = createContext<ScreeningContextValue | null>(null);

export function ScreeningStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <ScreeningContext.Provider
      value={{
        state,
        dispatch,
        setCurrentSession: (s) =>
          dispatch({ type: "SET_CURRENT_SESSION", payload: s }),
        setResult: (r) => dispatch({ type: "SET_RESULT", payload: r }),
        setSummary: (s) => dispatch({ type: "SET_SUMMARY", payload: s }),
        setCalibration: (c) =>
          dispatch({ type: "SET_CALIBRATION", payload: c }),
        setSettings: (s) => dispatch({ type: "SET_SETTINGS", payload: s }),
        addGuestSession: (s) =>
          dispatch({ type: "ADD_GUEST_SESSION", payload: s }),
        clearSession: () => dispatch({ type: "CLEAR_SESSION" }),
      }}
    >
      {children}
    </ScreeningContext.Provider>
  );
}

export function useScreeningStore() {
  const ctx = useContext(ScreeningContext);
  if (!ctx)
    throw new Error(
      "useScreeningStore must be used within ScreeningStoreProvider",
    );
  return ctx;
}
