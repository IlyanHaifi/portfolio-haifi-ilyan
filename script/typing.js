const text = "Etudiant en BUT MMI et Futur Développeur Web";
let i = 0;
const target = document.querySelector("#home h4");

target.textContent = "";

setInterval(() => {
  if (i < text.length) {
    target.textContent += text[i];
    i++;
  }
}, 80);