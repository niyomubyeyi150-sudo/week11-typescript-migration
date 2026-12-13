
import { useDispatch, useSelector } from "react-redux";

import type { TypedUseSelectorHook } from "react-redux";
import type { AppDispatch, RootState } from "./store";

// Typed version of useDispatch.
// It knows which Redux actions the application can dispatch.
export const useAppDispatch: () => AppDispatch = useDispatch;

// Typed version of useSelector.
// It automatically knows the complete Redux state structure.
export const useAppSelector: TypedUseSelectorHook<RootState> =
  useSelector;
