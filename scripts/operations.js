// lire le contenu de la balise h1
const contentOfH1tags = document.getElementsByTagName("h1");

// afficher le contenu des balises h1
console.log(contentOfH1tags);

// contenu de la premiere balise h1
const firstH1 = contentOfH1tags[0];
console.log(firstH1.innerHTML);

// libelé du document
const button = document.getElementById("calculer");
const buttonLabel = button.innerText;
console.log(buttonLabel);
