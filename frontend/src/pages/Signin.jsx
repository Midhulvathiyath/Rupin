import {Heading} from "../components/header";
import {Subheader} from "../components/subheader";
import {Ibox} from "../components/inputbox";
import {Button} from "../components/button";
import {Switcher} from "../components/switcher";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup(){
    const [email,setEmail] = useState("");
    const [password,setPass] = useState("");
    const navigate = useNavigate();



    return(
        <div >
            <div>
                <div className="flex flex-col" >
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
                        axios.post("http://localhost:3000/api/v1/user/signin",{
                            email,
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
                    <Switcher label={"Don't have an account "} func={"Login"}/>

                </div>
            </div>
        </div>
    )
}

