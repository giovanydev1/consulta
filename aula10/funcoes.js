const diasDaSemana = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];

const saida = document.getElementById("js");

saida.innerHTML = "<ul><h2>For IN</h2>";
//for(let i = 0; i < diasDaSemana.lenght; i++)
for (const chave in diasDaSemana) {
    saida.innerHTML += "<li>" + diasDaSemana[chave] + "</li>";  
}
saida.innerHTML +="</ul>";

saida.innerHTML += "<ul><h2>For OF</h2>";
for (const elemento of diasDaSemana) {
    saida.innerHTML += `<li>${elemento}</li>`;
}
saida.innerHTML +="</ul>";

var numero1 = 10;
var numero2 = 5;

const resultadoAritmetica = document.getElementById("resultadoAritmetica");
//Funções
//somar();
function somar(){
    let resultado = numero1 + numero2;
    resultadoAritmetica.textContent = 
    `${numero1} + ${numero2} = ${resultado}`;
}
function subtrair(){
    let resultado = numero1 - numero2;
    resultadoAritmetica.textContent = 
    `${numero1} - ${numero2} = ${resultado}`;
}
function multiplicar(){
    let resultado = numero1 * numero2;
    resultadoAritmetica.textContent = 
    `${numero1} * ${numero2} = ${resultado}`;
}
function dividir(){
    let resultado = numero1 / numero2;
    resultadoAritmetica.textContent = 
    `${numero1} / ${numero2} = ${resultado}`;
}

// Tipos de Função

const resultado = document.getElementById("resultado");

//Função tradicional
//alert(funcaoTradicional(numero1, numero2));

function mostrarFuncaoTradicional(){
    let res = funcaoTradicional(10,6);
    resultado.textContent = "Resultado da Função Tradicional é " + res;
}

function mostrarFuncaoAnonima(){
    let res = funcaoAnonima(10, 3);
    resultado.textContent = "Resultado da Função Anonima é " + res;
}

function funcaoTradicional(x , y){
    return x + y;
}

const funcaoAnonima = function(x, y){
    return x * y;
}

const arrowFunction = () => numero1 / numero2;

alert(arrowFunction());



//funcao com Callback

function calcular(x, y, operacao){
    if(y < 0) return "Zero não é permitido";
    if(x > 20) return "Numero não pode ser maior que 20";
    return operacao(x,y);
}

function mostrarFuncaoCallback(){
    //let res = calcular(10, 5, funcaoTradicional);
    let res = calcular(10,-5, (x, y) => x * y);
    resultado.textContent = "Resultado Callback = " + res;
}
