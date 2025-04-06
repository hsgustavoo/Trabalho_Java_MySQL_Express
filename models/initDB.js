const pool = require('../configs/database');
const fs = require('fs');
const path = require('path');

async function initializeDatabase() {
    try {
    // Criar tabela clientes
        const clientesSQL = fs.readFileSync(path.join(__dirname, 'clientes.sql'), 'utf8');
        await pool.query(clientesSQL);
    
        // Criar tabela produtos
        const produtosSQL = fs.readFileSync(path.join(__dirname, 'produtos.sql'), 'utf8');
        await pool.query(produtosSQL);
    
        console.log('Banco de dados inicializado com sucesso!');
    } catch (error) {
        console.error('Erro ao inicializar o banco de dados:', error);
    }
}

module.exports = initializeDatabase;