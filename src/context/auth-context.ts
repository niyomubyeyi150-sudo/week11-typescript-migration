import { createContext } from "react";

export interface User {
  name: string;
  email: string;
}

export type LoginResult =
  | { success: true }
  | { success: false; message: string };

export interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (name: string, email: string) => LoginResult;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export default AuthContext;