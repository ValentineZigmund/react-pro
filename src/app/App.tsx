import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { AppRouter } from 'features/authRouting/AppRouter';
import { AuthProvider } from 'features/authRouting/AuthProvider';
import { store } from './store'


createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <AuthProvider>
    <AppRouter />
    </AuthProvider>
  </Provider>
)  