const router = require('express').Router();
const controller = require('../controllers/logros_controller');
const resetearController = require('../controllers/resetear_controller');

const auth = require('../middleware/auth');
const requiereServicio = require('../middleware/requiereServicio');

router.get('/', auth, controller.listar);
router.post('/progreso', auth, controller.registrarProgreso);

router.delete(
    '/reset',
    auth,
    requiereServicio('resetear_logros'),
    resetearController.resetear
);

module.exports = router;
