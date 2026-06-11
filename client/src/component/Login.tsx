import React, {useState} from 'react';
import axios from "axios";
import {useNavigate} from "react-router-dom";
import auth from '../store/isAuth'

const Login = () => {
    const [user,setUser] = useState<string>("")
    const [password,setPassword] = useState<string>("")
    const navigate = useNavigate();

    const handleLogin = async (e:any) => {
        e.preventDefault();
        try{
            const response = await axios.post("http://localhost:3001/api/login",{
                username: user,
                password: password,
            })
            localStorage.setItem("token",response.data.token)
            localStorage.setItem("user",JSON.stringify(response.data.user))
            auth.setTrue()
            setUser("")
            setPassword("")
            navigate("/")
        }catch(e){
            console.log(e)
        }
    }

    return (
        <div>
            <div>
                <form onSubmit={handleLogin}>
                    <input placeholder="Username" value={user} type="text" onChange={(e) => setUser(e.target.value)}/>
                    <input placeholder="Password" value={password} type="password" onChange={(e) => setPassword(e.target.value)}/>
                    <button type="submit">Login</button>
                </form>
            </div>
        </div>
    );
};

export default Login;