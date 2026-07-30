import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './store'
import { RefsPage } from 'pages/Refs'


createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <RefsPage />
  </Provider>
)  