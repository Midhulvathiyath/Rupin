import { Heading } from "../components/header";
import { Subheader } from "../components/subheader";
import { Ibox } from "../components/inputbox";
import { Button } from "../components/button";
import { Switcher } from "../components/switcher";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import logo from "../components/rupinlogo.png";
import im1 from "../components/tsc.svg";

export default function Signup() {
  const [firstName, setFirstname] = useState("");
  const [lastName, setLastname] = useState("");
  const [username, setEmail] = useState("");
  const [password, setPass] = useState("");
  const navigate = useNavigate();

  return (
    <div>
      <img src={logo} className="w-40 h-10 object-cover mt-9 ml-10" />
      <div className="min-h-screen flex flex-row items-center justify-center bg-white">
        <img src={im1} className="w-160 h-100 object-cover mt-9 ml-10" />

        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-lg flex justify-center items-center">
          <div className="flex flex-col">
            <Heading label={"Sign up"} />
            <Subheader label={"Enter required credentials to signup"} />

            <Ibox
              label={"Firstname"}
              onChange={(e) => setFirstname(e.target.value)}
            />
            <Ibox
              label={"Lastname"}
              onChange={(e) => setLastname(e.target.value)}
            />
            <Ibox
              label={"Email"}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Ibox
              label={"Password"}
              onChange={(e) => setPass(e.target.value)}
            />

            <Button
              label={"Sign up"}
              onClick={() => {
                axios.post("http://localhost:4002/api/v1/user/signup", {
                    username,
                    password,
                    firstName,
                    lastName,
                  },)
                  .then((res) => {
                    localStorage.setItem("token", res.data.token);
                    navigate("/dashboard");
                    alert("Signup successful");
                  })
                  .catch((err) => {
                    console.error(err);
                    alert("Signup failed");
                  });
              }}
            />

            <div className="flex justify-center items-center mt-4">
              <Switcher
                label={"Already signed up?"}
                func={"Login"}
                r={"signin"}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
