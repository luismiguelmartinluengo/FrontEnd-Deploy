import './Login.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { storage } from '../../utils/storage'


export function Login(){

  const navigate = useNavigate() //deja utilizar un path para cambiar de ruta
  const { login } = useAuth()
  const [estadoFormulario, setEstadoFormulario] = useState({email:'',password:''})
  const [estadoLoading, setEstadoLoading] = useState(false)
  const [estadoError, setEstadoError] = useState(null)
  const [estadoOk, setEstadoOk] = useState(null)

  //Manejo de inputs del formulario, conforme va cambiando el formulario se van almacenando los nuevos valores en estadoFormulario
  function onInputChange(evento){
      const { name, value } = evento.target;
      //Al invocarse setState con una función callback, esa función recibe como parámetro el estado actual del objeto asociado
      setEstadoFormulario((estadoActual) => ({...estadoActual, [name]:value}))
  }//End onChange

  //Función que envía el formulario
  async function onSubmit(evento){
    evento.preventDefault() //Evita la recarga después del submit
    setEstadoLoading(true) //Se recarga el estado loading
    setEstadoError(null) //se recarga elestado error
    setEstadoOk(null)

    try{
        //llamamos a la función de login del contexto
        await login(estadoFormulario.email.trim().toLowerCase(), estadoFormulario.password)
        navigate('/profile')
    }catch (error){
        console.error('Error al iniciar sesión:', error)
        setEstadoError(error.message || 'No se pudo iniciar sesión. Revisa tus datos.')
    }finally{
        setEstadoLoading(false)
    }//End try
  }//End onSubmit

  return (
        <section className="card">
            <h2>INICIAR SESIÓN CON CONTEXTO</h2>
            <form className="space-y" onSubmit={onSubmit}>
                <div className="field">
                    <label>Email</label>
                    <input name="email" value={estadoFormulario.email} onChange={onInputChange} />
                </div>
                <div className="field">
                    <label>Contraseña</label>
                    <input type="password" name="password" value={estadoFormulario.password} onChange={onInputChange} />
                </div>

                {estadoError && <div className="error">{estadoError}</div>}

                <div className="row" style={{justifyContent:'flex-end'}}>
                    <button className="btn" disabled={estadoLoading}>{estadoLoading ? 'Iniciando sesión...':'Iniciar sesión'}</button>
                </div>
            </form>
        </section>
    )
}//End Login
