window.onload = function (e) {

    var btnEntrar = document.getElementById("btn1");

    var txtNome = document.getElementById("txtnome");

    var txtSobrenome = document.getElementById("txtSobrenome");

    var txtEmail = document.getElementById("txtEmail");

    var txtTelefone = document.getElementById("txtTelefone");

    var slcGenero = document.getElementById("slcGenero");

    var txtSenha = document.getElementById("txtSenha");

    txtNome.focus();

    btnEntrar.onclick = function (e) {

        e.preventDefault();

        var nome = txtNome.value;

        var sobrenome = txtSobrenome.value;

        var email = txtEmail.value;

        var Telefone = txtTelefone.value;

        var genero = slcGenero.value;

        var senha = txtSenha.value;

        

        if (nome == "") {
            exibirMensagemErro("informe o nome.");
        }

        else if (sobrenome == "") {
            exibirMensagemErro(" informe o sobrenome .");

        }

        else if (email == "") {

            exibirMensagemErro("informe o email .");
        }

        else if (Telefone == "") {
            exibirMensagemErro("informe o telefone .");
        }


        else if (senha == "") {
            exibirMensagemErro("informe a senha .");
        }

        else {
            cadastra(nome, sobrenome, email, genero, telefone, senha);

        }

    };

    function exibirMensagemErro(mensagem) {

        var spnErro = document.getElementById("spnErro");

        spnErro.innerText = mensagem;

        spnErro.style.display = "block";

        setTimeout(function () {

            spnErro.style.display = " none";
        }, 5000);


    }

    function cadastra(nome, sobrenome, email, genero, telefone, senha) {

        alert("o Cadastro foi realizado com sucesso" + email);
    }

 
}