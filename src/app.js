const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const authRoutes = require('./routes/auth_routes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const origenes = [process.env.FRONTEND_URL, 'http://localhost:5173'].filter(Boolean);

const app = express();

const frontendURL = process.env.FRONTEND_URL;

app.use(helmet());

app.use(cors({
  origin: origenes,
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/logros', require('./routes/logros_routes'));
app.use('/api/niveles', require('./routes/niveles_routes'));
app.use('/api/configuracion', require('./routes/configuracion_routes'));
app.use('/api/roles', require('./routes/roles_routes'));
app.use('/api/servicios', require('./routes/servicios_routes'));
app.use('/api/usuarios', require('./routes/usuarios_routes'));
app.use('/api/checkpoint', require('./routes/checkpoint_routes'));

app.get('/', (req, res) => {
  res.json({ message: 'API de El Camino del Humedal' });
});

app.use('/api/configuracion', require('./routes/configuracion_routes'));
app.use(notFound);
app.use(errorHandler);

module.exports = app;
