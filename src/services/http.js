//Aquí llamamos a la api y recuperamos los datos

const API_URL = import.meta.env.VITE_API_URL

//funcion genérica
async function parse(res){
    if (res.status === 204){//Si no hay contenido
        return null
    }else{
        const text = await res.text()
        if (!text){ //Si el body viene vacío
            return null
        }else{
            try{
                return JSON.parse(text)
            }catch (error){
                return text
            }//End try
        }//End if
    }//End if


}//End parse

//servicio reutilizable de peticiones a la api
export async function http(path, { method='GET', body, token, headers }){
    //configuramos la respuesta de la petición
    const res = await fetch(`${API_URL}${path}`,
                            {
                                method, 
                                headers: {
                                    'Content-Type': 'application/json',
                                    ...(token ? { Authorization: `Bearer ${token}`} : {}),
                                    ...(headers || {})
                                },
                                body: body ? JSON.stringify(body) : undefined
                            }
     )//End res

     //gestionamos la respuesta
     const data = await parse(res)
     if (!res.ok){
        const mensajeError = (data && (data.err || data.message) || `Error ${res.status}`) //si hay data cogemos data.err o data.message, si no hay data generamos el texto Error + res.status
        throw new Error(mensajeError);
     }else{
        return data
     }
}//End http