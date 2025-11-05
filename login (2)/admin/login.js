let login = sessionStorage.getItem('usuarioLogado');
if(!login) window.location.href = "../index.html";

document.getElementById('logout').addEventListener('click', e => {
    e.preventDefault();
    sessionStorage.removeItem('usuarioLogado');
    sessionStorage.removeItem('nomeUsuario');
    window.location.href = "../index.html";
});