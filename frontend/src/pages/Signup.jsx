import {Heading} from "../components/header";
import {Subheader} from "../components/subheader";
import {Ibox} from "../components/inputbox";
import {Button} from "../components/button";
import {Switcher} from "../components/switcher";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
export default function Signup(){
    const [firstname,setFirstname] =useState("");
    const [lastname,setLastname] = useState("");
    const [email,setEmail]= useState("");
    const [password,setPass]= useState("");
    const navigate =useNavigate();

    



    return(
        <div className="bg-slate-300 h-screen flex justify-center items-center">
            <div className="bg-white rounded-lg w-[80%] sm:w-[50%] lg:w-[23%] text-center p-3">
                <div className="flex flex-col">
                    <Heading label={"Sign up"}/>
                    <Subheader label={"Enter required credentials to signup"}/>
                    <Ibox 
                    label={"Firstname"} 
                    onChange ={function(e){setFirstname(e.target.value)

                    }} />
                    <Ibox 
                    label={"Lastname"}
                    onChange={function(e){setLastname(e.target.value)}}/>
                    <Ibox 
                    label={"Email"}
                    onChange={function(e){setEmail(e.target.value)}}/>
                    <Ibox 
                    label={"Password"}
                    onChange={function(e){setPass(e.target.value)}}/>
                    <Button 
                    label={"Sign up"} 
                    onClick ={()=>{
                        axios.post("http://localhost:3000/api/v1/user/signup",{
                            firstname,
                            lastname,
                            email,
                            password,
                        }).then(function(res){
                            localStorage.setItem("token",res.data.token)
                            navigate("/dashboard")
                            alert("sigup successfull")
                        }).then((err)=>{
                            console.log(err);
                            alert('signup failed')
                        })
                    }}
                    
                    />
                    <Switcher label={"Already signed up "} func={"Login"}/>

                </div>
            </div> 
        </div>
    )
}


