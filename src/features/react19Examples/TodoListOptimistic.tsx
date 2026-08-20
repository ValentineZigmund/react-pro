import { useOptimistic, useState } from "react";

type Todo = {
  text: string
}

type TodosProps = {
  initialTodos: Todo[]
}

const mockApi = async (todo: Todo) => { 
  await new Promise((resolve) => setTimeout(resolve, 500));
  return todo
}

export const TodoListOptimistic = ({ initialTodos }: TodosProps) => {
 const [todos, setTodos] = useState(initialTodos);
 const [optimisticTodos, addTodo] = useOptimistic(

   todos,

   (prev, newTodo: Todo) => [...prev, newTodo]

 );

 async function handleAdd(formData: FormData) {

  const text = formData.get("text")?.toString() ?? ""

   const newTodo: Todo = { text: text };

   addTodo(newTodo)

   const req = await mockApi(newTodo)

   if (req) setTodos((currentTodos) => [...currentTodos, newTodo])

 }

 return (

   <form action={handleAdd}>

     <input name="text" />

     <button>Add</button>

     <ul>

       {optimisticTodos.map((todo, i) => (

         <li key={i}>{todo.text}</li>

       ))}

     </ul>

   </form>

 );

}