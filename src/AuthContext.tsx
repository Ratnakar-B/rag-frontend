import { createContext, useContext, type ReactNode } from "react";
import type { AuthUser } from "./api";

const AuthenticatedUserContext = createContext<AuthUser | null>(null);

export function AuthenticatedUserProvider({
  user,
  children,
}: {
  user: AuthUser;
  children: ReactNode;
}) {
  return (
    <AuthenticatedUserContext.Provider value={user}>
      {children}
    </AuthenticatedUserContext.Provider>
  );
}

export function useAuthenticatedUser(): AuthUser {
  const user = useContext(AuthenticatedUserContext);
  if (!user) {
    throw new Error("useAuthenticatedUser must be used inside an authenticated route.");
  }
  return user;
}
