//createContext guarda en una variable el estado global
//useConterxt permite usuar el estado guardado en createContext
//useCallback permite lanzar una función asíncrona en base de un array de dependencia. Es una función que llama a otras funciones
import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { storage } from '../utils/storage'
import { AuthService} from '../services/auth.service'

//Creamos el contexto
const AuthContext = createContext(null) //Se crea con valor inicial null


//Creamos la función que va a proveer el contexto. Se exporta porque se usa fuera
export function AuthProvider({children}){
    const [estadoToken, setEstadoToken] = useState(() => storage.get('token')) //iniciamos estadoToken con el token almacenado en el almacenamiento local
    const [estadoUsuario, setEstadoUsuario] = useState(() => storage.get('user')) //iniciamos estadoUsuario con el usuario almacenado en el almacenamiento local

    function onChangeEstadoToken(){
        storage.set('token', estadoToken)
    }//End onChangeEstadoToken

    function onChangeEstadoUsuario(){
        storage.set('user', estadoUsuario)
    }//End onChangeEstadoUsuario

    useEffect(onChangeEstadoToken, [estadoToken])
    useEffect(onChangeEstadoUsuario, [estadoUsuario])

    async function logado(email, password){
        console.log(email, password)
        const data = await AuthService.login({email, password})
        const tokenObtenido = data?.token ?? data?.data?.token
        const usuarioObtenido = data.user ?? data?.data?.user ?? data?.data
        if (tokenObtenido){
            setEstadoToken(tokenObtenido)
            setEstadoUsuario(usuarioObtenido ?? null)
            return {token: tokenObtenido, user: usuarioObtenido}
        }else{
            throw new Error("El servidor de backend no ha devuelto el token")
        }//End if
    }//End logado

    function deslogado(){
        setEstadoToken(null)
        setEstadoUsuario(null)
        storage.remove('token')
        storage.remove('user')
    }//End deslogado

    async function getProfile(){
        if(estadoToken){
            const profile = await AuthService.profile(estadoToken)
            setEstadoUsuario(profile)
            return profile
        }else{
            return null
        }//End if
    }//End getProfile

    //Igual que useEffect, cuando la lista de depedencias está vacía, useCallback se activará cuando se renderice por primera vez el componente donde se aloje el componente
    const login = useCallback(logado, [])
    const logout = useCallback(deslogado, [])
    const profile = useCallback(getProfile, [estadoToken])

    //devolvemos un proveedor de contexto. Envuelve a los children y por lo tanto todos los children tendrán acceso a los valores del contexto
    return(
        <AuthContext.Provider value={{estadoToken, estadoUsuario, login, logout, profile}}>
            { children }
        </AuthContext.Provider>
    )

}//End AuthProvider

//función para usar el tontexto
export function useAuth(){
    const contexto = useContext(AuthContext)
    return contexto
}//End useAuth
