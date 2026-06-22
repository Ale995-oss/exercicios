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

    function realizarLogin(email, senha) { 

        // WARNING: For POST requests, body is set to null by browsers.
        var data = JSON.stringify({
            "EMAIL": email,
            "SENHA": senha,
        });

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var loginresult = JSON.parse(this.responseText);

                if (loginresult.sucesso) {

                    alert("logou ! ");
                }

                else {
                    exibirMensagemErro(loginresult.mensagem);
                }
            }
        });

        xhr.open("POST", "https://localhost:44302/api/usuario/login");
        xhr.setRequestHeader("Content-Type", "application/json");

        xhr.send(data);

    }


}