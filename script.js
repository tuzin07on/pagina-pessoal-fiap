document.addEventListener("DOMContentLoaded", function () {

  const menuToggle = document.getElementById("menu-toggle");
  const menu = document.querySelector("nav ul");

  menuToggle.addEventListener("click", () => {
    menu.classList.toggle("active");
  });

});

const acc = document.querySelector(".accordion-btn");

acc.onclick = function () {
  const content = document.querySelector(".accordion-content");

  if (content.style.display === "block") {
    content.style.display = "none";
  } else {
    content.style.display = "block";
  }
};

// BOTÃO VOLTAR AO TOPO
const topBtn = document.getElementById("topBtn");

window.onscroll = function () {
  if (document.documentElement.scrollTop > 200) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
};

topBtn.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  const mensagemForm = document.getElementById("form-message");

  // Regex para validar e-mail
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Validação nome
  if (nome.length < 3) {
    mensagemForm.innerHTML = "O nome deve ter pelo menos 3 caracteres.";
    mensagemForm.style.color = "red";
    return;
  }

  // Validação email
  if (!emailValido.test(email)) {
    mensagemForm.innerHTML = "Digite um e-mail válido.";
    mensagemForm.style.color = "red";
    return;
  }

  // Validação mensagem
  if (mensagem.length < 10) {
    mensagemForm.innerHTML = "A mensagem deve ter pelo menos 10 caracteres.";
    mensagemForm.style.color = "red";
    return;
  }

  // Simulação envio
  console.log("Dados enviados:");
  console.log({
    nome,
    email,
    mensagem
  });

  mensagemForm.innerHTML = "Mensagem enviada com sucesso!";
  mensagemForm.style.color = "green";

  // Resetar formulário
  form.reset();
});