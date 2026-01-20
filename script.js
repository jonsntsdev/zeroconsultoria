function validarFormulario(event) {
event.preventDefault();

  let nome = document.getElementsByName('name')[0].value;
  let email = document.getElementsByName('email')[0].value;
  let mensagem = document.getElementsByName('message')[0].value;
  let form = document.getElementById("formContato");

  if (nome.trim() === "") {
    alert("Nome não informado");
    return;
  }

  if (email.trim() === "") {
    alert ("E-mail não informado");
    return;
  }

  if (mensagem.trim() === "") {
    alert("Diga como podemos ajudar")
    return;
  }

  alert("Tudo certo, " + nome + "! Você será redirecionado para o sistema de envio seguro.");

  form.submit();
}

document.getElementById('btnEnviar').addEventListener("click", validarFormulario,);

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            const headerOffset = 120;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    });
});
