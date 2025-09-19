import express from 'express';
import dotenv from 'dotenv';

import register from './routers/register.js'


// Inicializaciones
const app = express();
dotenv.config();

// Configuraciones
app.set('port', process.env.PORT || 3000);

// Middelwares
app.use(express.json())

app.use('/api', register);



// Manejo de una ruta no encontrda
app.use((req, res) => res.status(404).send("Endpoint no encontrado - 404"))


export default app;