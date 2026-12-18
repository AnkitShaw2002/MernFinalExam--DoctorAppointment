"use client";

import { memo, ReactNode, Suspense, useEffect } from "react";
import { Provider } from "react-redux";
import { CookiesNextProvider } from "cookies-next";
import { Toaster } from "sonner";
import AuthToastListener from "@/component/common/AuthToastListener";
import { store } from "@/features/redux-toolkit/store/store";

function StoreProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    try {
      window.localStorage.removeItem("persist:auth");
      window.localStorage.removeItem("theme");
      window.sessionStorage.removeItem("medicare-pending-email");
      window.sessionStorage.removeItem("medicare-development-otp");
    } catch {
      // Storage may be unavailable in restricted browser contexts.
    }
  }, []);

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
