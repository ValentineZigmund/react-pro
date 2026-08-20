import { useActionState, useEffect, useRef } from "react";

const mockApi = async () => { 
  await new Promise((resolve) => setTimeout(resolve, 500));
  return true
}

const initial = {
  status: 'idle',
  message: ''
}

export const FormWithAsyncSave  = () => {

  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, isPending ] = useActionState(
    async () => {
      await mockApi()

      return {
        status: 'success',
        message: ''
      }
       
    }, initial
  )

  useEffect(() => {
    if (state.status === "success" && formRef.current) {
      formRef.current?.reset()
    }
  }, [state.status]);

  return (
    <form ref={formRef} action={formAction} style={{ display: 'flex', flexDirection: 'column', margin: 50, gap: 15 }}>
      <label>Add yours text</label>
      <input type="text" id="text" name="text"/>
      <button type="submit" disabled={isPending}>{isPending ? 'Saving...' : 'Save'}</button>
       {state.status === "success" && <p>✔️ Saved!</p>}
    </form>
  )

}