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

        // WARNING: For POST requests, body is set to null by browsers.
        var data = JSON.stringify({
            "email": Email,
        });

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var result = JSON.parse(this.responseText);
            }

            if (result.sucesso) {
                alert("email recuperado com sucesso!  ");
            }

            else {
                exibirmensagemErro(result.mensagem);
            }
        });

        xhr.open("POST", "https://localhost:44302/api/usuario/EsqueceuSenha");
        xhr.setRequestHeader("Content-Type", "application/json");

        xhr.send(data);

       
    }
            
 }
       
