import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, redirect } from 'react-router-dom'
import './index.css'
import { Home, Layout } from './components'
import { Register, Login, Profile } from './pages'
import { storage } from './utils/storage'
import { AuthProvider } from './contexts/AuthContext'


function requireAuth(){
  const tokenEnStorage = storage.get('token')
  if (!tokenEnStorage) throw redirect('/login')
  return null
}//End requireAuth

//Esto se puede crear en otro archivo "routes" e importarlo
const routes = [
  {
    path: '/',
    element: <Layout />, //componente
    children: [
      {index: true, element: <Home/>},
      {path: '/register', element: <Register />},
      {path: '/login', element: <Login />},
      {path: '/profile', element: <Profile />, loader: requireAuth} //ruta protegida
    ]
  }
]

const router = createBrowserRouter(routes)


//Inicio de renderizado de la aplicación - aquí es donde se usa el contexto con los estados globales
function Root(){
  return <AuthProvider>
    <RouterProvider router={router} />
  </AuthProvider>
}//End Root

createRoot(document.getElementById('root')).render()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
