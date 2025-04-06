const express = require('express');
const router = express.Router();
const produtosController = require('../controllers/produtosController');
const { validateProduto } = require('../middlewares/produtosMiddleware');

router.get('/', produtosController.listProdutos);
router.get('/:id', produtosController.getProduto);
router.post('/', validateProduto, produtosController.createProduto);
router.put('/:id', validateProduto, produtosController.updateProduto);
router.delete('/:id', produtosController.deleteProduto);

module.exports = router;