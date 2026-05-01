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