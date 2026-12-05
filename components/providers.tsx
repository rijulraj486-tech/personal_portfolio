"use client";

import type { ReactNode } from "react";
import { Provider as ReduxProvider } from "react-redux";
import { ThemeInitializer } from "@/components/providers/theme-initializer";
import { store } from "@/store";

export function Providers({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <ReduxProvider store={store}>
      <ThemeInitializer />
      {children}
    </ReduxProvider>
  );
}
