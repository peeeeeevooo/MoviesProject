import React, {FC, useEffect, useState} from 'react';
import {ICheck, IFavorite, IMovie, IMoviesResponse} from "../types/types";
import axios from "axios";
import MovieItem from "./MovieItem";
import MovieList from "./MovieList";
import Header from "./Header";
import auth from '../store/isAuth'
import {observer} from "mobx-react-lite";


const Main:FC= observer(() => {

    const [user,setUser] = useState<string>("")
    const [pagination,setPagination] = useState<number>(1);
    const us = JSON.parse(localStorage.getItem("user") || "{}");
    const [favorites,setFavorites] = useState<IFavorite[]>([]);


    useEffect(() => {
        if(!!localStorage.getItem("user")) {
            fetchFavoriteMovies()
        }
        checkAuth()
    },[])

    const checkAuth = async () => {
        const token = localStorage.getItem("token")
        try{
            const response = await axios.get<ICheck>('http://localhost:3001/api/token',{
                headers:{
                    Authorization: `Bearer ${token}`
                }
            });
            setUser(response.data.user.username);
        }catch(err){
            console.log(err)
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            auth.setFalse()
        }
    }

    const [movies, setMovies] = React.useState<IMovie[]>([]);

    useEffect(() => {
        fetchMovies();
    },[pagination])

    async function fetchMovies() {
        try{
            const response = await axios.get<IMoviesResponse>(`http://localhost:3001/api/movie/${pagination}`);
            setMovies(response.data.results);

        }catch (e){
            console.log(e);
        }
    }


    async function fetchFavoriteMovies() {
        try{
            const response = await axios.get<IFavorite[]>(`http://localhost:3001/api/favorite/${us.id}`);
            setFavorites(response.data);
        }catch (e){
            console.log(e);
        }
    }

    return (
     <div>
         <Header user={user} />
         <MovieList movies={movies} favorites={favorites} setFavorites={setFavorites} />
         <div className="pagination">
             {[1, 2, 3, 4, 5].map(page => (
                 <div
                     key={page}
                     className={`element ${pagination === page ? 'active' : ''}`}
                     onClick={() => setPagination(page)}
                 >
                     {page}
                 </div>
             ))}
         </div>
     </div>
    );
})

export default Main;