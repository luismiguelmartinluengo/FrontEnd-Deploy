import { useEffect, useState } from 'react'
import './Profile.css'
import { useAuth } from '../../contexts/AuthContext'

export function Profile(){

  const { estadoUsuario, profile } = useAuth()
  const [hasUser, setHasUser] = useState(estadoUsuario)
  const [error, setError] = useState(null)

  function getComponentePerfil(){
    if (estadoUsuario){
      return (
        <ul>
          {Object.entries(estadoUsuario).filter(([key])=> key !=='password').map(([key, value])=> <li key={key}><b>{key}:</b>{String(value)}</li>)}
        </ul>
      )
    }else{
      return null
    }//End if
  }//End componenetePerfil

  function callbackUseEffect(){
    if (!estadoUsuario){
      setHasUser(null)
    }else{
      if (!hasUser){
        profile().then(setHasUser).catch(err => setError(err.message))
      }//End if
    }//End if
  }//callbackUseEffect

  useEffect(callbackUseEffect, [estadoUsuario, hasUser, profile])

  return (
    <section className='card'>
      <h2>PERFIL DE USUARIO</h2>
      {error && <div className='error'>{error}</div>}
      {!error && !hasUser && <p className='muted'>Cargando...</p>}
      {hasUser && getComponentePerfil()}
    </section>
  )
}//End Profile

