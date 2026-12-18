"use client";

import { createContext, useContext } from "react";

// A local theme must reach menus and dialogs even when they render outside their trigger.
export const PortalContainer = createContext<HTMLElement | undefined>(undefined);

export function usePortalContainer() {
  return useContext(PortalContainer);
}
