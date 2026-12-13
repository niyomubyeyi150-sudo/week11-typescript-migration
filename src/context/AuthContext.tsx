import { useCallback, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { loggedOut } from "../app/sessionActions";
import { useAppDispatch } from "../app/hooks";

import AuthContext from "./auth-context";
import type {
  AuthContextValue,
  User,
} from "./auth-context";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const dispatch = useAppDispatch();

  const login: AuthContextValue["login"] = useCallback(
    (name, email) => {
      const cleanName = name.trim();
      const cleanEmail = email.trim().toLowerCase();

      if (!cleanName || !cleanEmail) {
        return {
          success: false,
          message: "Please enter your name and email.",
        };
      }

      setUser({
        name: cleanName,
        email: cleanEmail,
      });

      return { success: true };
    },
    []
  );

  const logout = useCallback((): void => {
    setUser(null);

    // Reset itinerary and booking state.
    dispatch(loggedOut());
  }, [dispatch]);

  const value: AuthContextValue = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
    }),
    [user, login, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}