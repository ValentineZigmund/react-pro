import { createContext } from "react"
import type { AuthInfo } from "./types";

interface IAuthContext {
  authInfo: AuthInfo | null
  login: (authInfo: AuthInfo) => void
}

export const AuthContext = createContext<IAuthContext | null>(null)

