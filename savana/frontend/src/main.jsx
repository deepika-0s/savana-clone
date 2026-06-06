import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import { store } from './store/store.js'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1a1a1a',
            color: '#f5f5f5',
            border: '1px solid #2a2a2a',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '14px',
            borderRadius: '0px',
          },
          success: {
            iconTheme: { primary: '#9b8fa8', secondary: '#f5f5f5' },
            duration: 3000,
          },
          error: {
            iconTheme: { primary: '#ef4444', secondary: '#f5f5f5' },
            duration: 4000,
          },
        }}
      />
    </Provider>
  </React.StrictMode>,
)
