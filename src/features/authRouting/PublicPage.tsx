import { ActionStateWithReducer } from "features/react19Examples/ActionStateWithReducer";
import { FormWithAsyncSave } from "features/react19Examples/FormWithAsyncSave";
import { TodoListOptimistic } from "features/react19Examples/TodoListOptimistic";
import { useNavigate } from "react-router";

export const PublicPage = () => {
  const navigate = useNavigate();

  const logOutHandler = () => {

    localStorage.removeItem('user')
    navigate('/login', { replace: true })
  }

  return (
    <>
      <h1>This is public page</h1>
      <FormWithAsyncSave />

      <TodoListOptimistic initialTodos={[{ text: 'text'}]} />

      <ActionStateWithReducer />
      <button onClick={logOutHandler}>Выйти</button>
    </>

  )
}