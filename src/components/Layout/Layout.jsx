import { NavLink, Outlet } from 'react-router-dom'
import { authStore } from '../../utils/authStore'
import './Layout.css'
import { useAuth } from '../../contexts/AuthContext'

export function Layout(){

  const { estadoToken, logout } = useAuth()

  const enlaceLogin = (<NavLink to='/login'>Login</NavLink>)
  const enlaceProfile = (<>
                            <NavLink to='/Profile'>Profile</NavLink>
                            <button onClick={logout}>Logout</button>
                        </>)

  return (
    <div>
        <nav>
            <strong>ApiAuthDemo (FrontEnd-Deploy)</strong>
            <div>
                <NavLink to='/'>Inicio</NavLink>
                <NavLink to='/register'>Registro</NavLink>
                { estadoToken ? enlaceProfile : enlaceLogin}
            </div>
        </nav>
        <main>
          <Outlet/>
        </main>
    </div>
  )
}//End Layout

