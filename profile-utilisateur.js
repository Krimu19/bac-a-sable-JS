// role : questionner l'API 
// parametre : 
// return : 
fetch("user.json")
.then(rep=> {
		// pour info mais ce n'est pas important : l'api répond un objet RESPONSE et javascript le transforme en un format d'objet lisible et exploitable, celui que l'on connait "clé" : "valeur"
		return rep.json()
})

.then(data=>{
		// ici j'ai access a la donnée envoyée par l'api 
		// on peut deja l'afficher en console pour regarder cet objet !
		console.log(data)
    afficherUtilisateur(data.users)
})

// role : recupere des utilisateur un par un et de les afficher dans le dom 
// parametre :du tableau d'utilisateur 
// return : rien car elle affiche 

function afficherUtilisateur(tableauUtilisateur){
  tableauUtilisateur.forEach(utilisateur => {

    let utilisateurCard = `    
    <div class="card large-30">

        <div class="flex space-between align-center">

            <img src="users-images/${utilisateur.image}" alt="" class="large-30 border-radius15">

            <div class="large-60">
                <h3>${utilisateur.nom}</h3>
                <h3>${utilisateur.prenom}</h3>
                <p>${utilisateur.age}</p>
                <p>poste : ${utilisateur.poste}</p>
            </div>
        </div>

        <p class="mt-20 align-center flex gap8"><i class="ph-fill ph-envelope"></i>email : ${utilisateur.email}</p>
    </div>`
    
    document.querySelector("#user-container").innerHTML += utilisateurCard;

  });
}