//Este modulo maneja el localStorage

function get(key){
    try{
        const value = localStorage.getItem(key)
        if (value === null){
            return null
        }else{
            return JSON.parse(value)
        }//End if
    }catch (error){
        console.error(`Error reading key "${key}" from localStorage:`, error)
        return null
    }//End try
}//End get

function set(key, value){
    try{
        localStorage.setItem(key, JSON.stringify(value))
        return true
    }catch (error){
        console.error(`Error saving key "${key}" to localStorage:`, error)
        return false
    }//End try
}//End set

function remove(key){
    try{
        localStorage.removeItem(key)
        return true
    }catch (error){
        console.error(`Error removing key "${key}" from localStorage:`, error);
        return false
    }//End try
}//end remove

function clear(){
    try{
        localStorage.clear()
        return true
    }catch (error){
        console.error("Error clearing localStorage:", error)
        return false
    }
}//End clear

export const storage = {get, set, remove, clear}
