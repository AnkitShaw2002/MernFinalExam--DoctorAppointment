import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import type {
  AppDispatch,
  RootState,
} from "@/features/typescript/type/redux.type";

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
// Compatibility with the spelling used in the existing frontend snippets.
export const useAppSeletor = useAppSelector;
