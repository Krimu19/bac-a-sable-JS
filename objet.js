/*let promo11 = [

    {
        prenom : "alexis",
        age : 19,
        ville : "St Etienne",
        job : "gagner de l'argent"
    },
    {
        prenom : "Romain",
        age : 27,
        ville : "St Etienne", 
        job : "data scientist"
    },
    {
        prenom : "Ludivine",
        age : 29,
        ville : "St Etienne", 
        job : "formatrice"
    },
    {
        prenom : "Nico",
        age : 42,
        ville : "St Etienne", 
        job : "eleveur de poulet"
    },
]   //prendre les eleves un par un
promo11.forEach(eleve => {
    document.querySelector("body").innerHTML+= `<p>le prenom de l'eleve est ${eleve.prenom} et sont age et de ${eleve.age}</p>`
});


// autre facon de faire 


let promo11 = [

    {
        prenom: "Akram",
        age: 20,
        ville: "St Etienne",
        job: "boxe mondiale"
    },
    {
        prenom: "Romain",
        age: 27,
        ville: "St Etienne",
        job: "data scientist"
    },
    {
        prenom: "Ludivine",
        age: 29,
        ville: "St Etienne",
        job: "formatrice"
    },
    {
        prenom: "Nico",
        age: 42,
        ville: "St Etienne",
        job: "eleveur de poulet"
    },
]

/**
 * role : afficher des fiche eleve dans le dom
 * @param {*} tableauPromo11 
 * return : rien car elle affiche
 
function ficheEleveDansDOM(tableauPromo11) {

    //prendre les eleves un par un 
    tableauPromo11.forEach(eleve => {
        // ecrtire leur prenom, leur age et leur ville en console 

        //apeller ma fonction dont le rôle est d'envoyer dans le DOM
        ajouterAuBody(`
            <div class="deeppink txt-white mb-50 w30 txt">
                <h2>${eleve.prenom}</h2>
                <p>${eleve.age}</p>
                <p>${eleve.ville}</p>
                <p>${eleve.job}</p>
            </div>
        `)

    });

}


function ajouterAuBody(trucAafficher) {

    document.querySelector("body").innerHTML += trucAafficher

}

ficheEleveDansDOM(promo11)
 
*/







//EXERCICE RECETTES

let recette={
  nom:"poulet rôti au thym et à l'ail",
  difficulte: "Facile",
  tempPreparation: "15 min",
  tempCuisson: "1h 15 min",
  nbrPortions: 6,
  ingredients : ["huile d'olive","beurre fondu","feuilles de thym","sel","poivre","ail"]
}
console.log(`Recette du ${recette.nom}
difficulte : ${recette.difficulte} 
tempPreparation:${recette.tempPreparation}
tempCuisson:${recette.tempCuisson}
nbrPortions:${recette.nbrPortions} 
ingredients:${recette.ingredients}`)

let recettes = [
  {
    nom: "poulet rôti au thym et à l'ail",
    difficulte: "Facile",
    tempPreparation: "15 min",
    tempCuisson: "1h 15 min",
    nbrPortions: 6,
    ingredients: ["huile d'olive","beurre fondu","feuilles de thym","sel","poivre","ail"]
  },
  {
    nom: "spaghetti à la bolognaise",
    difficulte: "Moyenne",
    tempPreparation: "20 min",
    tempCuisson: "40 min",
    nbrPortions: 4,
    ingredients: ["spaghetti","viande hachée","oignon","carotte","tomate concassée","ail","huile d'olive","sel","poivre"]
  },
  {
    nom: "salade César",
    difficulte: "Facile",
    tempPreparation: "15 min",
    tempCuisson: "0 min",
    nbrPortions: 2,
    ingredients: ["laitue romaine","croûtons","parmesan râpé","filet de poulet","sauce César","sel","poivre"]
  }
];
recettes.forEach(recette => {
    let ingredientsListe =""

    recette.ingredients.forEach(ingredient=> {

       ingredientsListe += `<li>${ingredient}</li>`
       console.log(ingredientsListe)
    });

    ajouterAubody(`
        <div class="txt-center or radius w30">
        <h2 class="txt-center">${recette.nom}</h2>
        <p>difficulte :${recette.difficulte}<p>
        <p>temp de preparation : ${recette.tempPreparation} </p>
        <p>temp de cuison : ${recette.tempCuisson}</p>
        <p>nombre de portion : ${recette.nbrPortions} personne</p>
        <ul>
        ${ingredientsListe}
        </ul>
    </div>`)
});

function ajouterAubody(afficherdansleBody) {

    document.querySelector("body").innerHTML += afficherdansleBody

}


let bouton = document.querySelector("#btn")

bouton.addEventListener("click", ajouteUnparagraphe)

function ajouterUnparagraphe (){
    document.querySelector("#btnGros")
}
