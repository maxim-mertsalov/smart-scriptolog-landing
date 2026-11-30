"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  DEFAULT_FEATURE_FLAGS,
  type BackgroundMode,
  type FeatureFlags,
} from "@/config/features";

const STORAGE_KEY = "ss_dev_feature_overrides_v1";

interface FeatureFlagsContextValue {
  flags: FeatureFlags;
  hasLocalOverrides: boolean;
  setFlag: <K extends keyof FeatureFlags>(key: K, value: FeatureFlags[K]) => void;
  setBackgroundMode: (mode: BackgroundMode) => void;
  resetOverrides: () => void;
}

const FeatureFlagsContext = createContext<FeatureFlagsContextValue>({
  flags: DEFAULT_FEATURE_FLAGS,
  hasLocalOverrides: false,
  setFlag: () => {},
  setBackgroundMode: () => {},
  resetOverrides: () => {},
});

interface FeatureFlagsProviderProps {
  initialFlags: FeatureFlags;
  allowLocalOverrides?: boolean;
  children: React.ReactNode;
}

export function FeatureFlagsProvider({
  initialFlags,
  allowLocalOverrides = false,
  children,
}: FeatureFlagsProviderProps) {
  const [overrides, setOverrides] = useState<Partial<FeatureFlags>>({});

  useEffect(() => {
    if (!allowLocalOverrides || typeof window === "undefined") return;

    // 1. Restore sessionStorage overrides (dev preview)
    let restored: Partial<FeatureFlags> = {};
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) restored = JSON.parse(raw) as Partial<FeatureFlags>;
    } catch {
      // Ignore storage errors
    }

    // 2. Support quick URL demo param: ?bg=network | ?bg=grid | ?bg=off
    const params = new URLSearchParams(window.location.search);
    const bgParam = params.get("bg");
    if (bgParam === "network" || bgParam === "grid" || bgParam === "off") {
      restored.backgroundMode = bgParam;
    }

    if (Object.keys(restored).length > 0) {
      setOverrides(restored);
    }
  }, [allowLocalOverrides]);

  const setFlag = useCallback(
    <K extends keyof FeatureFlags>(key: K, value: FeatureFlags[K]) => {
      if (!allowLocalOverrides) return;
      setOverrides((prev) => {
        const next = { ...prev, [key]: value };
        try {
          window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    [allowLocalOverrides]
  );

  const setBackgroundMode = useCallback(
    (mode: BackgroundMode) => {
      setFlag("backgroundMode", mode);
    },
    [setFlag]
  );

  const resetOverrides = useCallback(() => {
    setOverrides({});
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const merged: FeatureFlags = allowLocalOverrides
    ? { ...initialFlags, ...overrides }
    : initialFlags;

  return (
    <FeatureFlagsContext.Provider
      value={{
        flags: merged,
        hasLocalOverrides: Object.keys(overrides).length > 0,
        setFlag,
        setBackgroundMode,
        resetOverrides,
      }}
    >
      {children}
    </FeatureFlagsContext.Provider>
  );
}

export function useFeatureFlags(): FeatureFlagsContextValue {
  return useContext(FeatureFlagsContext);
}
