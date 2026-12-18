"use client";

import StoreProvider from "@/features/redux-toolkit/provider/provider";

function AppProviders({ children }: { children: React.ReactNode }) {
  return <StoreProvider>{children}</StoreProvider>;
}

export default AppProviders;
