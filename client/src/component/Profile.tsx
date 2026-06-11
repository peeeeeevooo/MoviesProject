import React, {useEffect, useState} from 'react';
import axios from "axios";
import {IFavorite, IMovie, IMovieDetails, IMoviesResponse} from "../types/types";
import auth from "../store/isAuth";
import Header from "./Header";
import {useNavigate} from "react-router-dom";
import MovieList from "./MovieList";

const Profile = () => {
    const [user, setUser] = useState<string>("");
    const navigate = useNavigate();
    const [movies, setMovies] = React.useState<IMovie[]>([]);
    const us = JSON.parse(localStorage.getItem("user") || "{}");
    const [favorites,setFavorites] = useState<IFavorite[]>([]);

    useEffect(() => {
        checkAuth();
    }, []);

    useEffect(() => {
        if (favorites.length > 0) {
            fetchMovies();
        } else {
            // Если избранных нет - очищаем movies
            setMovies([]);
        }
    }, [favorites]);


    const checkAuth = async () => {
        const token = localStorage.getItem("token");
        try {
            const response = await axios.get('http://localhost:3001/api/token', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setUser(response.data.user.username);
            fetchFavoriteMovies()
        } catch (err) {
            console.log(err);
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            auth.setFalse()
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

    async function fetchMovies() {
        try {
            const moviesData: IMovie[] = [];

            for (const favorite of favorites) {
                const response = await axios.get<IMovie>(`http://localhost:3001/api/mov/${favorite.movie_id}`);
                moviesData.push(response.data);
            }

            setMovies(moviesData);

        }catch (e){
            console.log(e);
        }
    }
    return (
        <div>
            <Header user={user} />
            <button onClick={() => navigate(-1)}>Назад</button>
            <div>Profile {user}</div>
            <MovieList movies={movies} favorites={favorites} setFavorites={setFavorites} />
        </div>
    );
};

export default Profile;