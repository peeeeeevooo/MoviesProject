import React, {FC} from 'react';
import {IFavorite, IMovie} from "../types/types";
import MovieItem from "./MovieItem";

interface MovieListProps {
    movies: IMovie[];
    favorites: IFavorite[];
    setFavorites: React.Dispatch<React.SetStateAction<IFavorite[]>>;
}

const MovieList:FC<MovieListProps> = ({movies,favorites,setFavorites}) => {
    return (
        <div className="movies">
            {movies.map((movie: IMovie) => (
                <MovieItem movie = {movie} movie_key={movie.id} favorites={favorites} setFavorites={setFavorites} />
            ))}
        </div>
    );
};

export default MovieList;