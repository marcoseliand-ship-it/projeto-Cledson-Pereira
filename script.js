// Rolagem suave dos links

document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', function(e){

        e.preventDefault();

        const id = this.getAttribute('href');

        document.querySelector(id).scrollIntoView({

            behavior:'smooth'

        });

    });

});

// Envio do formulário

const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Mensagem enviada com sucesso! Em breve entraremos em contato.");

    form.reset();

});