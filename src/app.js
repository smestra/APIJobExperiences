import express from 'express';
import morgan from 'morgan';
import cors  from 'cors';
import { routerApi } from './routes/routes.js';

const app = express();

const PORT = process.env.PORT || 4000;
app.set('port', PORT);


app.use(express.json());
app.use(morgan("dev"));
app.use(cors({
    origin: 'http://localhost:4200',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));


routerApi(app);

app.get('/api/test', (req, res) => {
    res.json({ mensaje: 'API conectada a MongoDB correctamente' });
});

// app.listen(PORT, () => {
//     console.log('Servidor corriendo en http://localhost:${PORT}');
// });

export default app;