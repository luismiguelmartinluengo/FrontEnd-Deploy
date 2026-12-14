//En este módulo almacenamos el token en el local Storage. nos apoyaremos en el módulo storage.js

import { storage } from './storage'

const KEY = 'token'

function get(){
    return storage.get(KEY)
}//End get

function set(token) {
    return storage.set(KEY, token)
}//End set

function clear(){
    return storage.remove(KEY)
}//End clear


export const authStore = {get, set, clear}