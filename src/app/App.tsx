
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { RegistrationPage } from 'pages/Registration'
// @ts-expect-error ошибка исправится после добавление роутинга в приложение
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { TasksPage } from 'pages/Tasks'
import { store } from './store'


createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    {/* <TasksPage /> */}
    <RegistrationPage />
  </Provider>
)