"use client";

import { SessionProvider } from "next-auth/react";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

import { GoogleSigninPrompt } from "@/components/google-signin-prompt";
import { syncFaviconFromStorage } from "@/lib/favicon";
import { AppTheme, isAppTheme, THEME_STORAGE_KEY } from "@/lib/theme";

interface ThemeContextValue {
  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;
}

interface SigninPromptContextValue {
  requireSignin: () => void;
  clearRequiredSignin: () => void;
  requiredSignin: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);
const SigninPromptContext = createContext<SigninPromptContextValue | null>(null);

export function Providers({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<AppTheme>("dark");
  const [requiredSignin, setRequiredSignin] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isAppTheme(savedTheme)) {
      setThemeState(savedTheme);
      document.documentElement.dataset.theme = savedTheme;
      return;
    }

    document.documentElement.dataset.theme = "dark";
  }, []);

  useEffect(() => {
    syncFaviconFromStorage();
  }, []);

  const setTheme = (nextTheme: AppTheme) => {
    setThemeState(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  };

  const value = useMemo(() => ({ theme, setTheme }), [theme]);
  const signinPromptValue = useMemo(
    () => ({
      requireSignin: () => setRequiredSignin(true),
      clearRequiredSignin: () => setRequiredSignin(false),
      requiredSignin
    }),
    [requiredSignin]
  );

  return (
    <SessionProvider>
      <ThemeContext.Provider value={value}>
        <SigninPromptContext.Provider value={signinPromptValue}>
          {children}
          <GoogleSigninPrompt />
        </SigninPromptContext.Provider>
      </ThemeContext.Provider>
    </SessionProvider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within Providers.");
  }

  return context;
}

export function useSigninPrompt() {
  const context = useContext(SigninPromptContext);

  if (!context) {
    throw new Error("useSigninPrompt must be used within Providers.");
  }

  return context;
}
