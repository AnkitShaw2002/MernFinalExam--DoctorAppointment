"use client";

import { useSyncExternalStore } from "react";
import { store } from "@/features/redux-toolkit/store/store";
import type { AuthUser } from "@/features/typescript/interface/auth.interface";

const subscribe = (onStoreChange: () => void) => store.subscribe(onStoreChange);

const getSnapshot = () => store.getState().auth.user;
const getServerSnapshot = (): AuthUser | null => null;

export default function useCurrentUser(): AuthUser | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
