function validateCliente(req, res, next) {
    const { nome, sobrenome, email, idade } = req.body;
    
    if (!nome || !sobrenome || !email || !idade) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }
    
    if (typeof idade !== 'number' || idade < 0) {
        return res.status(400).json({ error: 'Idade deve ser um número positivo' });
    }
    
    if (!email.includes('@')) {
        return res.status(400).json({ error: 'Email inválido' });
    }
    
    next();
}
  
module.exports = {
    validateCliente
};