import axios from "axios";
import pool from "../db.js";

class MoviesController {

    async getMovies(req,res) {
        const page = req.params.page;
        const language='ru-RU'
        const options = {
            method: 'GET',
            url: `https://api.themoviedb.org/3/movie/popular?language=${language}&page=${page}`,
            headers: {
                accept: 'application/json',
                Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjMDcwMjNjZTA5Njg2ZTYyZGIwNTRhMGM1YjVkOGI5OSIsIm5iZiI6MTc2MDAxMDc0NS4xNjUsInN1YiI6IjY4ZTdhMWY5ODVkYzczMjJkZWFhMTU2OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.YVDIslnOKucLQpADowQVGJrAvOdSZk5Gq1ool6f9Gs8'
            }
        };
        const response = await axios.request(options)
        res.json(response.data);
    }

    async getMovie(req, res) {
        const id = req.params.id;
        const options={
            method: 'GET',
            url: `https://api.themoviedb.org/3/movie/${id}?language=ru-RU`,
            headers: {
                accept: 'application/json',
                Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjMDcwMjNjZTA5Njg2ZTYyZGIwNTRhMGM1YjVkOGI5OSIsIm5iZiI6MTc2MDAxMDc0NS4xNjUsInN1YiI6IjY4ZTdhMWY5ODVkYzczMjJkZWFhMTU2OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.YVDIslnOKucLQpADowQVGJrAvOdSZk5Gq1ool6f9Gs8'
            },
        }
        const response = await axios.request(options)
        res.json(response.data);
    }
}

export default new MoviesController();