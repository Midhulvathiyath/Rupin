import {useState,useEffect} from "react"
import { useNavigate } from "react-router-dom";
import {Button} from "./button";
import axios from "axios"




export function Users(){
    const [users,setUsers] = useState([]);
    const [filter,setFilter] = useState("");


    useEffect(()=>{
        axios.get("http://localhost:4002/api/v1/user/bulk?filter="+filter)
            .then(function(res){
                setUsers(res.data.user)
            })
    },[filter])


    return (
      <div>
        
        <div className="flex justify-center mt-10">
          <div className="w-full max-w-sm min-w-[400px] ml-12">
            <div className="relative flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="absolute w-5 h-5 top-2.5 left-2.5 text-slate-600"
              >
                <path
                  fill-rule="evenodd"
                  d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z"
                  clip-rule="evenodd"
                />
              </svg>

              <input
                className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md pl-10 pr-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
                placeholder="search users"
                onChange={(e)=>{
                    setFilter(e.target.value)
                }}
              />

              <button
                className="rounded-md bg-slate-800 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2"
                type="button"
              >
                Search
              </button>
            </div>
          </div>
        </div>
        <div className=" font-bold ml-12 text-2xl mb-8 mt-6 flex justify-center">Users</div>
        <div>
            {users.map(function(u){
               return <User user={u}/>
            })}

        </div>
        


        
      </div>
    );
}


function User({user}){
    const navigate = useNavigate();

    return <div className="flex flex-row  m-13 justify-between items-center  ">
 
        <div className="flex ml-150 justify-center items-center font-bold capitalize">
            <div className="rounded-full font-bold flex justify-center items-center bg-slate-200 w-10 h-10 mr-8 ml-8">{user.firstName[0]}</div>
            <div className="mr-1">{user.firstName}</div>
            <div>{user.lastName}</div>
        </div>
        <div className="flex justify-center items-center mr-150">
            <Button onClick={()=>{
                navigate("/send?id=" + user._id + "&name=" + user.firstName);

            }}label ={"send Money"}/>
        </div>

    </div>

}