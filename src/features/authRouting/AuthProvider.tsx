import { useCallback, useState } from "react"
import { AuthContext } from "./AuthContext"
import type { AuthInfo } from "./types"

type Props = {
  children: React.ReactNode
}

const saveToLocaleStorage = (authInfo: AuthInfo) => {
  try {
    const stringifiedInfo = JSON.stringify(authInfo)
    localStorage.setItem('user', stringifiedInfo)
    return
  } catch (error) {
    console.log(error)
  }
}

const getUserFromLocaleStorage = () => {
  try {
    const token = localStorage.getItem('user')
    if (!token) return
    const stringifiedUser = JSON.parse(token)
    return stringifiedUser
  } catch (error) {
    console.log(error)
  }
}

export const AuthProvider = ({ children }: Props) => {
  const [authInfo, setAuthInfo] = useState<AuthInfo | null>(() => getUserFromLocaleStorage())

  const login = useCallback((authInfo: AuthInfo) => {
    if (authInfo) setAuthInfo(authInfo)
    saveToLocaleStorage({
      accessToken: authInfo.accessToken,
      user: authInfo.user
    })
  }, [])

  return (
    <AuthContext.Provider value={{ authInfo, login }}>
      {children}
    </AuthContext.Provider>
  )
}