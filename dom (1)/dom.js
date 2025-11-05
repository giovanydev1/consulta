// 1 - Respondendo a Eventos
const botao = document.getElementById('botao');
botao.addEventListener('click', () => {
    alert('você clicou no botão') // Não use isso aqui
});

// 2 - Acessando Elementos do DOM
const paragrafo = document.getElementById('paragrafo');
const mudarTextoBtn = document.getElementById('mudarTexto');

mudarTextoBtn.addEventListener('click', () => {
    paragrafo.textContent = 'O texto do parágrafo foi alterado!';
});

// 3 - Manipulando Estilos CSS
const estiloExemplo = document.getElementById('estiloExemplo');
const mudarEstiloBtn = document.getElementById('mudarEstilo');
const addClasseBtn = document.getElementById('adicionarClasse');
const removerClasseBtn = document.getElementById('removerClasse');

mudarEstiloBtn.addEventListener('click', () => {
    estiloExemplo.style.color = 'blue';
    estiloExemplo.style.fontSize = '20px';
    estiloExemplo.style.backgroundColor = '#f0f0f0';
});

addClasseBtn.addEventListener('click', () => {
    estiloExemplo.classList.add('novoEstilo');
});

removerClasseBtn.addEventListener('click', () =>{
    estiloExemplo.classList.remove('novoEstilo');
});

// 4 - Criando Elementos com JS
const addParagrafoBtn = document.getElementById('adicionarParagrafo');
addParagrafoBtn.addEventListener('click', () => {
    const novoParagrafo = document.createElement('p');
    novoParagrafo.textContent = "Este é um paragrafo criado e adicionado pelo JS";
    addParagrafoBtn.parentElement.appendChild(novoParagrafo);
});

// 5 - Remover Elementos com JS
const paragrafoRemover = document.getElementById('paragrafoRemover');
const removerParagrafoBtn = document.getElementById('removerParagrafo');

removerParagrafoBtn.addEventListener('click', () => {
    paragrafoRemover.remove();
})

// 6 - Projeto Final: Contador Simples

const contadorValor = document.getElementById('contadorValor');
const aumentarBtn = document.getElementById('aumentar');
const diminuirBtn = document.getElementById('diminuir');

let contador = 0;

aumentarBtn.addEventListener('click', () => {
    contador++;
    contadorValor.innerText = contador;
});

diminuirBtn.addEventListener('click', () => {
    contador--;
    contadorValor.innerText = contador;
});