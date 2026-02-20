import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Note: StrictMode is temporarily disabled because react-beautiful-dnd 
// is not compatible with React 18's StrictMode. This causes drag-and-drop to fail.
// TODO: Consider migrating to @dnd-kit/core for better React 18 support
ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)
