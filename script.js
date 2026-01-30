/*Scrivi un programma che stampi i numeri da 1 a 100
ma per i multipli di 3 stampi "Fizz" al posto del numero
e per i multipli di 5 stampi "Buzz"
Per i numeri che sono sia multipli di 3 che di 5 stampi FizzBuzz

PROCEDIMENTO:
- Imposto un ciclo for e inizializzo la variabile i
- imposto un if all'interno del ciclo per i numeri che siano SIA multipli di 3 SIA multipli di 5 e stampo a video ("FizzBuzz")
- imposto un else if all'interno del ciclo per i multipli di 3 e stampo a video ("Fizz")
- imposto un else if all'interno del ciclo per i multipli di 5 e stampo a video("Buzz")
*/

for(let i = 0; i <= 100; i++){
   if (i % 3 == 0 && i % 5 == 0){
    console.log ("FizzBuzz")
   }else if (i % 3 == 0 ){
    console.log ("Fizz")
   }else if ( i % 5 == 0){
    console. log ("Buzz")
   }else{
    console.log (i)
   }
}