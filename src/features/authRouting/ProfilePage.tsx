import { useState } from "react"
import { useAuth } from "./useAuth";

export const ProfilePage = () => {
  const [userName, setUserName] = useState('');
  const { authInfo } = useAuth();

    (async () => {
      const req = await fetch('https://api.v2.react-learning.ru/users/me', {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'Authorization': `${authInfo?.accessToken}`
        },
      })
      const response = await req.json()
      if (response.name) setUserName(response.name)
    })()


  return (
    <>
      <h1>This is profile page</h1>
      <div>{userName}</div>
    </>

  )
}
