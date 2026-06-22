window.onload = function (e) {
    // vamos programar aqui !! 
    var btnEntrar = document.getElementById("btn1");

    var txtEmail = document.getElementById("txtEmail");

    var txtSenha = document.getElementById("txtSenha")

    txtEmail.focus();

    btnEntrar.onclick = function (e) {

        e.preventDefault();

        var email = txtEmail.value;

        var senha = txtSenha.value;

        if (email == "") {
            exibirMensagemErro("campo E-mail obrigatorio.");
        }

        else if (senha == "") {
            exibirMensagemErro("campo senha obrigatorio. ");

        }

        else {
            realizarLogin(email,senha)

        }


    };

    function exibirMensagemErro(mensagem) {

        var spnErro = document.getElementById("spnErro");

        spnErro.innerText = mensagem;

        spnErro.style.display = "block";

        setTimeout(function () {

            spnErro.style.display = " none";
        }, 5000 );


    }

    function realizarLogin (email, senha) { 

        alert("o login foi realizado para o usuario" + email);
    }


}