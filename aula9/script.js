// Declarações de Variáveis

var valorGlobal = 10; // Variável Global
let valorLocal = 5; // Variável Local
const valorTexto = "15"; // const valor constante.

const elementoSaida = document.getElementById("js");

valorGlobal = valorGlobal + valorLocal + Number(valorTexto); // Texto convertido para número
// valorGlobal = valorGlobal + valorLocal;
valorGlobal += valorLocal;

elementoSaida.innerText = 
    `Valor Global = ${valorGlobal}
    Valor Local = ${valorLocal}
    Valor Texto = ${valorTexto}`;

elementoSaida.innerText += `

    Tipos de Variáveis:
        valorGlobal = ${typeof valorGlobal}
        valorLocal = ${typeof valorLocal}
        valorTexto = ${typeof valorTexto}
`;

// Operadores Relacionais
elementoSaida.innerHTML += "<hr><h2>Operadores Relacionais</h1>";
elementoSaida.innerHTML += `
    <ul>
        <li>valorGlobal == valorLocal: ${valorGlobal == valorLocal}</li>
        <li>valorGlobal != valorLocal: ${valorGlobal != valorLocal}</li>
        <li>valorGlobal > valorLocal: ${valorGlobal > valorLocal}</li>
        <li>valorGlobal < valorLocal: ${valorGlobal < valorLocal}</li>
        <li>valorGlobal >= valorLocal: ${valorGlobal >= valorLocal}</li>
        <li>valorGlobal <= valorLocal: ${valorGlobal <= valorLocal}</li>
    </ul>
`;

//Operadores Lógicos
valorGlobal = 10;
let valorComparacao1 = 10;
let valorComparacao2 = "10";

elementoSaida.innerHTML += "<h2>Operadores Lógicos</h2>";
elementoSaida.innerHTML += `
    valorGlobal == valorLocal && valorGlobal == valorTexto ${valorGlobal == valorLocal && valorGlobal == valorTexto}<br>
    valorComparacao1 == valorComparacao2 || valorComparacao1 === valorGlobal ${valorComparacao1 == valorComparacao2 || valorComparacao1 === valorGlobal}
`;

// Incremento e Decremento
elementoSaida.innerHTML +="<h2>Incremento e Decremento</h2>";
elementoSaida.innerHTML += `
valorGlobal++ = ${valorGlobal++}<br>
valorGlobal-- = ${valorGlobal--}<br>
valorGlobal = ${valorGlobal}<br>
++valorGlobal = ${++valorGlobal}<br>
--valorGlobal = ${--valorGlobal}<br>`;

//Estruturas Condicionais
if (valorGlobal == --valorComparacao1) {
    elementoSaida.innerHTML += "<h3>ValorGlobal é igual ao ValorComparacao1</h3>";
} else {
    elementoSaida.innerHTML += "<h3>ValorGlobal é diferente de valorComporacao1</h3>";
}

elementoSaida.innerHTML +=`<hr>`;
// (Condicional) ? "Bloco Verdadeiro" : "Bloco Falso"
elementoSaida.innerHTML += 
(valorGlobal == ++valorComparacao1)? 
"<h3>ValorGlobal é igual ao ValorComparacao1</h3>":
"<h3>ValorGlobal é diferente de valorComporacao1</h3>";

// pos 0 = Segunda
// pos 1 = Terça
// pos 2 = Quarta
// pos 3 = Quinta
// pos 4 = Sexta
const diasDaSemana = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];
const diaSelecionado = diasDaSemana[5];
elementoSaida.innerHTML += "<h3>Switch</h3>";
switch (diaSelecionado) {
    case "Segunda":
        elementoSaida.innerHTML +="<p>Hoje é Segunda</p>";
        break;
    case "Terça":
        elementoSaida.innerHTML +="<p>Hoje é Terça</p>";
        break;
    case "Quarta":
        elementoSaida.innerHTML +="<p>Hoje é Quarta</p>";
        break;
    case "Quinta":
        elementoSaida.innerHTML +="<p>Hoje é Quinta</p>";
        break;
    case "Sexta":
        elementoSaida.innerHTML +="<p>Hoje é Sexta</p>";
        break;

    default:
        elementoSaida.innerHTML +="<p>Dia Inválido</p>";
        break;
}

// Estruturas de Laço
elementoSaida.innerHTML += "<h3>Estruturas de Laço</h3>";

let contador = 0;
elementoSaida.innerHTML += "<h4>While</h4><ul>";
while (contador < diasDaSemana.length) {
    elementoSaida.innerHTML += 
    `<li>${diasDaSemana[contador++]}</li>`;
}
elementoSaida.innerHTML +="</ul>";

contador = 0;
elementoSaida.innerHTML +="<h3>Do While</h3><ul>";
do {
    elementoSaida.innerHTML += 
    `<li>${diasDaSemana[contador++]}</li>`;
} while (contador < diasDaSemana.length);
elementoSaida.innerHTML +="</ul>";

elementoSaida.innerHTML +="<h3>For</h3><ul>";
contador = 0;
for ( ; ; ) {
    
    elementoSaida.innerHTML += 
    `<li>${diasDaSemana[contador++]}</li>`;
    if(contador > diasDaSemana.length -1) break;
    
}

elementoSaida.innerHTML +="</ul>";