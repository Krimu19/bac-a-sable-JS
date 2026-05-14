10 ==="10"


"hello"!= "hello"

8>=12

console.log(9  ===10)
console.log("Hello" !== "hello")
console.log(8>=12)


let b=5
let c=6
if (b===c){
    console.log("bien jouer tu est trop chaud")
    
}else{
        console.log("dommage le sang essayer la prochaine fois")
    }

if(b===c){
    console.log("c'est pareil")
} else if (b>c){
    console.log("b est superieur a c")
} else{
    console.log("b est inferieur a c")
}

// utilsateur connecter

let connect = true 
if(connect === true){
    console.log("l'utilisateur est connecter")
} else{
    console.log("l'utilsateur n'est pas connecter")
}
//exo 4
 let stock = 6

 if(stock%2 === 0 ){
    console.log("le chiffre est paire bravo wow !")
 } else {
    console.log("le chiffre et impaire my bad :(")
 }


 // exe 5 
 let meteo = "neige"

 if(meteo === "neige"){
    console.log("met des bottes hamar va")
 } else if(meteo == "pluie"){
    console.log("N'oublie pas ton parapluie")
 } else if(meteo == "soleil"){
    console.log("Prends une casquette")
 }

 // exo 6
 let age = 6
 if (age < 12){
    console.log("Enfant")
 }else if (12<=age && age<=18){
    console.log("Adolescent")
 }else if(age > 18){
    console.log("Adulte")
 }

 // exo 7
let triangleDeJhonJones = 6
let triangleDeJhon = 6
let triangleJhonJones = 6
if(triangleDeJhonJones === triangleDeJhon && triangleDeJhon === triangleJhonJones){
    console.log("C'est un triangle équilatéral")
}else if (triangleDeJhonJones!== triangleDeJhon && triangleDeJhonJones !== triangleJhonJones && triangleJhonJones!== triangleDeJhon){
    console.log("C'est un triangle quelconque")
}else{
    console.log("C'est un triangle isocèle")
}

//exo 8


function reduction(age, membre, achat){
    // si la personne a + de 18 ans  
 
if(age>18){
    // si la personne et memebre ou + de 100 euro d'achat
    if(membre === true || achat > 100){
        return "reducation accorder"
    }else{
        // si non
        //      reduction refusée
        return "reducation refuser"
    }

}else{
    return "reduction reffuser "
}
}
let ticket = reduction(19, true,80)
console.log(ticket)







// role : stocker des varible de couleur diff   
// parametre : rouge vert orange 
// return : rien 
function feuxTricolore (rouge, orange, vert, danger){
    prompt(rouge, orange, vert, danger)

    if(rouge){
    let rouge = prompt ("Je m'arrête !")
    }else if(orange){
    let orange = prompt ("Je freine !")
    }
    else if(vert){
    let vert = prompt ("Je passe !")
    }
    else{
    let danger = prompt ("Danger : feu défectueux !")
    }

}

// role : ecrire 50 fois 
// parametre : non
// return : non car elle affiche 
function punition(){
    // crée une boucle qui tournera 50 fois 
    for (let i =1; i<=50;i++){
        console.log("i will not waste chalk")
    }
}

// role : afficher / apparetre les letrre d'un mot 
// parametre : le mot 
// return : rien 
function motEppeler(cry){
    console.log(`le mot ${cry} contient ${cry.length} lettres`)
    // crée un boucle for 
    for (let i = 0; i<cry.length;i++){
        console.log(cry.charAt(i))
        }
}
motEppeler(`friends`)


let tableau = ["bannane","poire","ananas","kiwi","fraise","pasteque"]
console.log(`le premier fruit de du tableau est ${tableau[0]} et le dernier est ${tableau[5]}`)

/*for (let i =0; i<tableau.length;i++){
    console.log(tableau[i])
}*/
tableau.forEach(fruits => {
    console.log(fruits)
    
});



const note = [10,3,15,18,20]
//créer une fonction

//role
// parametre: notes le tableau de note
function calculerMoyenne (notes){
    let somme = 0;
//récupere les notes une par une dans le tableau 
    notes.forEach(chiffre => {
        console.log(chiffre)
        somme = somme + chiffre
    });
    // quand il a une, il l'addition
    
    // calcule de la moyenne du tableau.
    let moyenne = somme /notes.length
    // retourner le resulat de la moyenne 
    return moyenne
}

function afficheMoyenne (moyenne){
    console.log(`la moyenne est de ${moyenne}`)
}
let moyenne = calculerMoyenne(note)
afficheMoyenne(moyenne)

// role : encoder un message 
// parametre : le mot a encoder 
// return : mot chiffré

function codeCesar (mot){
    //un alphabet 
    const alphabet =["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]
    let motencode =""

    // recupere les lettres du mot une par une 
    for (let i=0; i<mot.length; i++){
        let LettreActuelle = mot.charAt(i)
        console.log(LettreActuelle)
    
    if (lettreActuelle === "z"){
        lettreEncode ="a"
    }else{
    }

        // quand il aura recupere une lettre, il va cherche la pistion de la lettr da,s  l'alphabet
    let posLettreActuelle = alphabet.indexOf(LettreActuelle)
    console.log(posLettreActuelle)
          
    //stocker dans une variable pour recomposer le mot encoder 
    let lettreEncode = alphabet[posLettreActuelle + 1]
    console.log(lettreEncode)
    motencode+=lettreEncode
    
    }

    // retourne le mot encodé
    return motencode
}
// role : afficher le mot encoder 
// parametre : 
// return

function afficheDansBody (trucAafficher){

    document.querySelector("body").innerHTML+= `<p>${trucAafficher} </p>`
}

function scenario(motAencoder){
    let motEncoder = codeCesar (motAencoder)
    AfficherDansBody(motEncode)
}


















// EXERCICES JACKPOT de moi 

//role : afficher des emoji si son identique 
// parametre : les emoji 
// returne : rien car on affiche 

const emojis = ["🌑", "⛈️", "💨", "☀️"];

// fonction tire un nombre aleatoirement 
// role : tirer un nombre aleatoirement entre 0 a 4 
// parametre : aucun
// return : le nombre 
function nbrAlea(){
    let nbrAlea = Math.floor(Math.random() * emojis.length);
    return nbrAlea
}
//fonction qui permet de tiere des emoji
// role : tirais des emojis dans le tableau
// parametre :
// return : rien   
// Fonction pour obtenir un emoji aléatoire
function emojiAleatoire() { 
//tirage d'emoji avec leur nombre aleatoire 
    let e0= emojis[nbrAlea()]
    let e1= emojis[nbrAlea()]
    let e2= emojis[nbrAlea()]
    let e3= emojis[nbrAlea()]

// si 3 emoji donc jackpot sinon perdue
    if(e0 === e1 && e1 === e2 && e2 === e3){
        console.log("jackpot !")
    }
    else{
        console.log("perdue!")
    }
    return e0+e1+e2+e3
}

function injecteDansBody (emojiAleatoire){
	Document.querySelector("body").innerHTML+= `<p>emojiAleatoire</p>`
}


 





