import React, {FC, useEffect, useState} from 'react';
import {useNavigate} from "react-router-dom";
import auth from '../store/isAuth'
import {observer} from "mobx-react-lite";

interface IHeaderProps {
    user: string
}

const Header:FC<IHeaderProps> = observer(({user}) => {


    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        auth.setFalse()
        console.log(auth.auth);
        navigate("/");
    }



    return (
        <div className="Head">
            <div className="head_text" onClick={() => navigate('/')}>Movies</div>
            <div className="head_btn">
                {auth.auth ? <div className="log"><div className="user" onClick={() => navigate('/profile')}>{user}</div>
                        <button className="btn" onClick={handleLogout}>Logout</button></div>
                    : <div>
                    <button className="btn" onClick={() => navigate('/register')}>Register</button>
                    <button className="btn" onClick={() => navigate('/login')}>Login</button></div>
                }

            </div>
        </div>
    );
})

export default Header;