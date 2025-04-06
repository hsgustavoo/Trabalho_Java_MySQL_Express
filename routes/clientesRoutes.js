const express = require('express');
const router = express.Router();
const clientesController = require('../controllers/clientesController');
const { validateCliente } = require('../middlewares/clientesMiddleware');

router.get('/', clientesController.listClientes);
router.get('/:id', clientesController.getCliente);
router.post('/', validateCliente, clientesController.createCliente);
router.put('/:id', validateCliente, clientesController.updateCliente);
router.delete('/:id', clientesController.deleteCliente);

module.exports = router;