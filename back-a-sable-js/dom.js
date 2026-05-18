function afficherDansLebody (){
    inseraisDansBody (`
        <h1>premier titre de la page</h1>
        `)
}


function inseraisDansBody (titre){
	document.querySelector("h1").innerHTML += `<h1>premier titre de la page</h1>`
}
afficherDansLebody(inseraisDansBody)



// EXERCICES 2 
let spawn = document.getElementById("btn1");

spawn.addEventListener("click", () => {

    spwan.forEach(bouton => {
        
    });

  if (getComputedStyle(div1).display != "none") {
    div1.style.display = "none";
  } else {
    div1.style.display ="block";
  }
});

//EXERCICES 3
//On récupère tous les éléments avec la classe "border"
const squares = document.querySelectorAll('.border');

squares.forEach(square => {
    square.addEventListener('click', function() {
        
        //  si un carré est déjà sélectionné
        const currentSelected = document.querySelector('.border.selected');

        // Si un carré sélectionné existe ET que ce n'est pas celui sur lequel on clique
        if (currentSelected && currentSelected !== this) {
            currentSelected.classList.remove('selected');
        }

        // On bascule (toggle) la couleur sur le carré cliqué
        
        this.classList.toggle('selected');
    });
});