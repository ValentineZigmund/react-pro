import { useNavigate } from "react-router";

export const PublicPage = () => {
  const navigate = useNavigate();

  const logOutHandler = () => {

    localStorage.removeItem('user')
    navigate('/login', { replace: true })
  }

  return (
    <>
      <h1>This is profile page</h1>
      <button onClick={logOutHandler}>Выйти</button>
    </>

  )
}