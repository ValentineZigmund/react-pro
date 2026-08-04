import { useActionState } from "react"

import module from './SubscriptionForm.module.css'

const mockApi = async (email: string) => { 
  await new Promise((resolve) => setTimeout(resolve, 0));
  return !!['test@mail.com'].includes(email.trim()) 
}

const initial = {
  status: 'idle',
  message: ''
}

export const SubscriptionForm = () => {
  const [state, formAction, isPending ] = useActionState(
    async (_prev: unknown, data: FormData) => {
      const email = String(data.get('email') ?? '')

      const isSub = await mockApi(email)

      return isSub ? {
        status: 'sucsess',
        message: 'подписка оформлена'
      } : {
        status: 'error',
        message: 'подписка не найдеа'
      }
       
    }, initial
  )

  return (
    <form action={formAction} className={module.subscriptionForm}>
      <label className={module.subscriptionFormLabel}>Проверка подписки</label>
      <input type="email" id="email" name="email"/>
      <button type="submit" disabled={isPending}>{isPending ? 'Проверка...' : 'Проверить'}</button>
      {state.status === 'sucsess' && <div>{state.message}</div> }
      {state.status === 'error' && <span className={module.subscriptionFormErr}>{state.message}</span>}
    </form>
  )

}