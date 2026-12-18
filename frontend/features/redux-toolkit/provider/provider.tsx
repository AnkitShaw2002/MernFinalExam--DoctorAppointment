"use client";

import { memo, ReactNode, Suspense } from "react";
import { Provider } from "react-redux";
import { CookiesNextProvider } from "cookies-next";
import { Toaster } from "sonner";
import AuthToastListener from "@/component/common/AuthToastListener";
import { store } from "@/features/redux-toolkit/store/store";

function StoreProvider({ children }: { children: ReactNode }) {
  return (
    <Provider store={store}>
      <CookiesNextProvider>
        <Toaster
          position="top-right"
          theme="system"
          richColors
          closeButton
          duration={3000}
        />
        <Suspense fallback={null}>
          <AuthToastListener />
        </Suspense>
        {children}
      </CookiesNextProvider>
    </Provider>
  );
}

export default memo(StoreProvider);
