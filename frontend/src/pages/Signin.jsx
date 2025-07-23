import {Heading} from "../components/header";
import {Subheader} from "../components/subheader";
import {Ibox} from "../components/inputbox";
import {Button} from "../components/button";
import {Switcher} from "../components/switcher";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../components/rupinlogo.png"
import im1 from "../components/tsc.svg"

export default function Signup(){
    const [username,setEmail] = useState("");
    const [password,setPass] = useState("");
    const navigate = useNavigate();



    return<div>
        <img src={logo} className="w-40 h-10 object-cover mt-9 ml-10"/>
        
        <div className="min-h-screen flex flex-row items-center justify-center bg-white">
            <img src={im1} className="w-160 h-100 object-cover mt-9 ml-10"/>
            
            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-lg flex justify-center items-center ">
                <div className="flex flex-col " >
                    <Heading label={"Sign in"}/>
                    <Subheader label={"Enter required credentials to signin"}/>
                
                    <Ibox 
                    label={"Email"}
                    onChange = {(e)=>{setEmail(e.target.value)}}
                    />
                    <Ibox 
                     label={"Password"}
                     onChange = {(e)=>{setPass(e.target.value)}}
                     />

                    
                    <Button label={"Sign in"}
                    onClick ={() => {
                        axios.post("http://localhost:4002/api/v1/user/signin",{
                            username,
                            password
                        }).then(function(res){
                            localStorage.setItem("token",res.data.token);
                            navigate("/dashboard");
                        }).catch(function(err){
                            alert("login failed");
                            console.log(err);
                        })
                    }}
                    />
                    <div className="flex justify-center items-center">
                        <Switcher label={"Don't have an account?"} func={"Create an account"} r={"signup"}/>
                    </div>
                    

                </div>
            </div>
        </div>
    </div>
}

