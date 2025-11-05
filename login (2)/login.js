const btnLogin = document.getElementById('btnLogin');
const btnFechar = document.getElementById('btnFechar');
const login = document.getElementById('login');

btnLogin.onclick = function(){
    login.showModal();
}

btnFechar.onclick = function(){
    login.close();
}

var dados = [
    {nome: "user", email: "user@email.com", senha: "123"},
    {nome: "aluno", email: "aluno@aluno.com", senha: "aluno"}
];

const formLogin = document.querySelector('#login form');

formLogin.addEventListener('submit', e => {
    e.preventDefault();

    let msgErro = document.querySelector('.erro');
    if (msgErro) {
        login.removeChild(msgErro);
    }

    let email = document.getElementById('email').value;
    let senha = document.getElementById('senha').value;

    dados.forEach( usuario => {
        if (usuario.email === email && usuario.senha === senha) {
            sessionStorage.setItem("usuarioLogado", "true");
            sessionStorage.setItem('nomeUsuario', usuario.nome);

            window.location.href = "./admin/index.html";
        }
    });

    let usuarioLogado = sessionStorage.getItem('usuarioLogado');

    if (!usuarioLogado) {
        let erro = document.createElement('p');
        erro.classList.add('erro');
        erro.innerText = "Login ou senha Inválido";
        login.insertBefore(erro, login.firstChild);
        this.reset();
    }
});