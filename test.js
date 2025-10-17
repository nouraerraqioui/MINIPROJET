const prompt=require("prompt-sync")();
let a = parseInt(prompt("entrer le premiere nombre : "))
let b = parseInt(prompt("entrer le deuxieme nombre : "))
let historique = [];
function Addition(){
let a = parseInt(prompt("entrer le premiere nombre : "))
let b = parseInt(prompt("entrer le deuxieme nombre : "))
    return a+b;
}
function Soustraction(){
let a = parseInt(prompt("entrer le premiere nombre : "))
let b = parseInt(prompt("entrer le deuxieme nombre : "))
    return a-b;
} 
function Multiplication(){
let a = parseInt(prompt("entrer le premiere nombre : "))
let b = parseInt(prompt("entrer le deuxieme nombre : "))
    return a*b;
} 
function Division(){
let a = parseInt(prompt("entrer le premiere nombre : "))
let b = parseInt(prompt("entrer le deuxieme nombre : "))
    return a/b;
    }
    

    function Puissance(){
        
let a = parseInt(prompt("entrer le premiere nombre : "))
let b = parseInt(prompt("entrer le deuxieme nombre : "))
        let s = 1;
        for(i=0 ; i<b ; i++){
           s*=a
        }
    return s;
   }
 function Racinecarrée(){
    let a = parseInt(prompt("entrer le nombre pour calculer  : "))

    s = Math.sqrt(a);
    return s;
    
    }
    function Factorielle (){
        let a = parseInt(prompt("entrer le nombre pour calculer  : "))
     let s = 1;
        for(i= 1 ; i<=a ; i++) {
          s = s*i
    }
           return s;
    
    
}
     function affichage(){
      
        console.log("choisis un operateur :  " )
         console.log("1. Addition  (+) : " )
         console.log("2. Soustraction  (-) : " )
         console.log("3. Multiplication  (*) : " )
         console.log("4. Division  (/) : " )
         console.log("5. Puissance : " )
         console.log("6. La Racinecarrée : " )
         console.log("7. Factorielle : " ) 
        }
        affichage()
    let z = parseInt(prompt("enter l'operateur :  "));
switch (z) {
  case (1):
  resultat = Addition();
  console.log("la somme est : "+ resultat)
     historique.push(resultat)
    break;
  case (2):
    resultat = Soustraction();
  console.log("la Soustraction est : "+ resultat);
      historique.push(resultat)
    break;
  case (3):
    resultat = Multiplication();
  console.log("la Multiplication est : "+ resultat);
   historique.push(resultat)
    break;
  case (4):
    resultat = Division();
    if(b===0){
        console.log("ne peut pas diviser par zéro" )
    }
    else {
  console.log("la Division est : "+ resultat);
    historique.push(resultat)
  }
    break;
     case (5):
    resultat = Puissance();
  console.log("la Puissance est : "+ resultat);
      historique.push(resultat)
    break;
     case (6):
        resultat = Racinecarrée();
  console.log("la Racinecarrée est : "+ resultat);
 
     historique.push(resultat)
    break;
     case (7):
    resultat = Factorielle();
  console.log("la Factorielle est : "+ resultat);
      historique.push(resultat)
    break;
 
  default:
    console.log("entrer un operateur valide");
                  
      } 
      console.log(historique)