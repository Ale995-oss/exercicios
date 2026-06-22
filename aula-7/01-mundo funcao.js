window.onload = function (e) {
    // vamos programar aqui !! 
    var btn1 = document.getElementById("btn1");

    btn1.onclick = function (e) {

        var mensagem = "olá mundo";

        exibirMensagem(mensagem);
    };

    function exibirMensagem(mensagem) {
        alert(mensagem);
    }
}