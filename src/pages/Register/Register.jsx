import './Register.css'
import { useState } from 'react'
import { AuthService } from '../../services/auth.service'


export function Register(){
    //Creamos los estados del formulario y estados de carga y error
    const [estadoFormulario, setEstadoFormulario] = useState({nombre:'', email:'', edad:'', password:''})
    const [estadoCargando, setEstadoCargando] = useState(false)
    const [estadoError, setEstadoError] = useState(null)
    const [estadoOk, setEstadoOk] = useState(null)

    //Manejo de inputs del formulario, conforme va cambiando el formulario se van almacenando los nuevos valores en estadoFormulario
    function onChange(evento){
        const { name, value } = evento.target;
        setEstadoFormulario((estadoActual) => ({...estadoActual, [name]:value}))
    }//End onChange

    //Validación del formulario antes de llamar a la API
    function validate(){
        let errores = []
        if (!estadoFormulario.nombre || !estadoFormulario.nombre.trim()) errores.push('El nombre es obligatorio')
        if (!estadoFormulario.email || !estadoFormulario.email.includes('@')) errores.push('Introduce un email válido')
        if (!estadoFormulario.password || estadoFormulario.password.length < 6) errores.push('La contraseña ha de tener, al menos, 6 caracteres')
        if (estadoFormulario.edad && Number.isNaN(Number(estadoFormulario.edad))) errores.push('La edad debe ser numérica')
        if (errores.length){
            return "Error al rellenar el formulario:\n\n- " + errores.join("\n- ")
        }else{
            return null
        }//End if
    }//End validate

    //Envío del formulario - coger los datos y llamar a la API
    async function onSubmit(evento){
        evento.preventDefault() //evita la recarga del formulario después del submig
        setEstadoError(null)
        setEstadoOk(null)
        const erroresValidacion = validate()
        if(erroresValidacion){
            setEstadoError(erroresValidacion)
        }else{
            setEstadoCargando(true)
            try{
                const payload = {nombre: estadoFormulario.nombre.trim(), email: estadoFormulario.email.trim().toLowerCase(), password: estadoFormulario.password,
                                ...(estadoFormulario ? {edad: Number(estadoFormulario.edad)} : {})
                }
                const data = await AuthService.register(payload)
                console.log(`Respuesta Register: ${data.toString()}`)
                setEstadoOk('Registro completado. Ya puedes hacer login')
            }catch (error){
                setEstadoError(error.message || 'Error en el registro')
            }finally{
                setEstadoCargando(false) //termina el proceso de llamada a la API
            }//End try
        }//End if
    }//End onSubmit

    //Devolver el template de la página Register
  return (
        <section className="card">
            <h2>Crar cuenta</h2>
            <form onSubmit={onSubmit}>
                <div className="field">
                    <label htmlFor="nombre">Nombre</label>
                    <input id="nombre" name="nombre" value={estadoFormulario.nombre} onChange={onChange} autoComplete="name" />
                </div>
                <div className="field">
                    <label htmlFor="email">Email</label>
                    <input id="email" name="email" value={estadoFormulario.email} onChange={onChange} autoComplete="email" />
                </div>
                <div className="field">
                    <label htmlFor="edad">Edad (opcional)</label>
                    <input id="edad" name="edad" value={estadoFormulario.edad} onChange={onChange} inputMode="numeric" />
                </div>
                <div className="field">
                    <label htmlFor="password">Contraseña</label>
                    <input id="password" type="password" name="password" value={estadoFormulario.password} onChange={onChange} autoComplete="new-password" />
                </div>

                {estadoError && <div role="alert" style={{color: 'red'}} className="error">{estadoError}</div>}
                {estadoOk && <div role="status" style={{color: 'green'}}>{estadoOk}</div>}

                <div className="row" style={{justifyContent:'flex-end'}}>
                    <button type="button" className="btn outline" onClick={()=>setEstadoFormulario({nombre:'',email:'',edad:'',password:''})}>
                        Limpiar
                    </button>
                    <button className="btn" disabled={estadoCargando}>
                        {estadoCargando ? 'Creando...' : 'Registrarme'}
                    </button>
                </div>
            </form>
        </section>
    )
}//End Register

