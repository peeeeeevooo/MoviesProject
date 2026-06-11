import React, {useEffect, useState} from 'react';
import "./styles/app.css"
import Main from "./component/Main";
import axios from "axios";
import {ICheck} from "./types/types";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Login from "./component/Login";
import Register from "./component/Register";
import MovieDetail from "./component/MovieDetail";
import Profile from "./component/Profile";


const App = () => {


    return (
        <BrowserRouter>
            <div>
                <Routes>
                    <Route path="/" element={<Main/>}/>
                    <Route path="/login" element={<Login/>}/>
                    <Route path="/register" element={<Register/>}/>
                    <Route path="/movies/:id" element={<MovieDetail/>}/>
                    <Route path="/profile" element={<Profile/>}/>
                </Routes>
            </div>
        </BrowserRouter>
    );
};

export default App;