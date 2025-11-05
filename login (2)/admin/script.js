let dados = JSON.parse(localStorage.getItem('dados')) || [];

const nome = document.getElementById('nome');
const quantidade = document.getElementById('quantidade');
const preco = document.getElementById('preco');
const email = document.getElementById('email');
const dataValidade = document.getElementById('dataValidade');
const disponivel = document.getElementById('disponivel');

document.getElementById('formProduto').addEventListener('submit', e => {
    e.preventDefault();

    const produto ={
        nome: nome.value,
        quantidade: quantidade.value,
        preco: preco.value,
        email: email.value,
        dataValidade: dataValidade.value,
        disponivel: disponivel.checked,
    };

    dados.push(produto);

    localStorage.setItem('dados', JSON.stringify(dados));

    window.location.href = "./index.html";
});

function atualizarTabela(){
    const tbody = document.querySelector('#tabela tbody');
    tbody.innerHTML = "";

    dados.forEach((produto, index) => {
        const linha = document.createElement('tr');
        linha.innerHTML = `
            <td>${produto.nome}</td>
            <td>${produto.quantidade}</td>
            <td>${produto.preco}</td>
            <td>${produto.email}</td>
            <td>${produto.dataValidade || '-'}</td>
            <td>${produto.nome? "Sim" : "Não"}</td>
            <td>
                <a href="?chave=${index}">Editar</a>
                <a href="#" onclick="removerProduto(${index})">Excluir</a>
            </td>
        `;
        tbody.appendChild(linha);
    });
}

function removerProduto(index){
    dados.splice(index, 1);
    localStorage.setItem('dados', JSON.stringify(dados));
    window.location.reload();
}

window.onload = atualizarTabela;