import React, {FC, useState} from 'react';
import axios from "axios";
import {IReg} from "../types/types";
import {useNavigate} from "react-router-dom";
import auth from '../store/isAuth'

const Register:FC = () => {

    const [user,setUser] = useState<string>("")
    const [password,setPassword] = useState<string>("")
    const navigate = useNavigate();


    const handleRegister = async (e:any) =>{
        e.preventDefault()
        try{
            const response = await axios.post<IReg>("http://localhost:3001/api/register",{username:user,password:password})

            localStorage.setItem("token",response.data.token)
            localStorage.setItem("user",JSON.stringify(response.data.user))
            auth.setTrue()
            setUser("")
            setPassword("")
            navigate("/")
        }catch (e){
            console.log(e);
        }
    }


    return (
        <div>
            <form onSubmit={handleRegister}>
                <input placeholder="Username" value={user} type="text" onChange={(e) => setUser(e.target.value)}/>
                <input placeholder="Password" value={password} type="password" onChange={(e) => setPassword(e.target.value)}/>
                <button type="submit">Register</button>
            </form>
        </div>
    );
};

export default Register;