import { useNavigate } from "react-router-dom"
export function Switcher({label,func,r}){
    const navigate =useNavigate()
    return(
        <div className="flex justify-center">
            {label}
            <a 
            className="font-bold ml-3 text-blue-700 cursor-pointer"
        onClick={()=>navigate(`/${r}`)}
            >{func}</a>

        </div>
    )
}