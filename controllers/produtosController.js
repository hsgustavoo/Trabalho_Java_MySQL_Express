const produtosService = require('../services/produtosService');

async function listProdutos(req, res, next) {
    try {
        const produtos = await produtosService.getAllProdutos();
        res.json(produtos);
    } catch (error) {
        next(error);
    }
}

async function getProduto(req, res, next) {
    try {
        const produto = await produtosService.getProdutoById(req.params.id);
        if (!produto) {
            return res.status(404).json({ error: 'Produto não encontrado' });
        }
        res.json(produto);
    } catch (error) {
        next(error);
    }
}

async function createProduto(req, res, next) {
    try {
        const novoProduto = await produtosService.createProduto(req.body);
        res.status(201).json(novoProduto);
    } catch (error) {
        next(error);
    }
}

async function updateProduto(req, res, next) {
    try {
        const produtoAtualizado = await produtosService.updateProduto(req.params.id, req.body);
        res.json(produtoAtualizado);
    } catch (error) {
        next(error);
    }
}

async function deleteProduto(req, res, next) {
    try {
        await produtosService.deleteProduto(req.params.id);
        res.status(204).end();
    } catch (error) {
        next(error);
    }
}

module.exports = {
    listProdutos,
    getProduto,
    createProduto,
    updateProduto,
    deleteProduto
};