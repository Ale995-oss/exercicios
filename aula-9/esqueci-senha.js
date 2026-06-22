window.onload = function (e) {
  
    var btn1 = document.getElementById("btn1");

    var txtEmail = document.getElementById("txtEmail");

    btn1.onclick = function (e) {

        e.preventDefault();

    

        var Email = txtEmail.value;

        if (Email == "") {
            exibirmensagemErro("informe o email .");

        }

        else {

            cadastra(Email);
        }
    };
    function exibirmensagemErro(mensagem) {

            var spnErro = document.getElementById("spnErro");

            spnErro.innerText = mensagem;

            spnErro.style.display = "block";

            setTimeout(function () {

                spnErro.style.display = " none";
            }, 5000);

    }

    function cadastra(Email) {

        alert("O email foi cadastrado ." + Email);
    }
            
 }
       
