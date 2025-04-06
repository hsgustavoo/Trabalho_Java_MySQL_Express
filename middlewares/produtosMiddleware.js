function validateProduto(req, res, next) {
    const { nome, preco } = req.body;
    
    if (!nome || !preco) {
        return res.status(400).json({ error: 'Nome e preço são obrigatórios' });
    }
    
    if (typeof preco !== 'number' || preco <= 0) {
        return res.status(400).json({ error: 'Preço deve ser um número positivo' });
    }
    
    next();
}
  
module.exports = {
    validateProduto
};