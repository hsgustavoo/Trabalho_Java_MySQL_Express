document.addEventListener('DOMContentLoaded', function() {
    // Controle das abas
    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            const tabId = button.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Carregar dados iniciais
    loadClientes();
    loadProdutos();
    
    // Event listeners para os botões
    document.getElementById('add-cliente').addEventListener('click', addCliente);
    document.getElementById('add-produto').addEventListener('click', addProduto);
});

// Funções para Clientes
async function loadClientes() {
    try {
        const response = await fetch('/clientes');
        const clientes = await response.json();
        const listContainer = document.getElementById('clientes-list');
        listContainer.innerHTML = '';
        
        clientes.forEach(cliente => {
            const clienteCard = document.createElement('div');
            clienteCard.className = 'item-card';
            clienteCard.innerHTML = `
                <h3>${cliente.nome} ${cliente.sobrenome}</h3>
                <p>Email: ${cliente.email}</p>
                <p>Idade: ${cliente.idade}</p>
                <div class="item-actions">
                    <button class="edit-btn" onclick="editCliente(${cliente.id})">Editar</button>
                    <button class="delete-btn" onclick="deleteCliente(${cliente.id})">Excluir</button>
                </div>
            `;
            listContainer.appendChild(clienteCard);
        });
    } catch (error) {
        console.error('Erro ao carregar clientes:', error);
    }
}

async function addCliente() {
    const nome = document.getElementById('cliente-nome').value;
    const sobrenome = document.getElementById('cliente-sobrenome').value;
    const email = document.getElementById('cliente-email').value;
    const idade = document.getElementById('cliente-idade').value;
    
    try {
        const response = await fetch('/clientes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ nome, sobrenome, email, idade: parseInt(idade) }),
        });
        
        if (response.ok) {
            loadClientes();
            // Limpar os campos
            document.getElementById('cliente-nome').value = '';
            document.getElementById('cliente-sobrenome').value = '';
            document.getElementById('cliente-email').value = '';
            document.getElementById('cliente-idade').value = '';
        }
    } catch (error) {
        console.error('Erro ao adicionar cliente:', error);
    }
}

async function deleteCliente(id) {
    try {
        const response = await fetch(`/clientes/${id}`, {
            method: 'DELETE',
        });
        
        if (response.ok) {
            loadClientes();
        }
    } catch (error) {
        console.error('Erro ao deletar cliente:', error);
    }
}

// Funções para Produtos (similares às de clientes)
async function loadProdutos() {
    try {
        const response = await fetch('/produtos');
        const produtos = await response.json();
        const listContainer = document.getElementById('produtos-list');
        listContainer.innerHTML = '';
        
        produtos.forEach(produto => {
            const produtoCard = document.createElement('div');
            produtoCard.className = 'item-card';
            produtoCard.innerHTML = `
                <h3>${produto.nome}</h3>
                <p>${produto.descricao || 'Sem descrição'}</p>
                <p>Preço: R$ ${produto.preco.toFixed(2)}</p>
                <div class="item-actions">
                    <button class="edit-btn" onclick="editProduto(${produto.id})">Editar</button>
                    <button class="delete-btn" onclick="deleteProduto(${produto.id})">Excluir</button>
                </div>
            `;
            listContainer.appendChild(produtoCard);
        });
    } catch (error) {
        console.error('Erro ao carregar produtos:', error);
    }
}

async function addProduto() {
    const nome = document.getElementById('produto-nome').value;
    const descricao = document.getElementById('produto-descricao').value;
    const preco = document.getElementById('produto-preco').value;
    
    try {
        const response = await fetch('/produtos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ nome, descricao, preco: parseFloat(preco) }),
        });
        
        if (response.ok) {
            loadProdutos();
            // Limpar os campos
            document.getElementById('produto-nome').value = '';
            document.getElementById('produto-descricao').value = '';
            document.getElementById('produto-preco').value = '';
        }
    } catch (error) {
        console.error('Erro ao adicionar produto:', error);
    }
}

async function deleteProduto(id) {
    try {
        const response = await fetch(`/produtos/${id}`, {
            method: 'DELETE',
        });
        
        if (response.ok) {
            loadProdutos();
        }
    } catch (error) {
        console.error('Erro ao deletar produto:', error);
    }
}

// Adiciona as funções ao escopo global para que possam ser chamadas pelo onclick
window.editCliente = async function(id) {
    // Implemente a edição conforme necessário
    alert(`Editar cliente ${id} - Implemente esta função`);
};

window.editProduto = async function(id) {
    // Implemente a edição conforme necessário
    alert(`Editar produto ${id} - Implemente esta função`);
};

window.deleteCliente = deleteCliente;
window.deleteProduto = deleteProduto;