import express from 'express';
import moviesRouter from './routes/movies_router.js'
import usersRouter from './routes/authRouter.js'
import favoriteRouter from './routes/favotrite_router.js'
import cors from 'cors';


const PORT = 3001;


const app = express();

app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use('/api',moviesRouter);
app.use('/api',usersRouter);
app.use('/api',favoriteRouter);

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));