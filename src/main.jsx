import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './home/index.jsx'
import MyResume from './myresume/index.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Playground from './mytestcomponent/index.jsx' 

const router = createBrowserRouter([
  { 
    path: "/", 
    element: <Home/> 
  },
  { 
    path: "/myresume", 
    element: <MyResume/> 
  },
  {
    path: "/mytest",
    element: <Playground/>
  }

]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
