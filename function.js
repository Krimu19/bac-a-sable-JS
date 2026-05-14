// role : calcule de moyenne diviser par le nombre de matiere
// parametre : 4 matiere
// return : moyenne

function moyenne (a,b,c,d){
    return (a+b+c+d)
}
console.log((12+11+10+20)/4)

// role : retirais des pommes de magasin 
// parametre : rien
// return : rien 
let stockPommes= 4
function decrementation (stockPommes){
    stockPommes --
}
console.log(4-1)

// role : afficher dernier lettre du mot  
// parametre : un mot 
// return : retourner le resulat 
let mot = "bonhomme"
dernierPos = mot.length-1
function lastlettre (){
    return (mot.length-1)
}
console.log(mot[dernierPos])
// bonne facon de faire pour afficher la dernier lettre d'un mot avec une fonction
function dernierLettre(mot){
    let pos = mot.length-1
    console.log(mot.charAt(pos))
}
dernierLettre("bravo")

// role : afficher la nouvelle offre apres resemble un produit bubble tea par un autre    
// parametre : nouveau produit
// return : rien
function nouvelleOffre (nouveauProduit, listeInitiale){
    console.log(listeInitiale.replace ("bubble tea", nouveauProduit))
}
nouvelleOffre("matcha", "café, bubble tea, tisane")

// role : afficher des balises a ma page html    
// parametre : la balise a ajouter
// return : rien 
/**
function ajouterBalise(balise){
    document.querySelector("body").innerHTML+=balise   // ajouter des balise directement en html
}
ajouterBalise("<h1>coucou</h1>")
ajouterBalise("<p> trop fort en js</p>")
*/
// role : ajouter l'addition de deux chiffres   
// parametre : les chiffres a addition
// return : rien
function  afficherAddition(a, b){
   // ajouterBalise(`<p> ${a+b}`)
}
afficherAddition(25, 14)

// role : mail continent ou non un @   
// parametre : afficher la valeur 
// return : retour true or false
function verifiMail(mailAverif){
    console.log(mailAverif.includes("@"))
}
verifiMail("contact@gmail.com")


// role : ajouter pop up   
// parametre : les chiffres a ad
// return : rien
function poserQuestion(question) {
  let reponse = prompt(question);
  return reponse;
}

// Utilisation
let resultat = poserQuestion("Quel est ton nom ?");
console.log(resultat);

// role : convertir un prix en dollar    
// parametre : le prix en dollar a convertir et taux de change 
// return : le prix  convertit

function convertion(prix, taux){
    return prix * taux 
}
let resulatC = convertion(3, 1.17)
console.log(`le resulat ${resulatC} dollars`)



function convertiseur(){
    
    // prix a convertir
    let prix = parseFloat(prompt ("qu'elle prix tu veux convertir"))
    // demande le taux 
    let taux = parseFloat(prompt("a quel taux ?"))
    // convertie
    
    // retour resulat
    return prix * taux
}
let prixConvertit= convertiseur()
alert(`le prix convertie est de ${prixConvertit} en dollars`)

// role : calculer la moyenn des matier de l'eleve 
// parametre : rien 
// return : la moyenne  

function matierC (){

    //note matier math
    let math = parseFloat(prompt ("que'elle etait votre note en math ?"))
    //note matier geographie
    let geographie = parseFloat(prompt ("que'elle etait votre note en geographie ?"))
    //note matier musique
    let musique = parseFloat(prompt ("que'elle etait votre note en musique ?"))
    //note matier anglais
    let anglais = parseFloat(prompt ("que'elle etait votre note en anglais ?"))
    //note matier francais
    let francais = parseFloat(prompt ("que'elle etait votre note en francais ?"))

    //retour moyen 
    return (math + geographie + musique + anglais + francais) /5
}

let moyenneMatier = matierC()
alert(`la moyenne de tous les matier sont ${moyenneMatier} sur 20 !`)