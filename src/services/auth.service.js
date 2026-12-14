import { http } from './http'

//Exportamos un ojbeto que va a contener varias funciones
export const AuthService = {
    register: (payload) => http('/api/auth/register',{method: 'POST', body: payload}),
    login: (payload) => http('/api/auth/login',{method: 'POST', body: payload}),
    profile: (token) => http('/api/auth/profile',{method: 'GET', token})
}//End AuthService