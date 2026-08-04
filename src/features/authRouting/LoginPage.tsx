import { useActionState } from "react"
import {  useNavigate } from "react-router";
import { useAuth } from "./useAuth";

const initial = {
  status: 'idle',
  message: ''
}

export const LoginPage = () => {
  const navigate = useNavigate();
  const { authInfo, login } = useAuth()
  if (authInfo) navigate('/profile')

  const [state, formAction, isPending ] = useActionState(
    async (_prev: unknown, data: FormData) => {
      const email = String(data.get('email') ?? '')
      const password = String(data.get('password') ?? '')

      const req = await fetch('https://api.v2.react-learning.ru/auth/login', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({email, password})
      })

      const isSub = await req.json();
      console.log(isSub)

      if (isSub.accessToken) {
        login(isSub)
        navigate('/profile') 
      }

      return {
        status: 'error',
        message: 'ошибка авторизации'
      }
       
    }, initial
  )

  return (
    <form action={formAction} style={{ display: 'flex', flexDirection: 'column' }}>
      <label>Введите ваш логин</label>
      <input type="email" id="email" name="email"/>
      <label>Введите ваш пароль</label>
      <input type="password" id="password" name="password"/>
      <button type="submit" disabled={isPending}>{isPending ? 'Проверка...' : 'Проверить'}</button>
      {state.status === 'error' && <span>{state.message}</span>}
    </form>
  )

}