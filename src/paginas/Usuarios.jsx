import { useEffect, useState } from "react"
export default function Usuarios(){
    const [cont, setCont] = useState(0)
    const aumenta = () => {
        setCont (cont + 1)
    }
    const diminui = () => {
        setCont (cont - 1)
    }
    useEffect( () => {
       document.title = `count:${cont}`
        if (cont > 10){
            alert('Seu contador ultrapassou o número 10')
       
             }     if (cont === -10){
            alert('Seu contador está igual a -10')
        }
       
    }, [cont])

    return(
        <div> 

        <h1>Usuarios</h1>
        {cont}
        <button onClick={()=> aumenta () }> Aumenta </button>
        <button onClick={()=> diminui () }> Diminui </button>
        </div>
    )
}