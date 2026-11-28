const logrosService = require('../services/logros_service');

async function resetear(req, res) {
    try {
        const resultado = await logrosService.resetear(req.user.id);
        res.json(resultado);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
}

module.exports = { resetear };