import React, {useEffect, useState} from 'react';
import {useParams, useNavigate} from "react-router-dom";
import {IFavorite, IMovieDetails} from "../types/types";
import axios from "axios";
import Header from "./Header";
import auth from '../store/isAuth'
import {observer} from "mobx-react-lite";

const MovieDetail = observer(() => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [movie, setMovie] = useState<IMovieDetails | null>(null);
    const [user, setUser] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true);
    const us = JSON.parse(localStorage.getItem("user") || "{}");
    const [favorites,setFavorites] = useState<IFavorite[]>([]);

    async function fetchFavoriteMovies() {
        try{
            const response = await axios.get<IFavorite[]>(`http://localhost:3001/api/favorite/${us.id}`);
            setFavorites(response.data);
        }catch (e){
            console.log(e);
        }
    }

    useEffect(() => {
        if (id) {
            fetchMovie();
        }
        checkAuth();
        fetchFavoriteMovies();
    }, [id]);

    async function fetchMovie() {
        try {
            setLoading(true);
            const response = await axios.get<IMovieDetails>(`http://localhost:3001/api/mov/${id}`);
            setMovie(response.data);
            console.log('Movie data:', response.data);
        } catch (e) {
            console.log('Error fetching movie:', e);
        } finally {
            setLoading(false);
        }
    }

    const checkAuth = async () => {
        const token = localStorage.getItem("token");
        try {
            const response = await axios.get('http://localhost:3001/api/token', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setUser(response.data.user.username);
        } catch (err) {
            console.log(err);
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            auth.setFalse()
        }
    }

    if (loading) {
        return (
            <div>
                <Header user={user}/>
                <div>Загрузка...</div>
            </div>
        );
    }

    if (!movie) {
        return (
            <div>
                <Header user={user}/>
                <div>Фильм не найден</div>
            </div>
        );
    }

    const checkFavorites = () => {
        for(let i = 0; i < favorites.length; i++){
            if(movie.id === favorites[i].movie_id){
                return true;
            }
        }
        return false;
    }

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

    return (
        <div>
            <Header user={user}/>
            <button onClick={() => navigate(-1)} className="back-button">
                ← Назад
            </button>
            <div className="movie-detail">
                <div className="movie-detail__poster">
                    <img
                        src={`https://image.tmdb.org/t/p/w400${movie.poster_path}`}
                        alt={movie.title}
                    />
                </div>
                <div className="movie-detail__info">
                    <h1>{movie.title}</h1>
                    {movie.original_title !== movie.title && (
                        <h2>{movie.original_title}</h2>
                    )}
                    {auth.auth ? <input type="checkbox" checked={checkFavorites()} onChange={toggleChange}/> : null}
                    <div className="movie-detail__meta">
                        <span>Рейтинг: {movie.vote_average.toFixed(1)}/10 ({movie.vote_count} оценок)</span>
                        <span>Год: {new Date(movie.release_date).getFullYear()}</span>
                        {movie.runtime && <span>Продолжительность: {movie.runtime} мин.</span>}
                    </div>
                    <div className="movie-detail__genres">
                        {movie.genres.map(genre => (
                            <span key={genre.id} className="genre-tag">
                                {genre.name}
                            </span>
                        ))}
                    </div>
                    {movie.tagline && (
                        <div className="movie-detail__tagline">
                            "{movie.tagline}"
                        </div>
                    )}
                    <div className="movie-detail__overview">
                        <h3>Описание</h3>
                        <p>{movie.overview || 'Описания нет.'}</p>
                    </div>
                    <div className="movie-detail__status">
                        <span>Статус: {movie.status} Популярность: {movie.popularity.toFixed(0)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
})

export default MovieDetail;