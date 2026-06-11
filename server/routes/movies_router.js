import {Router} from 'express';
import MoviesController from '../controller/movies_controller.js';

const router = Router();

router.get('/movie/:page', MoviesController.getMovies);
router.get('/mov/:id', MoviesController.getMovie);

export default router;