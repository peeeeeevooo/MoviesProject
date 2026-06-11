import pool from '../db.js';

class FavoriteController {
    async createFavorite(req, res) {
        const {user_id,movie_id} = req.body;
        const newFavorite = await pool.query(`INSERT INTO favorite (user_id,movie_id) VALUES (${user_id},${movie_id})`)
        res.json(newFavorite);
    }
    async deleteFavorite(req, res) {
        const {user_id,movie_id} = req.params;
        const favorite = await pool.query(`DELETE FROM favorite WHERE movie_id = ${movie_id} and user_id = ${user_id}`);
        res.json(favorite);
    }

    async getFavorite(req, res) {
        const user_id = req.params.user_id;
        const favorite = await pool.query(`SELECT movie_id FROM favorite WHERE user_id = ${user_id}`);
        res.json(favorite.rows);
    }
}

export default new FavoriteController();