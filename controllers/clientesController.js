const clientesService = require('../services/clientesService');

async function listClientes(req, res, next) {
    try {
        const clientes = await clientesService.getAllClientes();
        res.json(clientes);
    } catch (error) {
        next(error);
    }
}

async function getCliente(req, res, next) {
    try {
        const cliente = await clientesService.getClienteById(req.params.id);
        if (!cliente) {
            return res.status(404).json({ error: 'Cliente não encontrado' });
        }
        res.json(cliente);
    } catch (error) {
        next(error);
    }
}

async function createCliente(req, res, next) {
    try {
        const novoCliente = await clientesService.createCliente(req.body);
        res.status(201).json(novoCliente);
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Email já cadastrado' });
        }
        next(error);
    }
}

async function updateCliente(req, res, next) {
    try {
        const clienteAtualizado = await clientesService.updateCliente(req.params.id, req.body);
        res.json(clienteAtualizado);
    } catch (error) {
        next(error);
    }
}

async function deleteCliente(req, res, next) {
    try {
        await clientesService.deleteCliente(req.params.id);
        res.status(204).end();
    } catch (error) {
        next(error);
    }
}

module.exports = {
    listClientes,
    getCliente,
    createCliente,
    updateCliente,
    deleteCliente
};