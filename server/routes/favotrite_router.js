import {Router} from "express";
import favoriteController from "../controller/favoriteController.js";

const router = Router()

router.post('/favorite',favoriteController.createFavorite);
router.delete('/favorite/:user_id/:movie_id',favoriteController.deleteFavorite);
router.get('/favorite/:user_id',favoriteController.getFavorite);
export default router;