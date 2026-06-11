import React, {FC, useEffect, useState} from 'react';
import {IFavorite, IMovie} from "../types/types";
import {useNavigate} from "react-router-dom";
import auth from '../store/isAuth'
import {observer} from "mobx-react-lite";
import axios from "axios";

interface MovieItemProps {
    movie: IMovie,
    movie_key: number,
    favorites: IFavorite[],
    setFavorites: React.Dispatch<React.SetStateAction<IFavorite[]>>
}

const MovieItem: FC<MovieItemProps> = observer(({movie,movie_key,favorites,setFavorites}) => {

    const navigate = useNavigate();
    const us = JSON.parse(localStorage.getItem('user') || "{}");

    const toggleChange = async () => {
        let fl = false
        for(let i = 0; i < favorites.length; i++){
            if(movie.id === favorites[i].movie_id){
                fl = true
                setFavorites(prev => prev.filter(obj => obj.movie_id !== movie.id))
                try{
                    const response = await axios.delete(`http://localhost:3001/api/favorite/${us.id}/${movie.id}`);
                }catch(e){
                    console.log(e)
                }
                break;
            }
        }
        if (!fl) {
            setFavorites([...favorites, {movie_id:movie.id}]);
            try{
                const response = await axios.post("http://localhost:3001/api/favorite",{user_id: us.id, movie_id:movie.id});
            }catch (e){
                console.log(e)
            }
        }

    }

    const checkFavorites = () => {
        for(let i = 0; i < favorites.length; i++){
            if(movie.id === favorites[i].movie_id){
                return true;
            }
        }
        return false;
    }


    return (
        <div className="obj">
            {auth.auth ? <input type="checkbox" checked={checkFavorites()} onChange={toggleChange}/> : null}
        <div key={movie_key} className="card" onClick={() => navigate(`/movies/${movie.id}`)}>
            <div className="title">{movie.title}</div>
            <img src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}/>
            {movie.overview ? <div className="text">{movie.overview}</div>: <div className="text">Описания нет.</div>}
        </div>
        </div>
    );
})

export default MovieItem;